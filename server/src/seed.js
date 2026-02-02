const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Note: Agar error aaye 'Cannot find module', to is path ko check karein
// Yeh maan kar chal rahe hain ke seed.js bahar hai aur model src ke andar hai
const { Product } = require('./model/products'); 

dotenv.config();

const seedData = async () => {
    try {
        // Yahan maine aapka SAHI wala address daal diya hai (fouolyl)
        const uri = `mongodb+srv://${process.env.DbUserName}:${process.env.DbPassword}@cluster0.fouolyl.mongodb.net/${process.env.DbName}`;
        
        console.log("Connecting to DB...");
        await mongoose.connect(uri);
        console.log("✅ MongoDB Connected!");

        // 1. Purana Data Saaf Karein
        await Product.deleteMany({});
        console.log("🧹 Purana data delete ho gaya.");

        // 2. Naya Data Dalein
        const dummyProducts = [
            {
                name: "Handcrafted Peshawari Chappal",
                description: "Authentic leather sandals from Peshawar.",
                price: 3500,
                category: "Footwear",
                imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
                inStock: true
            },
            {
                name: "Sindhi Ajrak Shawl",
                description: "Premium cotton Ajrak with traditional block print.",
                price: 2200,
                category: "Clothing",
                imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80",
                inStock: true
            },
            {
                name: "Multani Blue Pottery Vase",
                description: "Hand-painted ceramic vase from Multan.",
                price: 4500,
                category: "Home Decor",
                imageUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&q=80",
                inStock: true
            },
            {
                 name: "Truck Art Tray",
                 description: "Vibrant serving tray inspired by Pakistan's truck art.",
                 price: 1800,
                 category: "Home Decor",
                 imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=500&q=80",
                 inStock: true
             }
        ];

        await Product.insertMany(dummyProducts);
        console.log("🎉 Items Successfully Add ho gayi hain!");

        process.exit();

    } catch (error) {
        console.error("❌ Error aa gaya:", error);
        process.exit(1);
    }
};

seedData();