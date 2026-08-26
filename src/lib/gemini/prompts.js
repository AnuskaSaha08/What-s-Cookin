// Centralized prompt builder functions

export const buildRecipePrompt = (ingredients, filters, count = 3) => {
  const { cuisine, dietType, spiceLevel, maxTime, maxCalories } = filters || {};
  
  let prompt = `You are a world-class master chef AI. The user has provided the following available ingredients: ${ingredients.join(", ")}.\n\n`;
  prompt += `CRITICAL MANDATE FOR USER INGREDIENTS: Every single generated recipe MUST prominently feature and utilize the user's provided input ingredients (${ingredients.join(", ")}) as core components of the dish. Do NOT generate generic or unrelated recipes (e.g. do not suggest scrambled eggs if chicken, rice, or potato were specified).\n\n`;
  prompt += `Please adhere to the following culinary preferences:\n`;
  if (cuisine) prompt += `- Cuisine style: ${cuisine} (Ensure authentic cooking techniques, spice blends, and dish names corresponding to ${cuisine} cuisine)\n`;
  if (dietType && dietType.length > 0) prompt += `- Dietary requirements: ${dietType.join(", ")}\n`;
  if (spiceLevel) prompt += `- Spice level: ${spiceLevel}\n`;
  if (maxTime) prompt += `- Maximum cooking time: ${maxTime} minutes\n`;
  if (maxCalories) prompt += `- Target calories per serving: around ${maxCalories} kcal\n`;

  prompt += `\nProvide ${count} varied recipes using the specified JSON schema. Each recipe should be a distinct dish (e.g. Biryani/Pulao, Curry/Gravy, Stir-Fry/Roast).\n`;
  prompt += `CRITICAL INGREDIENT REQUIREMENT: Every item in the ingredients array MUST be a specific, real food item with an exact quantity/measurement (e.g. "2 cups basmati rice", "300g boneless chicken, cubed", "2 medium potatoes, diced", "3 cloves garlic, minced"). MUST include user's ingredients (${ingredients.join(", ")}) in the ingredients list.\n`;
  prompt += `CRITICAL DIRECTIONS REQUIREMENT: Every step in the steps array MUST be a clear, detailed, step-by-step cooking instruction (e.g. "Prep & Marinate: ...", "Sauté Aromatics: ...", "Simmer Curry: ..."). Explicitly state how to cook and combine the user's input ingredients. Include estimated nutritional information per serving.`;
  return prompt;
};

export const buildMealPlanPrompt = (goals, preferences) => {
  const { dietType, budget, cuisine } = preferences || {};
  let prompt = `You are an expert nutritionist and meal planner. Generate a 7-day meal plan for someone with the goal of: ${goals}.\n\n`;
  
  if (dietType && dietType.length > 0) prompt += `- Dietary requirements: ${dietType.join(", ")}\n`;
  if (budget) prompt += `- Budget constraint: ${budget}\n`;
  if (cuisine && cuisine.length > 0) prompt += `- Preferred cuisines: ${cuisine.join(", ")}\n`;
  
  prompt += `\nFor each day (Monday to Sunday), provide a Breakfast, Lunch, and Dinner. Ensure balanced nutrition according to the goal.`;
  // Note: We might need a different schema for meal plans. We'll return it as JSON for parsing.
  prompt += `\nReturn the plan as a valid JSON object where keys are days of the week ("Monday", etc.), and values are objects containing "Breakfast", "Lunch", and "Dinner" with recipe names and brief descriptions.`;
  return prompt;
};

export const buildRemixPrompt = (recipe, transformationType) => {
  let prompt = `You are an expert chef. Take the following recipe:\n\n${JSON.stringify(recipe)}\n\n`;
  prompt += `Please remix or transform this recipe to be: ${transformationType}.\n`;
  prompt += `Adjust the ingredients, quantities, and steps as necessary to achieve this transformation while keeping it delicious.\n`;
  prompt += `Ensure every ingredient is explicit with quantities and every step is a detailed cooking direction.\n`;
  prompt += `Return the remixed recipe using the provided JSON schema.`;
  return prompt;
};

export const buildLeftoverPrompt = (leftovers) => {
  let prompt = `You are a world-class Zero-Waste AI Chef. The user has provided the following exact leftover food items: ${leftovers.join(", ")}.\n\n`;
  prompt += `CRITICAL MANDATE: Generate EXACTLY 3 distinct, authentic, and creative recipe options that utilize ALL of the user's provided leftover ingredients (${leftovers.join(", ")}).\n`;
  prompt += `CRITICAL INGREDIENTS & DIRECTIONS SYNC: Every single recipe step MUST explicitly instruct how to cook, combine, and serve ALL provided leftover items (${leftovers.join(", ")}). DO NOT list an ingredient in the ingredients array and omit it from the step-by-step directions.\n`;
  prompt += `Vary the culinary technique for each option (e.g. Option 1: Skillet Bake, Option 2: Sizzling Tawa Stir-Fry, Option 3: Fusion Bowl/Stew).\n`;
  prompt += `CRITICAL CULINARY AUTHENTICITY: Ensure all recipes follow real, proper cooking methods. Flours (like Sattu) must be used as binders, stuffings, or batter, NOT dry toppings.\n`;
  prompt += `Return all 3 recipes as a JSON object matching the schema with key "recipes".`;
  return prompt;
};

export const buildRecommendationPrompt = (userHistory, preferences) => {
  let prompt = `You are a personalized culinary AI. Based on the user's cooking history and saved recipes:\n${JSON.stringify(userHistory)}\n\n`;
  prompt += `And their preferences:\n${JSON.stringify(preferences)}\n\n`;
  prompt += `Suggest a new, highly tailored recipe they would love to cook for their next meal. Return the recipe using the provided JSON schema.`;
  return prompt;
};
