const Section = require("../models/Section");
const SubSection = require("../models/SubSection");
const { uploadImageToCloudinary } = require("../utils/imageUploader");

exports.createSubSection = async(req, res) => {
    try {
        const {title, timeDuration, description, sectionId} = req.body;

        const video = req.files.video;

        console.log(title, timeDuration, description, sectionId, video, "show");

    if(!title || !timeDuration || !description  || !video || !sectionId){
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    };

    const uploadDetails = await uploadImageToCloudinary(video, process.env.FOLDER_NAME);

    const subSection = await SubSection.create({
        title: title,
        description: description,
        timeDuration: timeDuration,
        videoUrl: uploadDetails.secure_url
    });

    const updatedSection = await Section.findByIdAndUpdate(sectionId, {
        $push: {
            subSection: subSection._id 
        }
    }, {new: true}).populate("SubSection").exec();
//populate
    return res.status(200).json({
        success: true,
        message: "SubSection created successfully",
        subSection
    });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to Create Subsection, please try again",
            error: error.message
        });
    }
};

//update subsection

exports.updatedSubSection = async(req, res) => {
    try {
        const {sectionId, subSectionId, title, description, timeDuration, videoUrl} = req.body;

        if(!sectionId || !subSectionId || !title || !videoUrl){
            return res.status(404).json({
                success: false,
                message: "Something went wrong, required details not found",
            });
        }

        const updatedSubSection = await SubSection.findByIdAndUpdate({subSectionId}, {title: title, description: description, videoUrl: videoUrl, timeDuration: timeDuration}, {new: true});

        return res.status(200).json({
            success: true,
            message: "Subsection updated successfully",
            updatedSubSection
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to Update Subsection, please try again",
            error: error.message
        });
    }
};

//delete subsection

exports.deleteSubsection = async(req, res) => {
    try {
        //fetch ids
        const {subSectionId, sectionId} = req.body;
        //find and delete

        await SubSection.findByIdAndDelete(subSectionId);
        //return response
        return res.status(200).json({
            success: true,
            message: "Subsection deleted successfully"
        });
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to Delete Subsection, please try again",
            error: error.message
        });
    }
};