const express = require("express");
const { auth } = require("../middleswares/auth");
const router = express.Router();

const { deleteAccount, updateProfile, getAllUserDetails, updateDisplayPicture } = require("../controllers/Profile");

// ********************************************************************************************************
//                                      Profile routes
// ********************************************************************************************************
// Delet User Account

router.delete('/deleteProfile', auth, deleteAccount);

router.put('/updateProfile', auth, updateProfile);

router.put('/updateDisplayPicture', auth, updateDisplayPicture);

router.get('/getUserDetails', auth, getAllUserDetails);

// Get Enrolled Courses


module.exports = router;