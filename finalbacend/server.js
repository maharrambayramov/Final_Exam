const express = require("express");
const cors = require("cors");
const bodyparser = require("body-parser");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
dotenv.config();
const DB = process.env.DB_URL;

mongoose
  .connect(DB)
  .then(() => console.log("Server connected to MongoDB!"))
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });

const app = express();

app.use(cors());
app.use(bodyparser.json());

const { Schema } = mongoose;

const robotsSchema = new Schema({
  image: {
    type: String,
  },
  name: {
    type: String,
  },
  title: {
    type: String,
  },
});

const Robots = mongoose.model("robots", robotsSchema);

app.get("/robots", async (req, res) => {
  try {
    const robots = await Robots.find();
    res.send(robots);
  } catch (err) {
    res.status(500).json({ message: err });
  }
});
app.get("/robots/:id", async (req, res) => {
  try {
    const robotsId = req.params.id;
    const robots = await Robots.findById(robotsId);
    if (!robots) return res.status(404).json({ message: "Robot not found" });
    res.send(robots);
  } catch (err) {
    res.status(500).json({ message: err });
  }
});
app.post("/robots", async (req, res) => {
  const Updaterobots = req.body;
  try {
    const robots = new Robots(Updaterobots);
    await robots.save();
    res.status(201).send(robots);
  } catch (err) {
    res.status(500).json({ message: err });
  }
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Server Qaldirildi ${PORT}`);
});
