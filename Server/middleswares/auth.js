const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.auth = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.body.token || req.headers("Authorization").replace("Bearer ", "");

        console.log(token, "TOKEN");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access, token is missing",
            });
        }

        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log(decode);
            req.user = decode;
            console.log(req.user);
        } catch (error) {
            console.log(error);
            return res.status(401).json({
                success: false,
                message: 'token is invalid'
            });
        }
        console.log("successfull Auth");
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            success: false,
            message: "Something went wrong while verifying token"
        });
    }
};

exports.isStudent = async (req, res, next) => {
    try {
        if (res.cookie.accountType !== "Student") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Student only."
            });
        }
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "User role cannot be verified please try again."
        });
    }
};

exports.isInstructor = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Instructor") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Instructor only."
            });
        }
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).status({
            success: false,
            message: "User role cannot be verified please try again."
        });
    }
};

exports.isAdmin = async (req, res, next) => {
    try {
        console.log(req.user.accountType, "ADmin");
        if (req.user.accountType !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for Admin only."
            });
        }
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).status({
            success: false,
            message: "User role cannot be verified please try again."
        });
    }
};