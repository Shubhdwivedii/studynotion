const User = require("../models/User");
const jwt = require('jsonwebtoken');
const mailSender = require("../utils/mailSender");
const bcrypt = require('bcrypt');
require('dotenv').config();

exports.resetPasswordToken = async (req, res) => {
    try {
        const { email } = req.body;
        console.log(email);

        if (!email) {
            return res.status(401).json({
                success: false,
                message: "Email required"
            });
        }

        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: `This Email: ${email} is not registered with us Enter a valid Email`
            });
        }

        const token = crypto.randomUUID();

        const updatedDetails = await User.findOneAndUpdate({ email: email }, {
            token: token,
            resetPasswordExpires: Date.now() + 3600000,
        }, { new: true });

        console.log(updatedDetails, "user");

        const url = `http://localhost:3000/update-password/${token}`;

        await mailSender(email, "Reset Password Link: ", `Your Link for email verification is ${url}. Please click this url to reset your password`);

        return res.json({
            success: true,
            message: "Email sent successfully, please check your email to continue furthur."
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while sending change password email"
        });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { password, confirmPassword, token } = req.body;

        if (password !== confirmPassword) {
            return res.json({
                success: false,
                message: "Password and confirm password does not match"
            });
        }

        const user = await User.findOne({ token: token });
        console.log(user, "user");

        if (!user) {
            return res.json({
                success: false,
                message: "User not found invalid token"
            });
        }

        if (!(user.resetPasswordExpires > Date.now())) {
            return res.status(403).json({
                success: false,
                message: "Token expired, please regenerate your token"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.findOneAndUpdate({ token: token }, { password: hashedPassword }, { new: true });

        return res.status(200).json({
            success: true,
            message: "Password reset successful"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while password reset"
        });
    }
};