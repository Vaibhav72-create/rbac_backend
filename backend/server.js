require("dotenv").config();
// console.log("JWT_SECRET:", process.env.JWT_SECRET);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const fileRoutes = require("./routes/fileRoutes");
// const authMiddleware = require("./middleware/authMiddleware");
const { verifyToken } = require("./middleware/authMiddleware");

const app = express();
// app.use(express.json());
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

// app.use("/api/files", authMiddleware, fileRoutes);
// app.use("/api/files", verifyToken, fileRoutes);

app.get("/", (req, res) => {
  res.send("RBAC Backend is running");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));
