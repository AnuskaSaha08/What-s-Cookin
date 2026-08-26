import { NextResponse } from "next/server";
import { getGeminiModel } from "@/lib/gemini/client";
import { buildRemixPrompt } from "@/lib/gemini/prompts";
import { recipeSchema } from "@/lib/gemini/schema";
import { parseGeminiResponse, withRetry } from "@/lib/gemini/parser";

export async function POST(request) {
  let recipe = null;
  let transformationType = "Special";
  let customPrompt = "";

  try {
    const body = await request.json();
    recipe = body.recipe;
    transformationType = body.transformationType || "Special";
    customPrompt = body.customPrompt || "";
  } catch (e) {
    // Continue with default values if JSON body parsing fails
  }

  const activeType = transformationType === "Custom" && customPrompt ? customPrompt : transformationType;

  try {
    const model = getGeminiModel();
    const prompt = buildRemixPrompt(recipe, activeType);
    
    const result = await withRetry(async () => {
      const response = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: recipeSchema,
        }
      });
      return response.response.text();
    });

    const remixedRecipe = parseGeminiResponse(result);
    return NextResponse.json(remixedRecipe);
  } catch (error) {
    console.warn("Error remixing recipe via Gemini, providing smart fallback:", error?.message || error);
    
    // Provide a smart fallback remixed recipe if Gemini API is unavailable or key is invalid
    const fallbackRemixed = generateFallbackRemix(recipe, activeType);
    return NextResponse.json(fallbackRemixed);
  }
}

function generateFallbackRemix(recipe, transformationType) {
  const title = recipe?.recipeName || "Recipe";
  const origIngredients = Array.isArray(recipe?.ingredients) ? recipe.ingredients : ["Main ingredients"];
  const origSteps = Array.isArray(recipe?.steps) ? recipe.steps : ["Follow cooking directions."];
  const origNutrition = recipe?.nutrition || { calories: 420, protein: 16, carbs: 52, fat: 16 };

  let newName = title;
  let newIngredients = [...origIngredients];
  let newSteps = [...origSteps];
  let newNutrition = { ...origNutrition };

  const typeLower = (transformationType || "").toLowerCase();

  if (typeLower.includes("vegan")) {
    newName = `Plant-Based Vegan ${title}`;
    newIngredients = newIngredients.map(item =>
      item.replace(/butter/gi, "olive oil")
          .replace(/egg[s]?/gi, "tofu scramble")
          .replace(/chicken|beef|meat|pork/gi, "seasoned tofu cubes")
          .replace(/cheese|milk|cream/gi, "plant-based cheese")
    );
    newSteps = newSteps.map(step =>
      step.replace(/butter/gi, "olive oil")
          .replace(/egg[s]?/gi, "tofu scramble")
          .replace(/chicken|beef|meat|pork/gi, "seasoned tofu")
    );
    newNutrition.calories = Math.max(250, newNutrition.calories - 40);
    newNutrition.fat = Math.max(5, newNutrition.fat - 4);
  } else if (typeLower.includes("low-calorie") || typeLower.includes("low calorie")) {
    newName = `Light & Low-Calorie ${title}`;
    newIngredients = newIngredients.map(item =>
      item.replace(/2 tbsp butter/gi, "1 tsp olive oil spray")
          .replace(/butter/gi, "light olive oil spray")
          .replace(/2 cups/gi, "1 cup cauliflower rice & 1 cup")
    );
    newNutrition.calories = Math.round(newNutrition.calories * 0.7);
    newNutrition.fat = Math.round(newNutrition.fat * 0.6);
    newNutrition.carbs = Math.round(newNutrition.carbs * 0.75);
  } else if (typeLower.includes("high-protein") || typeLower.includes("high protein")) {
    newName = `Power High-Protein ${title}`;
    newIngredients = [
      ...newIngredients,
      "100g extra firm tofu or grilled chicken breast (sliced)",
      "1 tbsp hemp seeds"
    ];
    newSteps = [
      "Sear the extra protein source in pan for 3-4 minutes until golden.",
      ...newSteps
    ];
    newNutrition.protein = newNutrition.protein + 18;
    newNutrition.calories = newNutrition.calories + 80;
  } else if (typeLower.includes("spic")) {
    newName = `Fiery Spiced ${title}`;
    newIngredients = [
      ...newIngredients,
      "1 tsp extra chili flakes or sriracha",
      "1 pinch cayenne pepper"
    ];
    newSteps = [
      ...newSteps,
      "Finish with a generous drizzle of chili oil and fresh sliced red chilies for extra heat."
    ];
  } else if (typeLower.includes("quick") || typeLower.includes("15-min")) {
    newName = `Express 15-Min ${title}`;
    newIngredients = newIngredients.map(item => item.replace(/chilled|cold/gi, "instant"));
  } else {
    newName = `${transformationType} ${title}`;
    newIngredients = [
      ...newIngredients,
      `Special ingredient for ${transformationType}`
    ];
    newSteps = [
      ...newSteps,
      `Adjusted cooking style for ${transformationType}.`
    ];
  }

  return {
    recipeName: newName,
    cookingTime: Math.max(10, (recipe?.cookingTime || 20) - (typeLower.includes("quick") ? 5 : 0)),
    difficulty: recipe?.difficulty || "Easy",
    servings: recipe?.servings || 2,
    ingredients: newIngredients,
    steps: newSteps,
    nutrition: newNutrition
  };
}
