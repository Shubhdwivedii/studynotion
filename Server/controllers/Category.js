const Category = require("../models/Category");
const Course = require("../models/Course");

exports.createCategory = async(req, res) => {
    try {
        const {name, description} = req.body;

        if(!name) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const CategoryDetails = await Category.create({
            name: name,
            description: description
        });

        console.log(CategoryDetails);

        return res.status(200).json({
            success: true,
            message: "Category Created Successfully"
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

exports.showAllCategories = async(req, res) => {
    try {
        const allCategories = await Category.find({}, {name: true, description: true});
        return res.status(200).json({
            success: true,
            data: allCategories,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

exports.categoryPageDetails = async(req, res) => {
    try {
        //get category id
        const {categoryId} = req.body;
        // get courses for specified category id
        const selectedCategory = await Category.findById(categoryId).populate("courses").exec();
        // validation
        if(!selectedCategory){
            return res.status(404).json({
                success: false,
                message: "Data not found"
            });
        };
        // get courses for different categoris
        const differentCategories = await Category.find({}).populate("courses").exec();
        // get top selling courses 
        // hw
        //return

        return res.status(200).json({
            success: true,
            data: {
                selectedCategory,
                differentCategories
            }
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// exports.categoryPageDetails = async(req, res) => {
//     try {
//         const { categoryId } = req.body;

//         const selectedCategory = await Category.findById(categoryId).populate("courses").exec();

//         console.log(selectedCategory);

//         if(!selectedCategory) {
//             console.log("Category not found.");
//             return res.status(404).json({
//                 success: false,
//                 message: "Category not found"
//             });
//         }

//         if(selectedCategory.courses.length === 0){
//             console.log("No courses found for the selected category.");
//             return res.status(404).json({
//                 success: false,
//                 message: "No courses found for the selected category."
//             });
//         }

//         const selectedCourses = selectedCategory.courses;

//         const categoriesExceptSelected = await Category.find({
//             _id: { $ne: categoryId},
//         }).populate("courses");
//         let differentCourses = [];
//         for(const category of categoriesExceptSelected) {
//             differentCourses.push(...category.courses);
//         }

//         const allCategories = await Category.find().populate("courses");
//         const allCourses = allCategories.flatMap((category) => category.courses);
//         const mostSellingCourses = allCourses.sort((a,b) => b.sold - a.sold).slice(0,10);

//         res.status(200).json({
//             selectedCourses: selectedCourses,
//             differentCourses: differentCourses,
//             mostSellingCourses: mostSellingCourses
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: "Internal Server Error",
//             error: error.message
//         });
//     }
// };