// auth.controller.js - Authentication Controller
// Handles HTTP requests for user registration, login, and profile
// Flow: Route -> Controller -> Service -> Database
// Reference: Express route handlers - reference-backend.md

import * as authService from '../services/auth.service.js';

// POST /api/auth/register - Register with email and password
// Reference: req.body destructuring, res.status().json() - reference-backend.md
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    const result = await authService.register(name, email, password);
    return res.status(201).json({ success: true, data: result });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ success: false, message: error.message });
    next(error);
  }
};

// POST /api/auth/login - Login with email and password
// Reference: req.body, res.json()
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const result = await authService.emailLogin(email, password);
    return res.json({ success: true, data: result });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ success: false, message: error.message });
    next(error);
  }
};

// GET /api/auth/me - Get current logged-in user's profile
// Reference: req.user (set by auth middleware) - reference-backend.md
export const getMe = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user._id);
    return res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/logout - Logout (frontend deletes the token)
export const logout = (req, res) => {
  return res.json({ success: true, data: { message: 'Logged out successfully' } });
};
