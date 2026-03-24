// jwt.utils.js - JWT Token Utilities
// JSON Web Tokens (JWT) are how we keep users logged in.
// Reference: jwt.sign(payload, secret, options), jwt.verify(token, secret) - reference-backend.md
//
// How it works:
// 1. User logs in with email/password -> we create a JWT
// 2. Frontend stores the JWT in cookies (js-cookie)
// 3. Frontend sends JWT with every API request
// 4. Backend verifies the JWT on each request

import jwt from 'jsonwebtoken';

// Create a new JWT token for a user
// Reference: jwt.sign(payload, secret, { expiresIn }) - reference-backend.md
export const generateToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
  };

  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// Verify a JWT token and extract the payload
// Reference: jwt.verify(token, secret) - reference-backend.md
export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
