// generation.service.js - AI Code Generation Logic
// Handles the workflow of generating code using Gemini AI
// Reference: async/await, try-catch - reference-javascript.md

import { askGemini } from './gemini.service.js';
import { getProjectById } from './project.service.js';
import { buildGenerationPrompt } from '../constants/prompts.js';
import { parseGenerationResponse } from '../utils/code.utils.js';

// Generate code for a project using AI
// Reference: async/await, spread operator, array.push() - reference-javascript.md
export const generateCode = async (projectId, userId, userPrompt) => {
  // Step 1: Get the project (also verifies ownership)
  const project = await getProjectById(projectId, userId);

  // Step 2: Build the prompt with conversation context
  // Reference: Function call with arguments - reference-javascript.md
  const fullPrompt = buildGenerationPrompt(
    project.messages,
    project.generatedCode,
    userPrompt
  );

  // Step 3: Call Gemini AI to generate code
  const aiResponse = await askGemini(fullPrompt);

  // Step 4: Parse the response to extract code and description
  // Reference: Destructuring - reference-javascript.md
  const { description, code } = parseGenerationResponse(aiResponse);

  // Step 5: Save the user message to chat history
  project.messages.push({
    role: 'user',
    content: userPrompt,
    timestamp: new Date(),
  });

  // Step 6: Save the assistant message (description only)
  project.messages.push({
    role: 'assistant',
    content: description || 'Here is your generated code.',
    timestamp: new Date(),
  });

  // Step 7: Save current code as a version (if code existed before)
  if (project.generatedCode && code) {
    project.versions.push({
      code: project.generatedCode,
      prompt: userPrompt,
      createdAt: new Date(),
    });
  }

  // Step 8: Update the current generated code
  if (code) {
    project.generatedCode = code;
  }

  // Step 9: Auto-set title from first prompt if still "Untitled Project"
  // Reference: substring(start, end), ternary operator - reference-javascript.md
  if (project.title === 'Untitled Project' && project.messages.length <= 2) {
    project.title = userPrompt.length > 50
      ? userPrompt.substring(0, 50) + '...'
      : userPrompt;
  }

  // Step 10: Update the updatedAt timestamp and save
  // Reference: new Date() - reference-javascript.md
  project.updatedAt = new Date();
  await project.save();

  return {
    message: {
      role: 'assistant',
      content: description || 'Here is your generated code.',
      timestamp: new Date(),
    },
    generatedCode: project.generatedCode,
    versionIndex: project.versions.length,
  };
};
