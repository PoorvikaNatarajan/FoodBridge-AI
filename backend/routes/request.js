const express = require("express");
const router = express.Router();

const Food = require("../models/Food");
const FoodRequest = require("../models/FoodRequest");

// Request Food
router.post("/request-food/:id", async (req, res) => {

    try {

        const food = await Food.findById(req.params.id);

        if (!food) {

            return res.json({
                success: false,
                message: "Food Not Found"
            });

        }

        const request = new FoodRequest({

            foodId: food._id,

            donorPhone: food.phone,

            receiverName: req.body.receiverName,

            receiverPhone: req.body.receiverPhone,

            receiverAddress: req.body.receiverAddress

        });

        await request.save();

        food.status = "Requested";

        await food.save();

        res.json({

            success: true,

            message: "Food Request Sent"

        });

    } catch (err) {

        res.status(500).json(err);

    }

});

// Donor Requests
router.get("/donor-requests/:phone", async (req, res) => {

    try {

        const requests = await FoodRequest.find({
            donorPhone: req.params.phone
        });

        res.json(requests);

    } catch (err) {

        res.status(500).json(err);

    }

});

// Accept Request
router.put("/accept/:id", async (req, res) => {

    try {

        await FoodRequest.findByIdAndUpdate(req.params.id, {
            status: "Accepted"
        });

        res.json({
            success: true
        });

    } catch (err) {

        res.status(500).json(err);

    }

});

// Reject Request
router.put("/reject/:id", async (req, res) => {

    try {

        await FoodRequest.findByIdAndUpdate(req.params.id, {
            status: "Rejected"
        });

        res.json({
            success: true
        });

    } catch (err) {

        res.status(500).json(err);

    }

});

module.exports = router;