// server/index.js
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//
app.use(cors());
app.use(express.json());

// root route
app.get("/", (req, res) => {
  res.send("Trip Planner API is running");
});

// test route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
  });

// MongoDB (enable when you have MONGO_URI configured)
// const MONGO_URI = process.env.MONGO_URI;
// mongoose
//   .connect(MONGO_URI)
//   .then(() => {
//     console.log("MongoDB connected");
//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   })
//   .catch((err) => console.error(err));
