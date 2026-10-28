const mongoose = require('mongoose');
const mailSender = require('../utils/mailSender');
const otpTemplate = require('../mail/templates/emailVerificationTemplate');

const otpSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now(),
        expires: 5*60,
    }
});

async function sendVerificationMail(email, otp) {
    try {
        const mailResponse = await mailSender(email, "Verification email from StudyNotion", otpTemplate(otp));
        console.log("Email sent successfully");
    } catch (error) {
        console.log("Error occurred while sending mails:" ,error);
        throw error;
    }
}

otpSchema.pre("save", async function(){
    await sendVerificationMail(this.email, this.otp);
});

module.exports = mongoose.model("OTP", otpSchema);