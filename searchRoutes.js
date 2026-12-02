
const express = require("express");
const router = express.Router();
const { connectToDatabase } = require("./db");

// Search gifts by category
router.get("/api/search", async (req, res) => {
    try {
        const db = await connectToDatabase();

        const category = req.query.category;

        let filter = {};

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            };
        }

        const items = await db.collection("items")
            .find(filter)
            .toArray();

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;
