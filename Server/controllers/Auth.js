const User = require('../models/User');
const otpGenerator = require('otp-generator');
const OTP = require('../models/OTP');
const bcrypt = require('bcrypt');
const Profile = require('../models/Profile');
const jwt = require('jsonwebtoken');
const mailSender = require('../utils/mailSender');
require('dotenv').config();

exports.sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        const checkUserPresent = await User.findOne({ email });

        if (checkUserPresent) {
            return res.status(401).json({
                success: false,
                message: "User already exists with the email"
            });
        }

        var otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        });
        console.log("OTP generated successfully", otp);

        const isOtp = await OTP.findOne({ otp: otp });

        while (isOtp) {
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets: false,
                lowerCaseAlphabets: false,
                specialChars: false
            });

            isOtp = await OTP.findOne({ otp: otp });
        }

        const otpPayload = {
            otp: otp,
            email: email
        };

        const otpBody = await OTP.create(otpPayload);
        console.log(otpBody);

        res.status(200).json({
            success: true,
            message: "OTP sent successfully",
            otp,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.signUp = async (req, res) => {
    try {
        const { firstName, lastName, email, contactNumber, password, confirmPassword, accountType, otp } = req.body;

        if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
            return res.status(403).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        if (password !== confirmPassword) {
            res.status(400).json({
                success: false,
                message: "Password and Confirm Password does not match, please try again"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            res.status(400).json({
                success: false,
                message: "User already exists, please sign in to continue."
            });
        }

        // const recentOtp = await User.findOne({ otp }).sort({ createdAt: -1 }).limit(1);
        
        // console.log(recentOtp);

        const response = await OTP.find({email}).sort({createdAt: -1}).limit(1);
        console.log(response);

        if (response.length == 0) {
            return res.status(400).json({
                success: false,
                message: "The OTP is not Valid"
            });
        } else if (otp !== response[0].otp) {
            return res.status(400).json({
                success: false,
                message: "INVALID OTP"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        let approved = "";
        approved === "Instructor" ? (approved = false) : (approved = true);

        const profileDetails = await Profile.create({
            gender: null,
            dateOfBirth: null,
            about: null,
            contactNumber: null
        });

        const user = await User.create({
            firstName,
            lastName,
            contactNumber,
            email,
            accountType: accountType,
            password: hashedPassword,
            approved: approved,
            additionalInfo: profileDetails._id,
            image: `https://api.dicebear.com/9.x/initials/svg?seed=${firstName} ${lastName}`
        });

        return res.status(200).json({
            success: true,
            message: "User registered successfully",
            user
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "User can not be registered, Please try again later",
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password required!"
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not registered with the email, please signup first"
            });
        }

        const hashedPassword = user.password;

        if (await bcrypt.compare(password, hashedPassword)) {
            const payload = {
                email: user.email,
                id: user._id,
                accountType: user.accountType,
            }

            const token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: "2h",
            });

            user.token = token;
            user.password = undefined;

            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true
            }
            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: "User logged in successfully"
            });
            console.log(user, "user");
        } else {
            return res.status(401).json({
                success: false,
                message: "Incorrect Password"
            });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Login Failure, please try again.."
        });
    }
};

//change password
exports.changePassword = async (req, res) => {
    try {

        const userDetails = await User.findById(req.user.id);

        const {oldPassword, newPassword} = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(401).json({
                success: false,
                message: "Fill all required fields"
            });
        }

        if (oldPassword === newPassword) {
            return res.status(401).json({
                success: false,
                message: "Please create new password, current password and new password can not be same"
            });
        }

        const isPasswordMatch = await bcrypt.compare(
            oldPassword,
            userDetails.password
        );

        if(!isPasswordMatch){

            return res.status(401).json({
                success: false,
                message: "The Password is incorrect"
            });
        }

        if (newPassword !== confirmNewPassword) {
            return res.status(403).json({
                success: false,
                message: "New Password and Confirm Password Do Not Match"
            });
        }

        const encryptedPassword = await bcrypt.hash(newPassword, 10);

        const updateUserDetails =  await User.findOneAndUpdate(
            req.user.id,
            { password: encryptedPassword },
            { new: true }
        );

        try {
            const emailResponse = await mailSender(
                updateUserDetails.email, "Password changed", `Hello ${user.firstName}, Your Password changed successfuly, you can now login with your new credentials`);
        } catch (error) {
            
        }

        const user = await User.findOne({ email: email });

        return res.status(200).json({
            success: true,
            message: "Password changes successfully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Error while updating password, please try again later"
        });
    }
};