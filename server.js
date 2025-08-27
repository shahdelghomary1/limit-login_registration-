import express from "express";
import dotenv from "dotenv";
import connectDB from './src/config/db.js';
import authRoutes from "./src/routes/auth.js";

dotenv.config();

// Connect DB
connectDB();

const app = express();
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running!");
});


app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
