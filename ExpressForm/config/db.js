const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/expressForm");
        console.log("Database connect successfully");
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = connectDb;