const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// Donate Food
router.post("/donate", async (req, res) => {

    try {

        const food = new Food(req.body);

        await food.save();

        res.json({
            success: true,
            message: "Food Listed Successfully"
        });

    } catch (err) {
        res.status(500).json(err);
    }

});

// Available Food
router.get("/foods", async (req, res) => {

    try {

        const foods = await Food.find({
            status: "Available"
        });

        res.json(foods);

    } catch (err) {
        res.status(500).json(err);
    }

});

module.exports = router;