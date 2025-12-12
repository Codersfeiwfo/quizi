const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// === DATABASE CONNECTION ===
mongoose.connect("mongodb://localhost:27017/web-ascent")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// === USER SCHEMA ===
const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
    totalPoints: { type: Number, default: 0 },
    completedMissions: { type: [String], default: [] }
});

const User = mongoose.model("User", UserSchema);

// === MISSION SCHEMA ===
const MissionSchema = new mongoose.Schema({
    id: String,
    title: String,
    tier: String,
    rewardPoints: Number,
    content: String,
    task: String
});

const Mission = mongoose.model("Mission", MissionSchema);

// === API: GET ALL MISSIONS ===
app.get("/missions", async (req, res) => {
    const missions = await Mission.find();
    res.json(missions);
});

// === REGISTER ===
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const exists = await User.findOne({ username });
    if (exists) return res.json({ error: "User already exists" });

    const newUser = await User.create({ username, password });
    res.json({ message: "User registered", user: newUser });
});

// === LOGIN ===
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.json({ error: "User not found" });

    if (user.password !== password)
        return res.json({ error: "Wrong password" });

    res.json({
        message: "Login success",
        user: {
            username: user.username,
            totalPoints: user.totalPoints,
            completedMissions: user.completedMissions
        }
    });
});

// === COMPLETE MISSION ===
app.post("/complete", async (req, res) => {
    const { username, missionId, points } = req.body;

    const user = await User.findOne({ username });

    if (!user) return res.json({ error: "User not found" });

    if (!user.completedMissions.includes(missionId)) {
        user.completedMissions.push(missionId);
        user.totalPoints += points;
    }

    await user.save();
    res.json({ message: "Mission saved", user });
});

// === START SERVER ===
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
