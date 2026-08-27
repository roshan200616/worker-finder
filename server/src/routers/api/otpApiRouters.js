import express from "express";
import { sendOTPEmail, verifyOTPEmail, loginWithOTP, resetPassword } from "../../controller/api/otpController.js";
import emailValidation from "../../validators/EmailValidator.js";
const router = express.Router()

router.post("/send", emailValidation, sendOTPEmail)
router.post("/verify", verifyOTPEmail)
router.post("/login", emailValidation, loginWithOTP)
router.post("/reset-password", emailValidation, resetPassword)

export default router
