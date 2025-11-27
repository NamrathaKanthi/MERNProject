require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const app = express();
const authRoutes = require('./routes/authRoutes.js');
const PORT = process.env.PORT || 3000;
const userModel = require('./models/users');

app.use(express.json());

const corsOptions = {
  origin: 'http://localhost:3001',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
app.use(cors(corsOptions));
// app.options('*', cors(corsOptions));

mongoose.connect('mongodb://localhost:27017/react-database');

app.use('/api/auth', authRoutes);

// app.post("/api/auth/register", (req, res) => {
//   userModel.create({
//     name: req.body.name,
//     email: req.body.email,
//     password: req.body.password
//   }).then(() => {res.json({ message: "User registered successfully" });
//   });
// });

// app.post("/api/auth/login", (req, res) => {
//   userModel.findOne({ name: req.body.name }).then(user => {
//     if (user && user.password === req.body.password) {
//       res.json({ message: "Login successful" , user});
//     } else {
//       res.status(401).json({ message: "Invalid email or password" });
//     }    
//   });
// });

// app.get("/api/auth/getUsers", (req, res) => {
//   userModel.find()
//   .then(users => {res.json(users)});
// });

// app.post("/api/auth/addUser", (req, res) => {
//   const user = new userModel({
//     name: req.body.name,
//     email: req.body.email,
//     age: Number(req.body.age)
//   });
//   user.save().then(() => res.json({ message: "User added successfully" }));
// });

// app.put("/api/auth/editUser/:id", (req, res) => {
//   const userId = req.params.id;
//   const updatedData = {
//     name: req.body.name,
//     email: req.body.email,
//     age: req.body.age
//   };
//   userModel.findByIdAndUpdate(userId, updatedData, { new: true })
//   .then(() => res.json({ message: "User updated successfully" }));
// });

// app.delete("/api/auth/deleteUser/:id", (req, res) => {
//   const userId = req.params.id;
//   userModel.findByIdAndDelete(userId)
//   .then(() => res.json({ message: "User deleted successfully" }));
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
