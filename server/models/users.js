const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({ 
    name: String,
    email: {type: String, unique: true},
    age: Number,
    password: String,
    role: { type: String, enum: ['User', 'Admin'], default: 'User' }
});

const userModel = mongoose.model('users', userSchema);
module.exports = userModel;
