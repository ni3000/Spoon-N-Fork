require('dotenv').config();
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require("express-validator");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fetchUser = require('../middleware/fetchdetails');
const jwtSecret = process.env.JWT_SECRET;

// ===================== CREATE USER =====================
router.post("/createuser",
    [
        body('name', 'Name should be at least 5 characters').isLength({ min: 5 }),
        body('email', 'Invalid Email').isEmail(),
        body('password', 'Password must be at least 5 characters').isLength({ min: 5 })
    ],
    async (req, res) => {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        try {
            const email = req.body.email.toLowerCase().trim();
            // check if user already exists
            let existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    error: "User already exists"
                });
            }

            // hash password
            const salt = await bcrypt.genSalt(10);
            const secPassword = await bcrypt.hash(req.body.password, salt);

            // create user
            await User.create({
                name: req.body.name,
                email,
                password: secPassword,
                location: req.body.location
            });

            return res.json({ success: true });

        } catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                error: "Server Error"
            });
        }
    }
);

// ===================== LOGIN USER =====================
router.post("/loginUser",
    [
        body('email', 'Invalid Email').isEmail(),
        body('password', 'Password must be at least 5 characters').isLength({ min: 5 })
    ],
    async (req, res) => {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const { password } = req.body;
        const email = req.body.email.toLowerCase().trim();

        try {
            const userData = await User.findOne({ email });

            // user not found
            if (!userData) {
                return res.status(400).json({
                    success: false,
                    error: "Invalid Email or Password"
                });
            }

            // password mismatch
            const pwdCompare = await bcrypt.compare(password, userData.password);
            if (!pwdCompare) {
                return res.status(400).json({
                    success: false,
                    error: "Invalid Email or Password"
                });
            }

            // generate JWT
            const data = {
                user: {
                    id: userData.id
                }
            };

            if (!jwtSecret) {
                return res.status(500).json({ success: false, error: "Server configuration error" });
            }
            const authToken = jwt.sign(data, jwtSecret, { expiresIn: '7d' });

            return res.json({
                success: true,
                authToken
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                error: "Server Error"
            });
        }
    }
);

// ===================== USER PROFILE =====================
router.get("/profile", fetchUser, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, error: "User not found" });
        }

        return res.json({ success: true, user });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, error: "Server Error" });
    }
});

router.put("/profile",
    fetchUser,
    [
        body('name', 'Name should be at least 5 characters').isLength({ min: 5 }),
        body('location', 'Address is required').trim().notEmpty()
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        try {
            const user = await User.findByIdAndUpdate(
                req.user.id,
                {
                    name: req.body.name.trim(),
                    location: req.body.location.trim()
                },
                { new: true, runValidators: true }
            ).select('-password');

            if (!user) {
                return res.status(404).json({ success: false, error: "User not found" });
            }

            return res.json({ success: true, user });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ success: false, error: "Server Error" });
        }
    }
);

module.exports = router;
