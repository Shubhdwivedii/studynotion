const express = require('express');
const { login, signUp, sendOtp, changePassword } = require('../controllers/Auth');
const { auth } = require('../middleswares/auth');
const { resetPasswordToken, resetPassword } = require('../controllers/ResetPassword');
const router = express.Router();

// Routes for Login, Signup, and Authentication

// ********************************************************************************************************
//                                      Authentication routes
// ********************************************************************************************************

router.post('/login', login);

router.post('/signup', signUp);

router.post('/sendOtp', sendOtp);

router.post('/changePassword', auth, changePassword);


// ********************************************************************************************************
//                                      Reset Password
// ********************************************************************************************************

router.post('/reset-password-token', resetPasswordToken);

router.post('/reset-password', resetPassword);

module.exports = router;