const express = require("express");
const { User } = require("../model/auth");
const bcrypt = require('bcrypt');
const { validateLogin, validateSignup } = require("../lib/utils");

// ⭐ ZAROORI: Ye dono middlewares import karna lazmi hain ⭐
const { AuthMiddleware } = require("../middleware/auth"); 
const { isSuperAdmin } = require('../middleware/checkRole');

const authRouter = express.Router();

/**
 * ROUTE: Update User Role (Admin/User banana)
 * ACCESS: Sirf Superadmin ke liye
 */
authRouter.patch("/update-role/:userId", AuthMiddleware, isSuperAdmin, async (req, res) => {
    try {
        const { userId } = req.params;
        const { newRole } = req.body; // 'admin' ya 'user' mangwayein

        // Check karein ke role valid hai ya nahi
        const validRoles = ['user', 'admin', 'superadmin'];
        if (!validRoles.includes(newRole)) {
            throw new Error("Invalid Role selection");
        }

        // User ko dhoondo aur role update karo
        const updatedUser = await User.findByIdAndUpdate(
            userId, 
            { role: newRole }, 
            { new: true }
        );

        if (!updatedUser) {
            throw new Error("User nahi mila");
        }

        res.json({ message: `User ab ${newRole} ban gaya hai!`, user: updatedUser });

    } catch (error) {
        res.status(400).json({ message: "Galti ho gayi", error: error.message });
    }
});


/**
 * ROUTE: Signup
 */
authRouter.post("/signup", async (req, res) => {
    try {
        validateSignup(req);

        const { name, email, password } = req.body;

        const user = await User.findOne({ email });
        if (user) {
            throw new Error("User already exists with this email");
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const newUser = await User({
            name,
            email,
            password: hashpassword,
            age: 18,
            gender: "Male"
        })

        await newUser.save();
        res.status(201).send({ message: "User created successfully", user: newUser });

    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})


/**
 * ROUTE: Login
 */
authRouter.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        validateLogin(req)

        const user = await User.findOne({ email })
        if (!user) {
            throw new Error("Invalid email or password")
        }

        const isPasswordMatch = await user.validatePassword(password);
        if (!isPasswordMatch) {
            throw new Error("Invalid email or password")
        }

        const token = await user.getJwt();

        // Set cookie
        res.cookie('token', token, {
            expires: new Date(Date.now() + 24 * 3600000), // 24 hours
            httpOnly: true, // Security ke liye
        })

        res.status(200).json({ message: "User logged in successfully", data: user })

    } catch (error) {
        res.status(400).json({ message: "Bad Request", error: error.message })
    }
})


/**
 * ROUTE: Logout
 */
authRouter.post('/logout', (req, res) => {
    try {
        res.cookie('token', null, {
            expires: new Date(Date.now()),
        })
        res.json("Logout Successfully !")
    } catch (error) {
        res.status(400).json({ message: "Bad Request", error: error.message })
    }
})

/**
 * ROUTE: Get All Users (Superadmin only)
 * ACCESS: Sirf Superadmin ke liye
 * RETURNS: Tamaam users without passwords
 */
authRouter.get("/all-users", AuthMiddleware, isSuperAdmin, async (req, res) => {
    try {
        // Sab users ko fetch karo aur password ko exclude karo
        const users = await User.find({}, { password: 0 });

        if (!users || users.length === 0) {
            return res.json({ message: "Koi user nahi mila", users: [] });
        }

        res.status(200).json({ 
            message: "Sab users successfully fetch ho gaye!", 
            totalUsers: users.length,
            users: users 
        });

    } catch (error) {
        res.status(400).json({ message: "Galti ho gayi", error: error.message });
    }
});

/**
 * ROUTE: Delete User (Superadmin only)
 * ACCESS: Sirf Superadmin ke liye
 * SAFETY: Superadmin apna account delete nahi kar sakta
 */
authRouter.delete("/delete-user/:userId", AuthMiddleware, isSuperAdmin, async (req, res) => {
    try {
        const { userId } = req.params;
        const superadminId = req.user._id.toString();

        // Safety Check: Superadmin apna account delete nahi kar sakte
        if (userId === superadminId) {
            throw new Error("Superadmin apna account khud delete nahi kar sakta!");
        }

        // User ko dhoondo aur delete karo
        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            throw new Error("User nahi mila ya pehle se delete ho chuka hai");
        }

        res.status(200).json({ 
            message: "User deleted successfully", 
            deletedUser: {
                id: deletedUser._id,
                name: deletedUser.name,
                email: deletedUser.email
            }
        });

    } catch (error) {
        res.status(400).json({ message: "Galti ho gayi", error: error.message });
    }
});

module.exports = {
    authRouter
}