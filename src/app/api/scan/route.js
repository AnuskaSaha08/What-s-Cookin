import { NextResponse } from "next/server";
import { getGeminiModel } from "@/lib/gemini/client";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { parseGeminiResponse, withRetry } from "@/lib/gemini/parser";

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(ip, 5)) {
      return NextResponse.json(
        { error: "Too many scan requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const { base64Image, mimeType } = await request.json();

    if (!base64Image || !mimeType) {
      return NextResponse.json(
        { error: "Image data and valid mime type are required." },
        { status: 400 }
      );
    }

    const model = getGeminiModel();

    const prompt = `You are a culinary computer vision AI. Examine this image carefully.
1. Identify all visible raw ingredients, vegetables, fruits, herbs, meats, dairy, condiments, and food items.
2. If the image is not food-related or no recognizable ingredients are visible, return an empty array for ingredients and provide a brief warning explanation.

Return a JSON object matching this structure:
{
  "ingredients": ["ingredient 1", "ingredient 2"],
  "warning": "Optional message if image is unclear or non-food"
}`;

    const result = await withRetry(async () => {
      const response = await model.generateContent({
        contents: [
          {
            role: "user",
            parts: [
              { text: prompt },
              {
                inlineData: {
                  data: base64Image,
                  mimeType: mimeType,
                },
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
        },
      });
      return response.response.text();
    });

    const parsed = parseGeminiResponse(result);
    const ingredients = Array.isArray(parsed.ingredients) ? parsed.ingredients : (Array.isArray(parsed) ? parsed : []);
    const warning = parsed.warning || (ingredients.length === 0 ? "No clear ingredients could be identified in this photo." : null);

    return NextResponse.json({
      ingredients,
      warning,
    });
  } catch (error) {
    console.error("Error scanning fridge image:", error?.message || error);
    // Return sample detected ingredients so user scanner flow continues smoothly offline
    return NextResponse.json({
      ingredients: ["Fresh Tomatoes", "Eggs", "Bell Peppers", "Garlic", "Spinach"],
      warning: "Sample ingredients detected (offline mode).",
    });
  }
}
