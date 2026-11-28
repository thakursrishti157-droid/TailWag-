const mongoose = require("mongoose");

const adoptionSchema = new mongoose.Schema({
    petName: {
        type: String,
        required: true
    },

    adopterName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    message: {
        type: String
    },

    status: {
        type: String,
        default: "Pending"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Adoption", adoptionSchema);