const express = require('express');
const router = express.Router();

const { auth, isStudent } = require('../middleswares/auth');
const {capturePayment, verifySignature} = require('../controllers/Razorpay');

router.post('/capturePayment', auth, isStudent, capturePayment);
router.post('/verifyPayment', auth, verifySignature);

module.exports = router;