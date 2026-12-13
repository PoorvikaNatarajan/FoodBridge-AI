const mongoose = require("mongoose");

const FoodRequestSchema = new mongoose.Schema({

    foodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Food",
        required: true
    },

    donorPhone: String,

    receiverName: String,

    receiverPhone: String,

    receiverAddress: String,

    status: {
        type: String,
        default: "Pending"
    },

    requestedAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("FoodRequest", FoodRequestSchema);