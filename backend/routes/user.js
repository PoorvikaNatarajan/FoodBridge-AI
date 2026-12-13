const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register
router.post("/register", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.json({
            success: true,
            message: "Registered Successfully"
        });

    } catch (err) {
        res.status(500).json(err);
    }
});

// Login
router.post("/login", async (req, res) => {

    try {

        const user = await User.findOne({
            email: req.body.email,
            password: req.body.password
        });

        if (!user) {
            return res.json({
                success: false,
                message: "Invalid Login"
            });
        }

        res.json({
            success: true,
            role: user.role,
            email: user.email
        });

    } catch (err) {
        res.status(500).json(err);
    }

});

module.exports = router;