require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db.js");
const authroutes = require("./route/authroutes.js");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Server is running");
});

app.use("/api/auth", authroutes);

const startserver = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in environment variables");
    }
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is Running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};

startserver();
