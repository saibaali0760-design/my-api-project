// const express = require ("express")
// const dotenv = require("dotenv");
// dotenv.config();
// const app = express();
// const PORT = process.env.PORT;
// app.listen(PORT,()=>{
//   console.log(`server is running on port ${PORT}`)
// })

// app.get("/about",(req,res)=>{
//     res,send("this is about page");
// })
// app.get("/",(req,res)=>{
//     res.send("home page")
// })

import express from "express";
import dotenv from "dotenv";

import connectDB from "../config/db.js";
import userRoutes from "../routes/userRoutes.js";
import authRoutes from "../routes/AuthRoutes.js";
import productRoutes from "../routes/productRoutes.js";
dotenv.config();

const app = express();

app.use(express.json());

connectDB();

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

app.get("/about", (req, res) => {
  res.send("this is about page");
});

app.get("/", (req, res) => {
  res.send("home page");
});