const Course = require("../models/Course");
const Section = require("../models/Section");

exports.createSection = async(req, res) => {
    try {
        const {sectionName, courseId} = req.body;

        if(!sectionName || !courseId){
            return res.status(400).json({
                success: false,
                message: "Missing Properties!"
            });
        };

        const newSection = await Section.create({sectionName});

        const updatedCourse = await Course.findByIdAndUpdate(courseId, {
            $push: {
                courseContent: newSection._id,
            },
        }, {new: true}).populate({
            path: "courseContent",
            populate: {
                path: "subSection"
            },
        })
        .exec();

        return res.status(200).json({
            success: true,
            message: "Section created successfully",
            updatedCourse
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to create section, please try again",
            error: error.message
        });
    }
};


exports.updateSection = async(req, res) => {
    try {
        const {sectionId, sectionName} = req.body;

        if(!sectionName || !sectionId){
            return res.status(400).json({
                success: false,
                message: "Missing Properties!"
            });
        };

        const section = await Section.findByIdAndUpdate(sectionId, {sectionName}, {new: true});

        return res.status(200).json({
            success: true,
            message: "Section updated successfully"
        });


    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to update section, please try again",
            error: error.message
        });
    }
};

exports.deleteSection = async(req, res) => {
    try {
        const {sectionId, courseId} = req.body;

        const section = await Section.findById(sectionId);
        console.log(section ,"SS");

        const course = await Course.findById(courseId);
        console.log(course, "CC");

        console.log(sectionId, courseId, "SCID");
        await Section.findByIdAndDelete(sectionId);
        console.log(sectionId, "SID");
        console.log(typeof sectionId);
        console.log(typeof courseId);

        await Course.findByIdAndUpdate(courseId, {
            $pull: {
                courseContent: sectionId
            }
        }, {new: true});

        return res.status(200).json({
            success: true,
            message: "Section deleted successfully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to delete section, please try again",
            error: error.message
        });
    }
};