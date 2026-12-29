
const express = require("express");

const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("CareerConnect Backend is Running!");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
