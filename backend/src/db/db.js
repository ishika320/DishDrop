const mongoose = require('mongoose');



function connectDB(){
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/food-view";

    mongoose.connect(mongoUri)
    .then(() =>{
        console.log("MongoDb connected");
    })
    .catch((err) => {
        console.log("MongoDB connection error:", err);
    })
}

module.exports = connectDB;