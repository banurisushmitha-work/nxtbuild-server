// project.service.js - Project Business Logic
// Handles CRUD operations for user projects
// Reference: Mongoose CRUD - reference-mongodb.md

import Project from '../models/Project.model.js';

// Get all projects for a user (sorted by most recently updated)
// Reference: Model.find({ field: value }) - reference-mongodb.md
export const getUserProjects = async (userId) => {
  const projects = await Project.find({ userId }).sort({ updatedAt: -1 });
  return projects;
};

// Get a single project by ID and verify the user owns it
// Reference: Model.findOne({ field: value }) - reference-mongodb.md
export const getProjectById = async (projectId, userId) => {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }
  return project;
};

// Create a new empty project for a user
// Reference: Model.create({ data }) - reference-mongodb.md
export const createProject = async (userId, title) => {
  const project = await Project.create({
    userId,
    title: title || 'Untitled Project',
    messages: [],
    generatedCode: '',
    versions: [],
  });
  return project;
};

// Update project title or description
// Reference: Model.findOne(), instance.save() - reference-mongodb.md
export const updateProject = async (projectId, userId, updates) => {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }

  if (updates.title !== undefined) project.title = updates.title;
  if (updates.description !== undefined) project.description = updates.description;

  // Manually update the updatedAt timestamp
  // Reference: new Date() - reference-javascript.md
  project.updatedAt = new Date();
  await project.save();
  return project;
};

// Delete a project
// Reference: Model.findOneAndDelete({ field: value }) - reference-mongodb.md
export const deleteProject = async (projectId, userId) => {
  const project = await Project.findOneAndDelete({ _id: projectId, userId });
  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }
  return { message: 'Project deleted successfully.' };
};
