/**
 * Safely parses and validates the Gemini response JSON.
 */
export const parseGeminiResponse = (text) => {
  try {
    // Sometimes the model might wrap JSON in markdown block even with structured output
    let cleanText = text.trim();
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.replace(/^```json\n/, "").replace(/\n```$/, "");
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/^```\n/, "").replace(/\n```$/, "");
    }

    const parsed = JSON.parse(cleanText);
    return parsed;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    console.error("Raw response:", text);
    throw new Error("Invalid response format from AI");
  }
};

/**
 * Utility to retry an asynchronous function
 */
export const withRetry = async (fn, maxRetries = 2) => {
  let attempt = 0;
  while (attempt <= maxRetries) {
    try {
      return await fn();
    } catch (error) {
      attempt++;
      console.warn(`Attempt ${attempt} failed: ${error.message}`);
      if (attempt > maxRetries) {
        throw new Error(`Failed after ${maxRetries} retries: ${error.message}`);
      }
      // Wait before retrying (exponential backoff could be added here)
      await new Promise((res) => setTimeout(res, 1000 * attempt));
    }
  }
};
