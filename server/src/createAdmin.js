const mongoose = require('mongoose');
const { User } = require('./model/auth'); 
const bcrypt = require('bcrypt');

// Yahan maine Naya Password (hasnain123) laga diya hai
const uri = "mongodb+srv://husnainayaz16:hasnain123@cluster0.fouolyl.mongodb.net/test";

const createSuperAdmin = async () => {
    try {
        await mongoose.connect(uri);
        console.log("✅ MongoDB Connected!");

        // 1. Purana admin saaf karein
        const email = "admin@bazaar.com";
        await User.deleteOne({ email });
        console.log("🧹 Purana Admin delete kiya.");

        // 2. Password Hash karein
        const password = "Admin@12345"; // Yeh Admin ka Login password hoga
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Naya Superadmin banayein
        const adminUser = new User({
            name: "Super Admin",
            email: email,
            password: hashedPassword,
            role: "superadmin",
            age: 25,
            gender: "male"
        });

        await adminUser.save();
        console.log("🎉 Superadmin Created Successfully!");
        console.log("👉 Email: admin@bazaar.com");
        console.log("👉 Pass : Admin@12345");

        process.exit();
    } catch (error) {
        console.error("❌ Error:", error.message);
        process.exit(1);
    }
};

createSuperAdmin();