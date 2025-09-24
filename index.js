// const express = require('express');
// const bodyParser = require('body-parser');
// const cors=require('cors');
// const mongoose = require('mongoose');

// const app = express();
// const PORT = process.env.PORT || 6000;
// const MONGO_URI="mongodb+srv://vishumodidev:vishumodidev@pesproject.lvvwipy.mongodb.net/?retryWrites=true&w=majority&appName=pesproject"
// mongoose.connect(MONGO_URI).then(() => console.log('MongoDB connected'))
//   .catch(err => console.log(err));

//   //userschema

//   const userSchema = new mongoose.Schema({
//     name: String,
//     email: String
//   })
//   const User= mongoose.model('User',userSchema);

//   //create

//   app.post('/createUserData', async (req, res) => {
//     try {
//       const newUser = new User(req.body);
//       await newUser.save();
//       res.status(201).json({ message: "User created successfully" });
//     } catch (err) {
//       res.status(400).json({ error: err.message });
//     }
//   });
  
//   //Get data
//   app.get('/getusers',async(req,res)=>{
// const data= await User.find();
// if(data)
// {
//     res.status(200).json({"Users fetched successfully data":data});
//     return;
// }else
// {
//     res.status(404).json({"message":"No users found"})
//     return;
// }
//   })

//   //Update
//   app.put('/updateuser/:id',async(req,res)=>{
//   const id=req.params.id;
//   const data= await User.findByIdAndUpdate(id,req.body,{new:true});
//   if(data)
//   {
//     res.status(200).json({"message":"User updated successfully","data":data});
//     return;
//   }else{
//     res.status(404).json({"message":"User not found"});
//     return;
//   }
//   })
//     //Delete
//     app.delete('/deleteUser/:id',async(req,res)=>{
// const id=req.params.id;
// const data= await User.findByIdAndDelete(id);
// if (data) res.status(200).json({"message":"User deleted successfully"});
// else res.status(404).json({"message":"User not found"});
//     })


//   app.listen('PORT',(req,res)=>{
//     console.log(`Server is running on port ${PORT}`);
//   })



// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb+srv://vishumodidev:vishumodidev@pesproject.lvvwipy.mongodb.net/?retryWrites=true&w=majority&appName=pesproject");

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model("User", userSchema);

// Routes
app.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.put("/users/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
});

app.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
