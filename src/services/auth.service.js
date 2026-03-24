// auth.service.js - Authentication Business Logic
// Handles user registration, login, and profile retrieval
// Reference: bcrypt, JWT - reference-backend.md

import bcrypt from 'bcryptjs';
import User from '../models/User.model.js';
import { generateToken } from '../utils/jwt.utils.js';

// Register a new user with email and password
// Reference: bcrypt.hash(password, 10), Model.findOne(), Model.create() - reference-backend.md, reference-mongodb.md
export const register = async (name, email, password) => {
  // Check if a user with this email already exists
  const existing = await User.findOne({ email });
  if (existing) {
    const error = new Error('Email already registered.');
    error.statusCode = 409;
    throw error;
  }

  // Hash the password before saving (10 salt rounds)
  // Reference: await bcrypt.hash(password, 10) - reference-backend.md
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create the user in the database
  // Reference: await Model.create({ data }) - reference-mongodb.md
  const user = await User.create({ name, email, password: hashedPassword });

  // Generate a JWT token for the new user
  const token = generateToken(user);

  // Return token and user data (manually exclude password)
  // Reference: Object creation - reference-javascript.md
  return {
    token,
    user: { id: user._id, email: user.email, name: user.name },
  };
};

// Login a user with email and password
// Reference: bcrypt.compare(), Model.findOne() - reference-backend.md, reference-mongodb.md
export const emailLogin = async (email, password) => {
  // Find user by email
  const user = await User.findOne({ email });
  if (!user) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // Compare provided password with stored hash
  // Reference: await bcrypt.compare(providedPassword, hashedPassword) - reference-backend.md
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // Update last login time
  // Reference: new Date() - reference-javascript.md
  user.lastLogin = new Date();
  await user.save();

  // Generate token and return user data
  const token = generateToken(user);

  return {
    token,
    user: { id: user._id, email: user.email, name: user.name },
  };
};

// Get a user's profile by their ID
// Reference: Model.findById(id) - reference-mongodb.md
export const getUserProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  // Return user data without sensitive fields (password)
  // Reference: Object creation with specific fields - reference-javascript.md
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
    lastLogin: user.lastLogin,
  };
};
