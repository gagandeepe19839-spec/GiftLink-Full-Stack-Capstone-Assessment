
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { connectToDatabase } = require("./db");

// User Registration API
router.post("/api/auth/register", async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { username, email, password } = req.body;

        const existingUser = await db.collection("users").findOne({
            email: email
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await db.collection("users").insertOne({
            username,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration successful",
            userId: result.insertedId
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// User Login API
router.post("/api/auth/login", async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { email, password } = req.body;

        const user = await db.collection("users").findOne({
            email: email
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || "change-this-secret",
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update User Information API
router.put("/api/auth/update", async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { email, username } = req.body;

        const result = await db.collection("users").updateOne(
            { email: email },
            { $set: { username: username } }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User information updated successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
