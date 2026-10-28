const mongoose = require('mongoose');
require('dotenv').config();

exports.connect = () => {
    mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("Database connection successful"))
    .catch((error) => {
        console.log("Error Connecting with Database");
        console.error(error);
        process.exit(1);
    });
};