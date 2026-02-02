const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Yahan maine 'cluster0.51l7ww2' ko hata kar 'cluster0.fouolyl' kar diya hai
        await mongoose.connect(`mongodb+srv://${process.env.DbUserName}:${process.env.DbPassword}@cluster0.fouolyl.mongodb.net/${process.env.DbName}`);
        console.log("MongoDB Connected... ✅");
    } catch (err) {
        console.log("MongoDB Error... ❌");
        console.log(err);
        process.exit(1);
    }
}

module.exports = connectDB;