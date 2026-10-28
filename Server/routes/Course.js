const express = require('express');
const router = express.Router();

const { 
    auth, 
    isInstructor, 
    isAdmin, 
    isStudent 
} = require('../middleswares/auth');

const { createCourse, showAllCourses, getCourseDetails } = require('../controllers/Course');
const { createSection, updateSection, deleteSection } = require('../controllers/Section');
const { updatedSubSection, createSubSection, deleteSubsection } = require('../controllers/Subsection');
const { createCategory, showAllCategories, categoryPageDetails } = require('../controllers/Category');
const { createRating, getAverageRating, getAllRating } = require('../controllers/RatingAndReview');

router.post('/createCourse', auth, isInstructor, createCourse);
router.post('/addSection', auth, isInstructor, createSection);
router.post('/updateSection', auth, isInstructor, updateSection);
router.post('/deleteSection', auth, isInstructor, deleteSection);
router.post('updateSubSection', auth, isInstructor, updatedSubSection);
router.post('/addSubSection', auth, isInstructor, createSubSection);
router.post('/deleteSubSection', auth, isInstructor, deleteSubsection);
router.get('/getAllCourses', showAllCourses);
router.get('/getCourseDetails', getCourseDetails);

// ********************************************************************************************************
//                                      Category routes (Only by Admin)
// ********************************************************************************************************
// Category can Only be Created by Admin
// TODO: Put IsAdmin Middleware here
router.post('/createCategory', auth, isAdmin, createCategory);
router.get('/showAllCategories', showAllCategories);
router.post('/getCategoryPageDetails', categoryPageDetails);

// ********************************************************************************************************
//                                      Rating and Review
// ********************************************************************************************************

router.post('/createRating', auth, isStudent, createRating);
router.post('/getAverageRating', getAverageRating);
router.post('/getReviews', getAllRating);

module.exports = router;