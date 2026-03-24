// User.model.js - User Database Schema
// Defines the structure for a User document in MongoDB
// Reference: Mongoose Schema - reference-mongodb.md

import mongoose from 'mongoose';

// Define the user schema with field types and validation
// Reference: mongoose.Schema({ field: { type, required, default, unique } })
const userSchema = new mongoose.Schema({
  // User's display name
  name: {
    type: String,
    required: true,
  },

  // User's email address - must be unique
  email: {
    type: String,
    required: true,
    unique: true,
  },

  // Hashed password - stored securely using bcrypt
  // Reference: bcrypt.hash(password, 10) - reference-backend.md
  password: {
    type: String,
    required: true,
  },

  // When the user last logged in
  // Reference: Date object - reference-javascript.md
  lastLogin: {
    type: Date,
    default: Date.now,
  },

  // When the user account was created
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create the model from the schema
// "User" maps to the "users" collection in MongoDB
// Reference: mongoose.model('ModelName', schema) - reference-mongodb.md
const User = mongoose.model('User', userSchema);

export default User;
