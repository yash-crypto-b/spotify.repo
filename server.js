import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import userRoutes from "./src/Routes/userRoutes.js";
import artistRoutes from "./src/Routes/artistRoutes.js";
import authRoutes from "./src/Routes/authRoutes.js";
import connectDB from './src/DB/db.js'
connectDB();


dotenv.config();

const app = express();

app.use(express.json());


// routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/artist", artistRoutes);


// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)

.then(() => {
  console.log("connected to the database");
})

.catch((err) => {
  console.log(err);
});


// SERVER
app.listen(3000, () => {
  console.log("the server is running on port 3000");
});