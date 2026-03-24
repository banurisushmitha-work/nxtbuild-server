// code.utils.js - Code Parsing Utilities
// Extracts HTML code and description from Gemini's AI response
// Reference: String methods (indexOf, slice, trim, split) - reference-javascript.md

// Parse the AI response to separate description text from HTML code
export const parseGenerationResponse = (responseText) => {
  let code = '';
  let description = '';

  // Look for HTML code block markers: ```html ... ```
  // Reference: indexOf(search) finds position, slice(start, end) extracts substring - reference-javascript.md
  const htmlMarker = '```html';
  const startIndex = responseText.indexOf(htmlMarker);

  if (startIndex !== -1) {
    // Found an HTML code block
    // Description is everything before the code block
    // Reference: slice(start, end) - reference-javascript.md
    description = responseText.slice(0, startIndex).trim();

    // Extract code between ```html and the closing ```
    const codeStart = startIndex + htmlMarker.length;
    const endIndex = responseText.indexOf('```', codeStart);

    if (endIndex !== -1) {
      code = responseText.slice(codeStart, endIndex).trim();
    }
  } else {
    // Try a generic code block: ``` ... ```
    const genericMarker = '```';
    const genericStart = responseText.indexOf(genericMarker);

    if (genericStart !== -1) {
      description = responseText.slice(0, genericStart).trim();
      const genericCodeStart = genericStart + genericMarker.length;
      const genericEnd = responseText.indexOf('```', genericCodeStart);

      if (genericEnd !== -1) {
        code = responseText.slice(genericCodeStart, genericEnd).trim();
      }
    } else {
      // No code block found - treat entire response as description
      // Reference: trim() removes whitespace - reference-javascript.md
      description = responseText.trim();
    }
  }

  return { description, code };
};
