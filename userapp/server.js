const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors")

const authRoutes = require("./routers/auth");
// const dashboardRoutes = require("./routers/dashboard");

const app = express();
app.use(express.json());
app.use(cors())

app.use("/auth", authRoutes);
// app.use("/dashboard", dashboardRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/jwtdemo")
  .then(() => {
    console.log("DB connected successfully");
  })
  
app.listen(3000, () => console.log("Server running on port 3000"));
