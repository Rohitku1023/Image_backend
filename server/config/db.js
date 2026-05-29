// const mongoose = require('mongoose');
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import express from 'express';
dotenv.config();

const app=express();
app.use(express.json());

const connectDB=async () =>{
  mongoose.connect(process.env.MONGO_URI)
  .then(()=>{
    console.log("MongoDB connected successfully");
  })
  .catch((err)=>{
    console.error("MongoDB connection error:", err);
    process.exit(1);
  })
}



export default connectDB;