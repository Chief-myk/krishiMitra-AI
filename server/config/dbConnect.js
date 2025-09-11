// config/dbconnection.js

const mongoose = require("mongoose");
require("dotenv").config();

const dbConnect = async () => {
    try {
        const connection = await mongoose.connect("mongodb://localhost:27017/KrishiMitra_AI");
        console.log("Mongoose Connected Successfully");
    } catch (error) {
        console.error("Database Connection Error: ", error);
    }
};

module.exports = dbConnect;