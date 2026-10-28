const express = require('express');
const app = express();

const userRoutes = require('./routes/User');
const profileRoutes = require('./routes/Profile');
const courseRoutes = require('./routes/Course');
const paymentRoutes = require('./routes/Payments');

const cors = require('cors');
const cookieParser = require('cookie-parser');
const fileUpload = require('express-fileupload');
const dotenv = require('dotenv');
const { cloudinaryConnect } = require('./config/cloudinay');
const database = require("./config/database");

dotenv.config();
const PORT = process.env.PORT || 4000;

//database connect
database.connect();

//middlewares
app.use(express.json());
app.use(cookieParser());

//cors
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

//fileupload
app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: "/tmp"
    })
);

//cloudinary
cloudinaryConnect();

//routes
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment" , paymentRoutes);

//defroute
app.get("/", (req, res) => {
    return res.json({
        success: true,
        message: "Your server is up and running...."
    });
});

//activate the listen
app.listen(PORT, () => {
    console.log(`App is running at ${PORT}`)
});