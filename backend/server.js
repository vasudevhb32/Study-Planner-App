import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ========================
   Study Task Schema
======================== */

const studySchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  deadline: { type: Date, required: true },
  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Medium"
  },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

const StudyTask = mongoose.model("StudyTask", studySchema);

/* ========================
   CRUD ROUTES
======================== */

// GET ALL
app.get("/api/study", async (req, res) => {
  try {
    const tasks = await StudyTask.find().sort({ deadline: 1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE
app.post("/api/study", async (req, res) => {
  try {
    const task = await StudyTask.create(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE
app.put("/api/study/:id", async (req, res) => {
  try {
    const updated = await StudyTask.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE
app.delete("/api/study/:id", async (req, res) => {
  try {
    await StudyTask.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});