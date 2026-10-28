const mongoose = require('mongoose');
const { instance } = require("../config/razorpay");
const User = require("../models/User");
const Course = require("../models/Course");
const mailSender = require("../utils/mailSender");
const {courseEnrollmentEmail} = require("../mail/templates/courseEnrollmentEmail");

// capture the payment and initialize the razorpay order

exports.capturePayment = async(req, res) => {
    // get course id and user id
    const {courseId} = req.body;
    const userId = req.user.id;
p
    // validations course
    if(!courseId){
        return res.json({
            success: false,
            message: "Please provide valid course id"
        });
    }
    
    // valid course detail
    let course;

    try {
        course = await Course.findById(courseId);

        if(!course) {
            return res.status(404).json({
                success: false,
                message: "Could not find the course "
            });
        }

        const uid = new mongoose.Types.ObjectId(userId);
        if(course.courseEnrolled.includes(uid)){
            return res.status(200).json({
                success: false,
                message: "Student is already registered"

            });
        }


    } catch (error) {
        console.log(error);
        return res.satus(500).json({
            success: false,
            message: error.message,
        });
    }

    const amount = course.price;
    const currency = "INR";

    const options = {
        amount: amount*100,
        currency,
        receipt: Math.random(Date.now()).toString(),
        notes: {
            courseId: courseId,
            userId
        }
    };

    try {
        const paymentResponse = await instance.orders.create(options);
        console.log(paymentResponse);

        return res.status(200).json({
            success: true,
            courseName: course.courseName,
            courseDescription: course.courseDescription,
            thumbnail: course.thumbnail,
            orderId: paymentResponse.id,
            currency: paymentResponse.currency,
            amount: paymentResponse.amount
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Could not initiate order"
        });
    }
};

exports.verifySignature = async(req, res) => {
    const webhookSecret = "12345678";

    const signature =  req.header["x-razorpay-signature"];
    
    const shasum = crypto.creareHmac("sha256", webhookSecret);
    shasum.update(JSON.stringify(req.body));
    const digest = shasum.digest("hex");

    if(signature === digest){
        
        const {courseId, userId} = req.body.payload.payment.entity.notes;

        try {
            //fulfill the action

            //find the course and enroll the student in it 

            const enrolledCourse = Course.findOneAndUpdate(
                {_id: courseId},
                {$push: {studentsEnrolled: userId}},
                {new: true}
            );

            if(!enrolledCourse){
                return res.status(500).json({
                    success: false,
                    message: 'Course Not Found',
                });
            }

            console.log(enrolledCourse);

            // find the student and the course in the student's list 
            const enrolledStudent = await User.findOneAndUpdate(
                {_id: userId},
                {$push: {Courses: courseId}},
                {new: true}
            );

            console.log(enrolledStudent);

            //confirmation mail

            const emailResponse = await mailSender(
                enrolledStudent.email,
                "Congratulations from CodeHelp:",
                "Congratulations, you are onboarded into new Codehelp course"
            );

            console.log(emailResponse);

            return res.status(200).json({
                success: true,
                message: "Signature Verified and Course Added"
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    } else {
        return res.status(400).json({
            success: false,
            message: "Invalid Request",
        });
    }
};