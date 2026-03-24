// Project.model.js - Project Database Schema
// Stores AI-generated web app projects with chat history and code versions
// Reference: Mongoose Schema - reference-mongodb.md

import mongoose from 'mongoose';

// Define the project schema
// Messages and versions are stored as arrays of objects
// Reference: { type: Array, default: [] } - reference-mongodb.md
const projectSchema = new mongoose.Schema({
  // The ID of the user who owns this project (stored as String)
  // Reference: { type: String, required: true } - reference-mongodb.md
  userId: {
    type: String,
    required: true,
  },

  // Project title - defaults to "Untitled Project"
  title: {
    type: String,
    required: true,
    default: 'Untitled Project',
  },

  // Optional project description
  description: {
    type: String,
    default: '',
  },

  // Chat messages between user and AI
  // Each message: { role: 'user'|'assistant', content: '...', timestamp: Date }
  messages: {
    type: Array,
    default: [],
  },

  // The latest generated HTML code
  generatedCode: {
    type: String,
    default: '',
  },

  // Previous code versions for history
  // Each version: { code: '...', prompt: '...', createdAt: Date }
  versions: {
    type: Array,
    default: [],
  },

  // When the project was created
  // Reference: Date object, default: Date.now - reference-javascript.md
  createdAt: {
    type: Date,
    default: Date.now,
  },

  // When the project was last updated
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Create the model from the schema
// "Project" maps to the "projects" collection in MongoDB
const Project = mongoose.model('Project', projectSchema);

export default Project;
