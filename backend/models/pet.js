const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
    name: String,
    breed: String,
    age: Number,
    gender: String,
    location: String,
    category: String,
    vaccination: String,
    image: String,
    description: String,
    adoptionStatus: String
});

const Pet = mongoose.model("Pet", petSchema);

module.exports = Pet;