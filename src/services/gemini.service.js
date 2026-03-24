// ============================================
// gemini.service.js - Gemini AI Service
// ============================================
// A wrapper around the Gemini API.
// Other services (translation, detection, etc.)
// use this to send prompts to Gemini.
// ============================================

import { generateContent } from '../config/gemini.config.js';

/**
 * Send a prompt to Gemini and get the text response.
 */
export const askGemini = async (prompt) => {
  try {
    const response = await generateContent(prompt);

    if (!response) {
      throw new Error('Gemini returned an empty response');
    }

    return response;
  } catch (error) {
    throw new Error('The AI service is currently unavailable. Please try again later.');
  }
};
