import { LoginModel } from "../../models/loginModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const loginController = async (req, res) => {
    try {
      
        const { email, password} = req.body
        const role = req.query.role
        console.log(role)
            if(email ){
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if(!emailRegex.test(email)){
                return res.status(400).json({message:"Invalid email "})
            }
           
        }
      
        const result = await LoginModel(email, role)

        if (result.length === 0) {
            return res.status(404).json({ "message": "User not found" })
        }
        else {
            const originalPassword = result[0].password
        
            const isPasswordMatch = await bcrypt.compare(password, originalPassword)
            if (!isPasswordMatch) {
                return res.status(401).json({ "message": "Invalid email or password" })
            }
            else {
                const {password, createdAt, updateAt, deleteAt,...user} = result[0]
                const token = jwt.sign({ user }, process.env.DB_SECRET, { expiresIn: '5h' })
                return res.status(200).json(token)
            }

        }

    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ "message": "server error" })
    }
}