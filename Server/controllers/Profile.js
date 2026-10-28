const Profile = require("../models/Profile");
const User = require("../models/User");
const { uploadImageToCloudinary } = require("../utils/imageUploader");

exports.updateProfile = async(req, res) => {
    try {
        const {dateOfBirth="", about="", gender= "", contactNumber} = req.body;

        const userId = req.user.id;
        if(!userId || !contactNumber){
            return res.status(400).json({
                success: false,
                message: "something went wrong"
            });
        }

        const userDetails = await User.findById(userId);
        const profileId = userDetails.additionalInfo;
        const profileDetails = await Profile.findById(profileId);

        console.log(profileDetails, "5555");

        profileDetails.about = about;
        profileDetails.contactNumber = contactNumber;
        profileDetails.dateOfBirth = dateOfBirth;
        profileDetails.gender = gender;

        await profileDetails.save();

        return res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            profileDetails
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to update profile, please try again",
            error: error.message
        });
    }
};

//delete account

exports.deleteAccount = async(req, res) => {
    try {
        // TODO: Find More on Job Schedule
        // const job = schedule.scheduleJob("10 * * * * *", function() {
        //  console.log("The answer to life universe and everything!");
        // });
        // console.log(job);
        const id = req.user.id;
        console.log(id, "ID");

        const user = await User.findById(id);
        console.log(user, "USER");

        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.log("continue");
        // Delete Associated Profile with the User
        await Profile.findByIdAndDelete({_id: user._id});
        // TODO: Unenroll User From All the Enrolled Courses
        // Now Delete User
        await User.findByIdAndDelete({_id: id});

        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

        // cron job search
        // scheduler for this job
        // unenroll users from all enrolled courses
        
    } catch (error) { 
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "User cannot be deleted.",
            error: error.message
        });
    }
};

exports.getAllUserDetails = async(req, res) => {
    try {
        const id  = req.user.id;
        console.log(id);

        const userDetails = await User.findById(id).populate("additionalInfo").exec();
        console.log(userDetails, "USER");
        return res.status(200).json({
            success: true,
            message: "User details fetched successfully",
            user: userDetails
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to get user details"
        });
    }
};

exports.updateDisplayPicture = async(req, res) => {
    try {

        console.log("updating");
        const displayPicture = req.files.displayPicture;

        console.log(displayPicture, "new");

        const userId = req.user.id;
        console.log(userId, "ID");
        const image = await uploadImageToCloudinary(displayPicture, process.env.FOLDER_NAME, 1000, 1000);

        console.log(image, "IMAGE");

        const updatedProfile = await User.findByIdAndUpdate(
            { _id: userId },
            { image: image.secure_url },
            { new: true }
        );

        res.send({
            success: true,
            message: "Image updated successfully",
            data: updatedProfile
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};