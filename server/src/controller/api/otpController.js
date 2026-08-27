import { validationResult } from "express-validator";
import transporter from "../../config/mail.js";
import otpGenerator from "otp-generator";
import queryExec from "../../config/dbConnection.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const otpStore = {};

// generate OTP

const generateOTP = () => {
    return otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false ,lowerCaseAlphabets: false});
}

//send OTP to user email
export const sendOTPEmail = async (req, res) => {
    try{
        const {email}=req.body;   
        if(!email){
            return res.status(400).json({message: "Email is required"})
        }
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

          const purpose = req.body.purpose === 'reset' ? 'reset' : 'login';
          const otp = generateOTP();
          otpStore[`${purpose}:${email}`]={
            otp:otp,
            expires:Date.now()+5*60*1000  
          };
                //send OTP to user email
        const mailOptions = {
            from: process.env.EMAIL,
            to: email,
            subject: purpose === 'reset' ? "Password reset OTP" : "Login OTP",
            text: `Your ${purpose === 'reset' ? 'password reset' : 'login'} OTP is ${otp}. It will expire in 5 minutes.`
        }
        await transporter.sendMail(mailOptions);
        res.status(200).json({message: "OTP sent to email"})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message: "Error sending OTP email"})
    }
}


export const verifyOTPEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const purpose = req.body.purpose === 'reset' ? 'reset' : 'login';
        const data = otpStore[`${purpose}:${email}`];
        if (!data) {
            return res.status(400).json({
                message: "OTP not found"
            });
        }

        const storedOTP = data.otp;
        const expires = data.expires;
        if (Date.now() > expires) {
            delete otpStore[`${purpose}:${email}`];
            return res.status(400).json({
                message: "OTP has expired"
            });
        }

        if (Number(storedOTP) === Number(otp)) {
            delete otpStore[`${purpose}:${email}`];

            return res.status(200).json({
                message: "OTP verified"
            });
        }
        else{
           return res.status(400).json({
            message: "Invalid OTP"
        });

        }
        
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Error verifying OTP email"
        });
    }
};

const getAccount = async (email, role) => {
    if (role !== 'worker' && role !== 'houseowner') return null;
    const table = role === 'worker' ? 'workers' : 'house_owners';
    const rows = await queryExec(`SELECT * FROM ${table} WHERE email = ?`, [email]);
    return rows[0] || null;
};

const createToken = (account) => {
    const { password, createdAt, updateAt, deleteAt, ...user } = account;
    return jwt.sign({ user }, process.env.DB_SECRET, { expiresIn: '5h' });
};

export const loginWithOTP = async (req, res) => {
    try {
        const { email, otp, role } = req.body;
        const account = await getAccount(email, role);
        if (!account) return res.status(404).json({ message: 'User not found' });

        const verified = await verifyStoredOTP(email, otp, 'login');
        if (!verified.ok) return res.status(400).json({ message: verified.message });
        return res.status(200).json(createToken(account));
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Unable to sign in with OTP' });
    }
};

export const resetPassword = async (req, res) => {
    try {
        const { email, otp, password, role } = req.body;
        if (!password || password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }
        const account = await getAccount(email, role);
        if (!account) return res.status(404).json({ message: 'User not found' });

        const verified = await verifyStoredOTP(email, otp, 'reset');
        if (!verified.ok) return res.status(400).json({ message: verified.message });
        const table = role === 'worker' ? 'workers' : 'house_owners';
        await queryExec(`UPDATE ${table} SET password = ? WHERE id = ?`, [await bcrypt.hash(password, 10), account.id]);
        return res.status(200).json({ message: 'Password reset successfully' });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Unable to reset password' });
    }
};

const verifyStoredOTP = async (email, otp, purpose) => {
    const key = `${purpose}:${email}`;
    const data = otpStore[key];
    if (!data) return { ok: false, message: 'OTP not found' };
    if (Date.now() > data.expires) {
        delete otpStore[key];
        return { ok: false, message: 'OTP has expired' };
    }
    if (String(data.otp) !== String(otp)) return { ok: false, message: 'Invalid OTP' };
    delete otpStore[key];
    return { ok: true };
};
