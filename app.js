
const express = require("express");
const app = express();

const giftRoutes = require("./giftRoutes");
const searchRoutes = require("./searchRoutes");

app.use(express.json());

// Gift API routes
app.use(giftRoutes);

// Search API route
app.use(searchRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to GiftLink API");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`GiftLink server running on port ${PORT}`);
});

module.exports = app;
