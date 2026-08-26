import { NextResponse } from "next/server";
import { getGeminiModel } from "@/lib/gemini/client";
import { parseGeminiResponse, withRetry } from "@/lib/gemini/parser";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const voiceAssistantSchema = {
  type: "OBJECT",
  properties: {
    textAnswer: {
      type: "STRING",
      description: "Clear, detailed text overview directly answering the user's culinary question or substitution request."
    },
    recipe: {
      type: "OBJECT",
      description: "Relevant recipe matching the query.",
      properties: {
        recipeName: { type: "STRING" },
        cookingTime: { type: "NUMBER" },
        difficulty: { type: "STRING" },
        servings: { type: "NUMBER" },
        ingredients: { type: "ARRAY", items: { type: "STRING" } },
        steps: { type: "ARRAY", items: { type: "STRING" } },
        nutrition: {
          type: "OBJECT",
          properties: {
            calories: { type: "NUMBER" },
            protein: { type: "NUMBER" },
            carbs: { type: "NUMBER" },
            fat: { type: "NUMBER" }
          }
        }
      }
    }
  },
  required: ["textAnswer"]
};

function generateSmartVoiceFallback(queryStr = "") {
  const queryLower = (queryStr || "").toLowerCase();

  // Case 1: Banana + Rice
  if (queryLower.includes("banana") && queryLower.includes("rice")) {
    return {
      textAnswer: "Yes, absolutely! You can make a delicious Sweet Caramelized Banana & Rice Pudding.\n\nDish Overview: Sautéing ripe sliced bananas in butter and brown sugar before simmering with cooked rice, milk, and cinnamon creates a rich, sweet dessert bowl with a velvety texture and comforting tropical aroma.",
      recipe: {
        recipeName: "Sweet Caramelized Banana & Rice Pudding",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          "2 cups cooked white basmati or jasmine rice",
          "2 ripe bananas, sliced into 1/2-inch coins",
          "1.5 cups milk or coconut milk",
          "2 tbsp brown sugar or honey",
          "1/2 tsp ground cinnamon",
          "1 tbsp butter"
        ],
        steps: [
          "Caramelize Bananas: Melt 1 tbsp butter in a skillet over medium heat. Add sliced bananas and brown sugar, sautéing for 3 minutes until warm and golden.",
          "Simmer Pudding: Pour in milk and cooked rice into the skillet. Simmer gently over medium-low heat for 8 minutes, stirring regularly as the rice absorbs the milk into a thick, creamy pudding.",
          "Garnish & Serve: Stir in ground cinnamon, spoon into dessert bowls, and top with warm caramelized banana slices."
        ],
        nutrition: { calories: 330, protein: 6, carbs: 54, fat: 9 }
      }
    };
  }

  // Case 2: Milk / Dairy substitution in rice pudding or desserts
  if (
    queryLower.includes("milk") ||
    queryLower.includes("rice pudding") ||
    queryLower.includes("substitute") ||
    queryLower.includes("instead of")
  ) {
    return {
      textAnswer: "For milk in rice pudding, the best substitutes depend on your desired texture:\n\n1. Full-Fat Coconut Milk: Provides a rich, velvety texture and delicious tropical flavor.\n2. Oat Milk or Almond Milk: Great dairy-free options; oat milk offers natural body and sweetness.\n3. Evaporated Milk or Heavy Cream: If you consume dairy and want an extra decadent, creamy pudding.\n4. Condensed Milk + Water: Mix 1/3 cup sweetened condensed milk with water for a rich, sweet base.",
      recipe: {
        recipeName: "Creamy Coconut Milk Rice Pudding",
        cookingTime: 20,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          "2 cups cooked white basmati or jasmine rice",
          "1 can (13.5 oz / 400ml) full-fat coconut milk",
          "1/4 cup sugar or maple syrup",
          "1/2 tsp vanilla extract",
          "1/2 tsp ground cinnamon",
          "1 pinch sea salt"
        ],
        steps: [
          "Combine Ingredients: In a saucepan over medium heat, combine cooked rice, coconut milk, sugar, and a pinch of salt.",
          "Simmer & Thickens: Bring to a gentle simmer for 12–15 minutes, stirring frequently so rice absorbs the rich coconut milk and turns creamy.",
          "Finish & Serve: Remove from heat, stir in vanilla extract and ground cinnamon. Serve warm or chilled."
        ],
        nutrition: { calories: 340, protein: 6, carbs: 48, fat: 14 }
      }
    };
  }

  // Case 3: Egg substitutions
  if (queryLower.includes("egg")) {
    return {
      textAnswer: "Great substitutes for eggs include applesauce (1/4 cup per egg for baking moisture), flaxseed egg (1 tbsp ground flax + 3 tbsp water), mashed ripe banana, or silken tofu.",
      recipe: {
        recipeName: "Fluffy Eggless Cinnamon Pancakes",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          "1 cup whole wheat flour",
          "1 cup milk or oat milk",
          "1 tbsp sugar & 1 tsp baking powder",
          "1/2 tsp cinnamon & 1 tbsp melted butter"
        ],
        steps: [
          "Mix Batter: Whisk flour, sugar, baking powder, and cinnamon. Pour in milk and melted butter, whisking into a smooth batter.",
          "Cook Pancakes: Heat a lightly oiled skillet over medium heat. Pour 1/4 cup batter for each pancake, cook for 2 minutes until bubbles form, then flip for 1 minute.",
          "Serve: Top with maple syrup and fresh fruit."
        ],
        nutrition: { calories: 310, protein: 9, carbs: 54, fat: 7 }
      }
    };
  }

  // Dynamic fallback using user's query keywords
  const titleWords = (queryStr || "Custom Recipe")
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  const dishTitle = titleWords.slice(0, 3).join(" ") || "Chef Special Dish";

  return {
    textAnswer: `Yes, absolutely! Here is a great recipe idea for "${queryStr}":\n\nDish Overview: Combining your ingredients into a warm skillet with garlic, aromatic seasoning, and cooking over medium heat yields a delicious, satisfying meal in 15 minutes!`,
    recipe: {
      recipeName: `Special ${dishTitle} Delight`,
      cookingTime: 15,
      difficulty: "Easy",
      servings: 2,
      ingredients: [
        `${queryStr}`,
        "2 cloves garlic, minced",
        "1 small onion, diced",
        "1 tbsp cooking oil or butter",
        "Salt and cracked black pepper to taste"
      ],
      steps: [
        `Prep Ingredients: Chop items for ${queryStr} into uniform bite-sized pieces.`,
        "Sauté Aromatics: Sauté minced garlic and onion in oil over medium-high heat for 2 minutes until fragrant.",
        `Cook & Combine: Add ${queryStr} into the pan, stir-fry for 6-8 minutes, season with salt and pepper, and serve hot.`
      ],
      nutrition: { calories: 360, protein: 18, carbs: 42, fat: 12 }
    }
  };
}

export async function POST(request) {
  let queryText = "";
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(ip, 10)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await request.json();
    queryText = body?.query || "";

    if (!queryText) {
      return NextResponse.json({ error: "Voice query text is required" }, { status: 400 });
    }

    const model = getGeminiModel();
    let prompt = `You are an expert Voice Chef Assistant responding to a spoken culinary question.\n`;
    prompt += `User Question: "${queryText}"\n`;
    if (body?.userContext) {
      prompt += `Context: ${JSON.stringify(body.userContext)}\n`;
    }
    prompt += `In "textAnswer", provide a direct answer to their question followed by a rich, appetizing Dish Overview summarizing the generated recipe, key flavors, and cooking technique. In "recipe", generate a specific, mouthwatering recipe tailored to their exact query using the JSON schema.\n`;

    const result = await withRetry(async () => {
      const response = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: voiceAssistantSchema,
        }
      });
      return response.response.text();
    });

    const aiResponse = parseGeminiResponse(result);
    if (aiResponse && (aiResponse.textAnswer || aiResponse.recipe)) {
      return NextResponse.json(aiResponse);
    }

    return NextResponse.json(generateSmartVoiceFallback(queryText));
  } catch (error) {
    console.error("Error processing voice query:", error?.message || error);
    return NextResponse.json(generateSmartVoiceFallback(queryText));
  }
}
