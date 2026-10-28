const User = require("../models/User");
const Category = require("../models/Category");
const { uploadImageToCloudinary } = require("../utils/imageUploader");
const Course = require("../models/Course");
require('dotenv').config();

exports.createCourse = async(req, res) => {
    try {
        const {courseName, courseDescription, whatYouWillLearn, price, tag, category} = req.body;

        const thumbnail = req.files.thumbnailImage;

        if(!courseName || !courseDescription || !whatYouWillLearn || !price || !tag || !thumbnail){
            return res.status(401).json({
                success: false,
                message: "All fields are required"
            });
        }

        const userId = req.user.id;
        const instructorDetails = await User.findById(userId);
        console.log(instructorDetails);

        if(!instructorDetails){
            return res.status(404).json({
                success: false,
                message: "Instructor not found"
            });
        }

        const categoryDetails = await Category.findById(category);
        if(!categoryDetails){
            return res.status(404).json({
                success: false,
                message: "Category not Found"
            });
        }

        const thumbnailImage = await uploadImageToCloudinary(thumbnail, process.env.FOLDER_NAME);

        const newCourse = await Course.create({
            courseName,
            courseDescription,
            instructor: instructorDetails._id,
            whatYouWillLearn: whatYouWillLearn,
            price,
            tag,
            category: categoryDetails._id,
            thumbnail: thumbnailImage.secure_url,
        });

        await User.findByIdAndUpdate({_id: instructorDetails._id},
            {
                $push: {
                    Courses: newCourse._id,
                }
            },
            {new: true},
        );

        await Category.findByIdAndUpdate({_id: categoryDetails._id}, 
            {
                $push: {
                    course: newCourse._id,
                }
            },
            {new: true},
        );

        return res.status(200).json({
            success: true,
            message: "Course created successfully",
            data: newCourse
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to create course", 
            error: error.message,
        });
    }
};

exports.showAllCourses = async (req, res) => {
    try {
        const allCourses = await Course.find({}, {
            courseName: true,
            price: true,
            thumbnail: true,
            instructor: true,
            ratingAndReviews: true,
            studentsEnrolled: true,
        }).populate("instructor").exec();

        return res.status(200).json({
            success: false,
            message: "Data for all courses fetched successfully",
            Data: allCourses,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Cannot Fetch Course data",
            error: error.message,
        });
    }
};

exports.getCourseDetails = async(req, res) => {
    try {
        //get id
        const {courseId} = req.body;
        //find course details

        const courseDetails = await Course.find(
            {_id: courseId}
        ).populate({
            path: "instructor",
            populate: {
                path: "additionalInfo",
            },
        }).populate("category")
        .populate("ratingAndReviews")
        .populate("studentsEnrolled")
        .populate({
            path: "courseContent",
            populate: {
                path: "subSection"
            }
        })
        .exec();

        if(!courseDetails){
            return res.status(400).json({
                success: false,
                message: `Could not find the course with ${courseId}`
            });
        };

        return res.status(200).json({
            success: true,
            message: "Course Details fetched successfulyy",
            data: courseDetails,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};