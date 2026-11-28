const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const Pet = require("./models/pet");
const Adoption = require("./models/adoption");

app.use(express.static(path.join(__dirname, "../")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

const PORT = 8080;

async function connectDB() {
try {
    await mongoose.connect("mongodb://127.0.0.1:27017/tailwag");
    console.log("MongoDB connected successfully");
} catch(error) {
    console.log("MongoDB connection error");
}
}
connectDB();

app.get("/api/pets", async (req, res) => {
    try {

        const pets = await Pet.find();
        console.log("Pets found:", pets);

        res.json(pets);
    }catch(error) {
        res.status(500).json({message: "Failed tp fetch pets" });
    }
});

app.post("/api/adoptions", async (req, res) => {
    try {
        const adoption = new Adoption(req.body);

        await adoption.save();

        res.status(201).json({
            message: "Adoption request submitted successfully",
            adoption
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit adoption request"
        });
    }
});

// Admin Route

app.get("/admin", async (req, res) => {
    try {
        const pets = await Pet.find();
        res.render("admin", { pets });
    } catch (error) {
        res.status(500).send("Failed to load admin page");
    }
});

// Add Route
app.get("/admin/add", (req, res) => {
    res.render("addPet");
});

app.post("/admin/add", async (req, res) => {
    try {

        const newPet = new Pet({
            name: req.body.name,
            breed: req.body.breed,
            age: req.body.age,
            gender: req.body.gender,
            location: req.body.location,
            category: req.body.category,
            vaccination: req.body.vaccination,
            image: req.body.image,
            description: req.body.description,
            adoptionStatus: req.body.adoptionStatus
        });

        await newPet.save();

        res.redirect("/admin");

    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to add pet");
    }
});

// Edit Route

app.get("/admin/edit/:id", async (req, res) => {
    try {
        const pet = await Pet.findById(req.params.id);

        res.render("editPet", { pet });

    } catch (error) {
        res.status(500).send("Failed to load edit page");
    }
});

// Update Route
app.post("/admin/edit/:id", async (req, res) => {
    try {

        await Pet.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            breed: req.body.breed,
            age: req.body.age,
            gender: req.body.gender,
            location: req.body.location,
            category: req.body.category,
            vaccination: req.body.vaccination,
            image: req.body.image,
            description: req.body.description,
            adoptionStatus: req.body.adoptionStatus
        });

        res.redirect("/admin");

    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to update pet");
    }
});

// Delete Route
app.post("/admin/delete/:id", async (req, res) => {
    try {

        await Pet.findByIdAndDelete(req.params.id);

        res.redirect("/admin");

    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to delete pet");
    }
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});