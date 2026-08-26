import { NextResponse } from "next/server";
import { getGeminiModel } from "@/lib/gemini/client";
import { buildMealPlanPrompt } from "@/lib/gemini/prompts";
import { parseGeminiResponse, withRetry } from "@/lib/gemini/parser";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(ip, 5)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const { goals, preferences } = await request.json();
    
    if (!goals) {
      return NextResponse.json({ error: "Goals are required" }, { status: 400 });
    }

    const model = getGeminiModel();
    const prompt = buildMealPlanPrompt(goals, preferences);
    
    const result = await withRetry(async () => {
      const response = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        }
      });
      return response.response.text();
    });

    const mealPlan = parseGeminiResponse(result);
    return NextResponse.json(mealPlan);
  } catch (error) {
    console.error("Error generating meal plan:", error?.message || error);
    const fallbackMealPlan = {
      Monday: { Breakfast: "Avocado & Egg Toast", Lunch: "Quinoa & Black Bean Salad", Dinner: "Grilled Lemon Herb Chicken with Vegetables" },
      Tuesday: { Breakfast: "Berry Oatmeal Bowl", Lunch: "Turkey Wrap & Veggies", Dinner: "Garlic Butter Baked Salmon with Broccoli" },
      Wednesday: { Breakfast: "Greek Yogurt Parfait", Lunch: "Mediterranean Chickpea Salad", Dinner: "Vegetable Stir-Fry with Tofu" },
      Thursday: { Breakfast: "Spinach & Mushroom Omelette", Lunch: "Lentil Soup & Side Salad", Dinner: "Baked Cod with Asparagus" },
      Friday: { Breakfast: "Smoothie Bowl (Banana & Spinach)", Lunch: "Caprese Sandwich on Whole Wheat", Dinner: "Homemade Veggie Pizza" },
      Saturday: { Breakfast: "Fluffy Whole Wheat Pancakes", Lunch: "Chicken Salad Lettuce Wraps", Dinner: "Lean Beef & Vegetable Skewers" },
      Sunday: { Breakfast: "Vegetable Frittata", Lunch: "Quinoa Power Bowl", Dinner: "Roasted Vegetable Curry with Brown Rice" }
    };
    return NextResponse.json(fallbackMealPlan);
  }
}
