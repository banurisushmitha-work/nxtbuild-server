// auth.routes.js - Authentication Routes
// Defines URLs for authentication endpoints
// Reference: Express Router for organizing routes - reference-backend.md

import { Router } from 'express';
import { registerUser, loginUser, getMe, logout } from '../controllers/auth.controller.js';
import authenticate from '../middleware/auth.middleware.js';

// Create a router to group authentication routes
// Reference: app.post(path, handler), app.get(path, handler) - reference-backend.md
const router = Router();

// Public routes (no auth needed)
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes (auth required)
// Reference: Middleware pattern - reference-backend.md
router.get('/me', authenticate, getMe);
router.post('/logout', authenticate, logout);

export default router;
