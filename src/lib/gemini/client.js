import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini client
// Note: This must only be used on the server side to protect the API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Export the default model to be used across the app
export const getGeminiModel = () => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is missing from environment variables.");
  }
  // Using gemini-3.6-flash as the default model for both text and vision tasks
  return genAI.getGenerativeModel({ model: "gemini-3.6-flash" });
};
