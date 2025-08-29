import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.error("MongoDB connection error ❌", err));

// Simple route to test connection
app.get("/", async (req, res) => {
  const state = mongoose.connection.readyState;
  if (state === 1) {
    res.send("MongoDB is connected ✅");
  } else {
    res.send("MongoDB is NOT connected ❌");
  }
});
const PORT = process.env.PORT || 5000; // fallback
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));


