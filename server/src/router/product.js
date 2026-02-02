const express = require("express");
const { User } = require("../model/auth");
const bcrypt = require('bcrypt');
const { AuthMiddleware } = require("../middleware/auth");
const { isAdmin } = require("../middleware/checkRole"); // ✅ Brackets lagaye
const { Product } = require("../model/products");
const productRouter = express.Router();


// src/router/product.js mein pehla route aisa hona chahiye:
productRouter.get("/", async (req, res) => {
    try {
        const products = await Product.find({});
        res.send(products); // Agar products list hai to products bhejain
    } catch (error) {
        res.status(400).send(error.message);
    }
});

productRouter.get("/getProduct/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) throw new Error("Product not found");
        res.send({ message: "Product fetched successfully", product });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

// ✅ AuthMiddleware pehle aayega, phir isAdmin aayega
productRouter.post("/addProduct", AuthMiddleware, isAdmin, async (req, res) => {
    try {
        const { user } = req; // AuthMiddleware user data yahan deta hai
        const { name, description, price, category, imageUrl, inStock } = req.body;
        
        const product = await Product({
            name,
            description,
            price,
            category,
            imageUrl,
            inStock,
            userId: user._id
        });

        await product.save();
        res.send({ message: "Products added successfully", product });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

// ✅ Yahan bhi dono middleware lagayein
productRouter.delete('/deleteProduct/:id', AuthMiddleware, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product) throw new Error("Product not found");
        res.send({ message: "Product deleted successfully", product });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

// ✅ Yahan bhi dono middleware lagayein
productRouter.patch('/updateProduct/:id', AuthMiddleware, isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const product = await Product.findByIdAndUpdate(id, data, { new: true });
        if (!product) throw new Error("Product not found");
        res.send({ message: "Product updated successfully", product });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

module.exports = { productRouter };