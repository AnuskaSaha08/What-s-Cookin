import { NextResponse } from "next/server";
import { getGeminiModel } from "@/lib/gemini/client";
import { buildLeftoverPrompt } from "@/lib/gemini/prompts";
import { recipesArraySchema } from "@/lib/gemini/schema";
import { parseGeminiResponse, withRetry } from "@/lib/gemini/parser";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request) {
  let leftovers = [];
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(ip, 10)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await request.json();
    leftovers = Array.isArray(body?.leftovers) ? body.leftovers : [];
    
    if (leftovers.length === 0) {
      return NextResponse.json({ error: "Leftovers array is required" }, { status: 400 });
    }

    const model = getGeminiModel();
    const prompt = buildLeftoverPrompt(leftovers);
    
    const result = await withRetry(async () => {
      const response = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: recipesArraySchema,
        }
      });
      return response.response.text();
    });

    const parsed = parseGeminiResponse(result);
    const recipes = parsed.recipes || (Array.isArray(parsed) ? parsed : [parsed]);

    if (recipes && recipes.length > 0) {
      return NextResponse.json({ recipes });
    }
  } catch (error) {
    console.warn("Gemini leftover API warning, using dynamic smart leftover transformer:", error?.message || error);
  }

  const fallbackRecipes = generateSmartLeftoverRecipes(leftovers);
  return NextResponse.json({ recipes: fallbackRecipes });
}

function generateSmartLeftoverRecipes(leftovers = []) {
  const items = (Array.isArray(leftovers) && leftovers.length > 0)
    ? leftovers.map((i) => String(i).trim())
    : ["Cooked Rice", "Roast Chicken"];

  const lowerItems = items.map((i) => i.toLowerCase());

  const hasRice = lowerItems.some((i) => i.includes("rice"));
  const hasSattu = lowerItems.some((i) => i.includes("sattu") || i.includes("gram flour"));
  const hasCurryOrDal = lowerItems.some((i) => i.includes("curry") || i.includes("dal") || i.includes("gravy") || i.includes("sabzi"));
  const hasBread = lowerItems.some((i) => i.includes("bread") || i.includes("roti") || i.includes("paratha") || i.includes("naan"));
  const hasPotato = lowerItems.some((i) => i.includes("potato") || i.includes("aloo"));
  const hasChicken = lowerItems.some((i) => i.includes("chicken") || i.includes("meat") || i.includes("turkey") || i.includes("beef"));
  const hasPasta = lowerItems.some((i) => i.includes("pasta") || i.includes("noodle") || i.includes("spaghetti"));

  // Multi-Leftover Matcher 1: Bread + Pasta
  if (hasBread && hasPasta) {
    const mainBread = items.find((i) => i.toLowerCase().includes("bread") || i.toLowerCase().includes("roti")) || "Stale Bread";
    const mainPasta = items.find((i) => i.toLowerCase().includes("pasta") || i.toLowerCase().includes("noodle")) || "Cooked Pasta";

    return [
      {
        recipeName: `Baked ${mainPasta} & Garlic ${mainBread} Skillet`,
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 cup marinara or tomato masala sauce",
          "1/2 cup shredded mozzarella or parmesan cheese",
          "2 tbsp olive oil or butter",
          "3 cloves garlic, minced",
          "1 tsp Italian herbs & cracked black pepper"
        ],
        steps: [
          `Crisp Garlic ${mainBread}: Cut ${mainBread} into 1/2-inch cubes. Heat 1 tbsp oil in a skillet, sauté minced garlic for 30 seconds, then toss in ${mainBread} cubes for 3 minutes until crunchy. Set aside.`,
          `Warm & Sauce ${mainPasta}: In the same skillet, pour marinara sauce and add ${mainPasta}. Simmer for 3 minutes over medium heat until pasta is piping hot and coated in sauce.`,
          `Top with Crispy ${mainBread} & Cheese: Scatter garlic crispy ${mainBread} cubes over the ${mainPasta}, top generously with shredded cheese, and cover skillet for 2 minutes until cheese melts into a gooey crust.`,
          "Serve Hot: Serve immediately directly from the skillet."
        ],
        nutrition: { calories: 430, protein: 18, carbs: 56, fat: 15 }
      },
      {
        recipeName: `Cheesy ${mainPasta} & ${mainBread} Casserole Bake`,
        cookingTime: 20,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1/2 cup milk or cream",
          "1/2 cup cheddar cheese, shredded",
          "1 tbsp butter",
          "1/2 tsp garlic powder & black pepper"
        ],
        steps: [
          `Combine ${mainPasta} & ${mainBread}: In a mixing bowl, toss ${mainPasta} together with cubed ${mainBread}, milk, butter, garlic powder, and half the cheese.`,
          `Transfer to Skillet: Spread the combined ${mainPasta} and ${mainBread} mixture into a baking dish or skillet.`,
          "Bake & Melt: Top with remaining cheese and bake or broil for 8 minutes until top is golden and bubbling.",
          "Serve Warm: Serve hot as a creamy comfort casserole."
        ],
        nutrition: { calories: 460, protein: 20, carbs: 54, fat: 18 }
      },
      {
        recipeName: `Tuscan ${mainBread} & ${mainPasta} Stew`,
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "2 cups vegetable broth",
          "1 tomato & 1 onion, chopped",
          "1 tbsp olive oil",
          "Fresh basil or cilantro"
        ],
        steps: [
          "Sauté Veggies: Heat olive oil in saucepan, sauté onion and tomato for 3 minutes.",
          `Simmer Stew: Add vegetable broth, ${mainPasta}, and cubed ${mainBread}. Simmer for 5 minutes until bread softens and thickens the broth.`,
          `Season & Serve: Garnish with fresh herbs and serve hot featuring both ${mainPasta} and ${mainBread}.`
        ],
        nutrition: { calories: 360, protein: 14, carbs: 50, fat: 10 }
      }
    ];
  }

  // Multi-Leftover Matcher 2: Chicken + Pasta
  if (hasChicken && hasPasta) {
    const mainChicken = items.find((i) => i.toLowerCase().includes("chicken") || i.toLowerCase().includes("meat")) || "Roast Chicken";
    const mainPasta = items.find((i) => i.toLowerCase().includes("pasta") || i.toLowerCase().includes("noodle")) || "Cooked Pasta";

    return [
      {
        recipeName: `Creamy Garlic ${mainChicken} & ${mainPasta} Skillet`,
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1/2 cup heavy cream or milk",
          "3 cloves garlic, minced",
          "1/4 cup parmesan cheese",
          "1 tbsp butter",
          "Fresh parsley & black pepper"
        ],
        steps: [
          `Sauté Garlic & ${mainChicken}: Heat butter in skillet, sauté garlic and shredded ${mainChicken} for 3 minutes until sizzling.`,
          `Fold ${mainPasta} & Cream: Add ${mainPasta}, heavy cream, parmesan, salt, and pepper into the skillet.`,
          `Simmer & Glaze: Simmer over medium-low heat for 3-4 minutes, tossing continuously until cream coats both ${mainPasta} and ${mainChicken} into a silky sauce.`,
          "Serve Hot: Top with fresh parsley and serve hot."
        ],
        nutrition: { calories: 480, protein: 32, carbs: 46, fat: 18 }
      },
      {
        recipeName: `Sizzling ${mainChicken} & ${mainPasta} Tawa Stir-Fry`,
        cookingTime: 12,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 tbsp soy sauce",
          "1 tbsp chili sauce or sriracha",
          "1 tbsp oil",
          "1/2 bell pepper, sliced",
          "Spring onions"
        ],
        steps: [
          "Sear Veggies: Heat oil in a wok or skillet over high heat, sauté sliced bell peppers for 1 minute.",
          `Add ${mainChicken} & ${mainPasta}: Toss in shredded ${mainChicken} and ${mainPasta}. Drizzle soy sauce and chili sauce over top.`,
          `High Heat Toss: Stir-fry vigorously on high heat for 3 minutes until ${mainPasta} and ${mainChicken} are hot and lightly seared.`,
          "Serve Hot: Garnish with spring onions and serve immediately."
        ],
        nutrition: { calories: 420, protein: 30, carbs: 44, fat: 14 }
      },
      {
        recipeName: `Cheesy ${mainChicken} & ${mainPasta} Skillet Bake`,
        cookingTime: 18,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1/2 cup tomato sauce",
          "1/2 cup mozzarella cheese",
          "1/2 tsp Italian seasoning"
        ],
        steps: [
          `Combine ${mainChicken} & ${mainPasta}: Mix ${mainPasta}, shredded ${mainChicken}, tomato sauce, and herbs in an oven-safe skillet.`,
          "Melt Cheese: Top generously with mozzarella cheese.",
          `Bake: Bake or cover and cook over medium-low heat for 5 minutes until cheese is completely melted over ${mainPasta} and ${mainChicken}.`,
          "Serve Hot: Serve warm straight from the skillet."
        ],
        nutrition: { calories: 450, protein: 34, carbs: 42, fat: 16 }
      }
    ];
  }

  // Multi-Leftover Matcher 3: Rice + Pasta
  if (hasRice && hasPasta) {
    const mainRice = items.find((i) => i.toLowerCase().includes("rice")) || "Cooked Rice";
    const mainPasta = items.find((i) => i.toLowerCase().includes("pasta") || i.toLowerCase().includes("noodle")) || "Cooked Pasta";

    return [
      {
        recipeName: `Koshari Style ${mainRice} & ${mainPasta} Fusion`,
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 cup tomato masala or marinara sauce",
          "1 small onion, sliced and fried crisp",
          "1/2 tsp cumin & garlic powder",
          "1 tbsp oil",
          "Salt & black pepper"
        ],
        steps: [
          `Sauté ${mainRice} & ${mainPasta}: Heat oil in skillet. Add ${mainRice} and ${mainPasta} together, sautéing with cumin and garlic powder for 3 minutes until hot.`,
          `Top with Tomato Sauce: Pour rich spiced tomato sauce over the ${mainRice} and ${mainPasta} mixture, tossing to combine.`,
          `Garnish & Serve: Top with crispy fried onions and serve hot featuring both ${mainRice} and ${mainPasta}.`
        ],
        nutrition: { calories: 410, protein: 14, carbs: 64, fat: 10 }
      },
      {
        recipeName: `Sizzling ${mainRice} & ${mainPasta} Tawa Stir-Fry`,
        cookingTime: 12,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 tbsp soy sauce",
          "1 tbsp ghee or oil",
          "2 cloves garlic, minced",
          "Spring onions"
        ],
        steps: [
          "Sauté Aromatics: Heat oil in a wide skillet, sauté minced garlic for 30 seconds.",
          `Toss ${mainRice} & ${mainPasta}: Add ${mainRice} and ${mainPasta} into the pan. Drizzle soy sauce and stir-fry on high heat for 3 minutes.`,
          "Serve Hot: Garnish with spring onions and serve immediately."
        ],
        nutrition: { calories: 390, protein: 12, carbs: 60, fat: 11 }
      },
      {
        recipeName: `Cheesy ${mainRice} & ${mainPasta} Skillet Bake`,
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1/2 cup shredded cheese",
          "1 tbsp butter",
          "Black pepper & herbs"
        ],
        steps: [
          `Melt Butter & Toss: Melt butter in skillet, toss ${mainRice} and ${mainPasta} with black pepper for 2 minutes.`,
          `Melt Cheese: Top with shredded cheese, cover skillet with lid for 3 minutes until cheese is melted over ${mainRice} and ${mainPasta}.`,
          "Serve Warm: Serve hot."
        ],
        nutrition: { calories: 420, protein: 16, carbs: 58, fat: 14 }
      }
    ];
  }

  // Combination 1: Sattu + Rice (or Sattu + Veggies)
  if (hasSattu) {
    return [
      {
        recipeName: "Crispy Sattu & Rice Tikki Cutlets",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 small onion, finely diced",
          "1 green chili, finely minced",
          "1/2 tsp roasted cumin powder & 1/2 tsp chaat masala",
          "2 tbsp chopped fresh cilantro",
          "2 tbsp cooking oil for shallow frying",
          "Salt & freshly cracked black pepper"
        ],
        steps: [
          "Mash Rice Base: Place cooked rice in a mixing bowl and mash coarsely using your hands or a potato masher.",
          "Form Cutlet Dough: Add sattu (roasted gram flour), diced onion, minced green chili, cumin powder, chaat masala, cilantro, and salt. Knead thoroughly until sattu binds the mashed rice into a soft, non-sticky dough.",
          "Shape Patties: Divide mixture into 6 equal portions and shape into 1/2-inch thick round tikki patties.",
          "Shallow Fry: Heat 2 tbsp oil in a non-stick skillet over medium heat. Shallow fry tikkis for 3–4 minutes per side until deeply golden brown and crispy.",
          "Serve Hot: Serve piping hot with mint chutney, tomato ketchup, or a warm cup of chai."
        ],
        nutrition: { calories: 410, protein: 24, carbs: 48, fat: 12 }
      },
      {
        recipeName: "Cooling Sattu & Curd Rice (Sattu Mattha Chawal)",
        cookingTime: 10,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 cup plain whisked yogurt / curd",
          "1/2 cup cold water",
          "1/2 tsp roasted cumin powder",
          "1 green chili, minced",
          "Fresh cilantro & lemon juice",
          "Salt & black pepper"
        ],
        steps: [
          "Whisk Sattu Buttermilk: Whisk plain yogurt, sattu, cold water, roasted cumin powder, minced green chili, and salt in a bowl until smooth and creamy.",
          "Combine Rice: Gently fold cold cooked rice into the sattu buttermilk mixture.",
          "Temper (Optional): Heat 1 tsp oil, crackle mustard seeds and curry leaves, and pour over the rice bowl.",
          "Serve Chilled: Garnish with fresh cilantro and lemon juice for a refreshing cooling summer meal."
        ],
        nutrition: { calories: 350, protein: 18, carbs: 52, fat: 8 }
      },
      {
        recipeName: "Authentic Spiced Sattu Paratha Roll",
        cookingTime: 20,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 small onion, finely diced",
          "1 green chili & 1 tsp ginger, minced",
          "1/2 tsp ajwain (carom seeds) & pickle masala",
          "1 tbsp ghee or oil",
          "Salt & black pepper"
        ],
        steps: [
          "Prep Sattu Stuffing: Mix sattu with diced onions, green chili, ginger, cumin, ajwain, pickle masala, lemon juice, and salt.",
          "Prepare Dough/Batter: Stuff sattu mixture into flatbread dough to roll Sattu Parathas OR whisk with water into a smooth batter for Sattu Cheelas.",
          "Cook on Tawa: Cook on a hot tawa with ghee for 2-3 minutes per side until golden spots appear.",
          "Serve Hot: Serve warm with plain yogurt, butter, or spicy tomato chutney."
        ],
        nutrition: { calories: 380, protein: 22, carbs: 42, fat: 12 }
      }
    ];
  }

  // Combination 2: Rice + Dal / Curry
  if (hasRice && hasCurryOrDal) {
    return [
      {
        recipeName: "Savory Leftover Dal & Rice Tadka Khichdi",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 tbsp ghee or butter",
          "1/2 tsp cumin seeds & mustard seeds",
          "2 cloves garlic, finely minced",
          "1 pinch asafoetida (hing)",
          "Fresh cilantro for garnish"
        ],
        steps: [
          "Prepare Tempering (Tadka): Heat 1 tbsp ghee in a deep saucepan over medium heat. Add cumin seeds, mustard seeds, and minced garlic, sautéing for 45 seconds until fragrant.",
          "Combine Curry & Water: Pour leftover curry/dal into the pan along with 1/4 cup water. Bring to a gentle boil for 2 minutes.",
          "Simmer with Rice: Add cooked rice, stir thoroughly, cover with a lid, and simmer on low heat for 5 minutes until creamy and infused with spice.",
          "Plate & Serve: Ladle hot Tadka Khichdi into bowls, garnish with fresh cilantro, and serve warm."
        ],
        nutrition: { calories: 390, protein: 16, carbs: 58, fat: 10 }
      },
      {
        recipeName: "Spiced Curry Tawa Fried Rice",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 tbsp ghee or oil",
          "1 small onion, diced",
          "1/2 tsp garam masala",
          "1/4 cup green peas or mixed veggies",
          "Fresh cilantro & lemon"
        ],
        steps: [
          "Sauté Aromatics: Heat ghee in a large skillet over high heat. Sauté onions and green peas for 2 minutes.",
          "Stir-Fry Rice & Curry: Add cooked rice and leftover curry sauce to the hot skillet. Drizzle 1/2 tsp garam masala.",
          "High Heat Toss: Stir-fry vigorously on high heat for 3-4 minutes until rice grains absorb gravy and turn fragrant.",
          "Garnish & Serve: Top with fresh cilantro and a squeeze of fresh lemon juice."
        ],
        nutrition: { calories: 410, protein: 14, carbs: 62, fat: 12 }
      },
      {
        recipeName: "Crispy Rice & Dal Pancake Cheelas",
        cookingTime: 20,
        difficulty: "Medium",
        servings: 2,
        ingredients: [
          ...items,
          "2 tbsp rice flour or besan",
          "1/4 cup water",
          "1 green chili, minced",
          "1 tbsp oil for cooking",
          "Salt & pepper"
        ],
        steps: [
          "Blend Batter: Blend cooked rice, leftover dal, rice flour, and 1/4 cup water in a blender until a thick pancake batter forms.",
          "Pour on Tawa: Heat oil on a non-stick tawa. Ladle 1/2 cup batter and spread into a 6-inch circle.",
          "Cook Crispy: Cook over medium heat for 3 minutes per side until edges are crispy and golden brown.",
          "Serve Hot: Serve warm with mint chutney or tomato sauce."
        ],
        nutrition: { calories: 360, protein: 15, carbs: 54, fat: 9 }
      }
    ];
  }

  // Combination 3: Stale Bread / Roti
  if (hasBread) {
    const mainBread = items.find((i) => i.toLowerCase().includes("bread") || i.toLowerCase().includes("roti")) || items[0];
    return [
      {
        recipeName: `Crispy Spiced ${mainBread} Upma`,
        cookingTime: 12,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 medium onion, diced",
          "1 green chili & 1/2 tsp mustard seeds",
          "1/4 tsp turmeric powder",
          "1 tbsp oil or butter",
          "Fresh cilantro & lemon juice"
        ],
        steps: [
          `Prep ${mainBread}: Tear or cut ${mainBread} into bite-sized 1-inch pieces. Sprinkle lightly with 1 tbsp water to soften.`,
          "Sauté Aromatics: Heat oil in a skillet over medium heat. Crackle mustard seeds, then add diced onions and green chilies, sautéing for 3-4 minutes until golden.",
          `Add Turmeric & ${mainBread}: Stir in turmeric powder and salt, then fold in ${mainBread} pieces. Stir-fry for 3-4 minutes until bread absorbs spices and turns crispy at the edges.`,
          "Finish & Serve: Drizzle fresh lemon juice over the hot upma, top with cilantro, and serve immediately."
        ],
        nutrition: { calories: 350, protein: 12, carbs: 46, fat: 10 }
      },
      {
        recipeName: `Street Style Masala Kothu ${mainBread}`,
        cookingTime: 15,
        difficulty: "Medium",
        servings: 2,
        ingredients: [
          ...items,
          "1 tomato & 1 onion, finely chopped",
          "1 tsp curry powder or garam masala",
          "1 egg (optional)",
          "1 tbsp ghee or oil",
          "Fresh cilantro"
        ],
        steps: [
          `Shred ${mainBread}: Shred ${mainBread} into small ribbons using hands or knife.`,
          "Sauté Masala: Heat ghee in skillet. Sauté onions, tomatoes, green chilies, and curry powder for 4 minutes until mushy.",
          `Scramble & Chop: Scramble egg into masala if using, then add shredded ${mainBread}. Chop and toss rapidly on high heat using two spatulas for 3 minutes.`,
          "Serve Hot: Serve hot garnished with fresh cilantro."
        ],
        nutrition: { calories: 380, protein: 15, carbs: 48, fat: 14 }
      },
      {
        recipeName: `Garlic Butter ${mainBread} Crouton Fry`,
        cookingTime: 10,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "2 tbsp butter",
          "3 cloves garlic, minced",
          "1 tsp Italian herbs or oregano",
          "Salt and black pepper"
        ],
        steps: [
          `Cube ${mainBread}: Cut ${mainBread} slices into 1/2-inch square croutons.`,
          "Melt Garlic Butter: Melt butter in skillet over medium heat. Add minced garlic and sauté for 30 seconds.",
          `Crisp Croutons: Add ${mainBread} cubes and toss continuously for 4-5 minutes until golden and crunchy.`,
          "Season & Serve: Sprinkle Italian herbs, salt, and black pepper. Serve warm."
        ],
        nutrition: { calories: 320, protein: 8, carbs: 40, fat: 14 }
      }
    ];
  }

  // Combination 4: Potatoes / Veggies
  if (hasPotato) {
    return [
      {
        recipeName: "Golden Crispy Leftover Potato & Veggie Tikkis",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "2 cloves garlic & 1 green chili, minced",
          "1/2 tsp chaat masala & cumin powder",
          "2 tbsp cornstarch or rice flour",
          "2 tbsp oil for shallow frying",
          "Salt and black pepper to taste"
        ],
        steps: [
          "Mash Potatoes: Mash leftover potatoes in a bowl.",
          "Knead Tikki Dough: Add cornstarch/rice flour, garlic, green chili, chaat masala, cumin, salt, and pepper. Knead into a smooth dough.",
          "Shape & Fry: Form into 4 thick patties. Shallow fry in hot oil for 3-4 minutes per side until golden brown and crispy.",
          "Serve Hot: Serve warm with green chutney or ketchup."
        ],
        nutrition: { calories: 360, protein: 8, carbs: 52, fat: 12 }
      },
      {
        recipeName: "Jeera Aloo & Veggie Tawa Hash",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 tbsp ghee",
          "1 tsp cumin seeds (jeera)",
          "1/2 tsp turmeric & chili powder",
          "Fresh cilantro & lemon"
        ],
        steps: [
          "Dice Potatoes: Dice potatoes into 1/2-inch cubes.",
          "Tempering Jeera: Heat ghee in skillet, crackle cumin seeds for 30 seconds.",
          "Sear Hash: Add potatoes, turmeric, chili powder, and salt. Sauté over medium-high heat for 6 minutes until seared and crispy.",
          "Garnish & Serve: Drizzle lemon juice and top with fresh cilantro."
        ],
        nutrition: { calories: 340, protein: 6, carbs: 46, fat: 12 }
      },
      {
        recipeName: "Creamy Garlic Potato & Veggie Soup",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 cup vegetable broth or water",
          "1/4 cup milk or cream",
          "2 cloves garlic, minced",
          "1 tbsp butter",
          "Black pepper & herbs"
        ],
        steps: [
          "Sauté Garlic: Melt butter in pot and sauté garlic for 1 minute.",
          "Simmer & Puree: Add potatoes, veggies, and broth. Simmer for 5 minutes, then blend smooth using a blender or fork.",
          "Cream & Season: Stir in cream, salt, and black pepper. Heat for 2 minutes without boiling.",
          "Serve Warm: Serve hot with crusty bread."
        ],
        nutrition: { calories: 310, protein: 7, carbs: 42, fat: 11 }
      }
    ];
  }

  // Combination 5: Chicken / Meat
  if (hasChicken) {
    return [
      {
        recipeName: "Sizzling Shredded Chicken & Leftover Skillet",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "2 cloves garlic, minced",
          "1 tbsp soy sauce or Worcestershire sauce",
          "1 tbsp olive oil or butter",
          "1/2 tsp black pepper",
          "Fresh spring onions"
        ],
        steps: [
          "Shred Chicken: Shred leftover chicken into bite-sized strips.",
          "Sauté Garlic & Chicken: Heat oil in skillet over high heat. Add minced garlic and chicken strips, sautéing for 3 minutes until sizzling.",
          "Toss Leftovers & Sauce: Add remaining leftover items into the pan, drizzle soy sauce, and stir-fry over high heat for 3 minutes.",
          "Plate & Serve: Garnish with spring onions and serve hot."
        ],
        nutrition: { calories: 420, protein: 34, carbs: 22, fat: 14 }
      },
      {
        recipeName: "Creamy Chicken & Grain Velvet Soup",
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "2 cups chicken or veggie broth",
          "1/4 cup heavy cream or milk",
          "1 tbsp butter",
          "1 tsp dried thyme & black pepper"
        ],
        steps: [
          "Simmer Broth: Bring chicken broth to a gentle simmer in a pot.",
          "Add Shredded Chicken: Add shredded chicken and companion leftover grains/veggies.",
          "Simmer & Cream: Simmer for 8 minutes, then stir in heavy cream and thyme.",
          "Serve Hot: Ladle into wide bowls and serve warm."
        ],
        nutrition: { calories: 380, protein: 32, carbs: 18, fat: 16 }
      },
      {
        recipeName: "Spiced Chicken Lettuce Wrap Cups",
        cookingTime: 12,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 head butter lettuce",
          "1 tbsp hoisin or soy sauce",
          "1 tbsp sesame oil",
          "2 spring onions, chopped"
        ],
        steps: [
          "Sear Chicken Hash: Sauté shredded chicken and leftovers in sesame oil with hoisin sauce for 4 minutes.",
          "Prep Lettuce Cups: Wash and separate 6-8 crisp butter lettuce leaves.",
          "Assemble Wraps: Spoon 2 tbsp hot chicken hash into each lettuce leaf.",
          "Serve Fresh: Garnish with spring onions and serve immediately."
        ],
        nutrition: { calories: 320, protein: 30, carbs: 14, fat: 12 }
      }
    ];
  }

  // Combination 6: Pasta
  if (hasPasta) {
    const mainPasta = items.find((i) => i.toLowerCase().includes("pasta") || i.toLowerCase().includes("noodle")) || "Cooked Pasta";
    return [
      {
        recipeName: `Tuscan Garlic ${mainPasta} Skillet`,
        cookingTime: 12,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "3 cloves garlic, finely sliced",
          "2 tbsp olive oil",
          "1/4 cup parmesan cheese",
          "1/2 tsp chili flakes & Italian herbs"
        ],
        steps: [
          "Sauté Garlic: Heat olive oil in skillet, sauté sliced garlic for 1 minute until golden.",
          `Toss ${mainPasta}: Add ${mainPasta} into the pan, sprinkling chili flakes, herbs, salt, and black pepper.`,
          "Glaze & Serve: Stir-fry on medium-high heat for 3 minutes until hot and coated. Top with parmesan."
        ],
        nutrition: { calories: 390, protein: 14, carbs: 54, fat: 14 }
      },
      {
        recipeName: `Cheesy Baked ${mainPasta} Frittata`,
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "3 eggs, beaten",
          "1/4 cup mozzarella cheese",
          "1 tbsp butter",
          "Fresh basil"
        ],
        steps: [
          `Fold ${mainPasta} into Eggs: Whisk beaten eggs with ${mainPasta}, salt, and pepper in a bowl.`,
          "Cook Base: Melt butter in non-stick skillet, pour pasta egg mixture, and cook on low for 4 minutes until bottom sets.",
          "Broil & Melt: Top with mozzarella cheese and broil or cover for 3 minutes until cheese is melted and egg is cooked.",
          "Slice & Serve: Slice into wedges and serve."
        ],
        nutrition: { calories: 420, protein: 22, carbs: 46, fat: 18 }
      },
      {
        recipeName: `Creamy Tomato ${mainPasta} Bake`,
        cookingTime: 15,
        difficulty: "Easy",
        servings: 2,
        ingredients: [
          ...items,
          "1 cup tomato sauce",
          "2 tbsp cream",
          "1/4 cup mozzarella cheese"
        ],
        steps: [
          `Sauce ${mainPasta}: Heat tomato sauce and cream in skillet, stir in ${mainPasta} for 3 minutes.`,
          "Top Cheese & Serve: Top with mozzarella, cover until melted, and serve hot."
        ],
        nutrition: { calories: 410, protein: 16, carbs: 52, fat: 15 }
      }
    ];
  }

  // Universal Fallback Generator for ANY combination of 2+ items
  const allItemsJoined = items.join(" and ");
  const itemSummary = items.slice(0, 2).join(" & ");
  return [
    {
      recipeName: `Creative ${itemSummary} Tawa Fry`,
      cookingTime: 15,
      difficulty: "Easy",
      servings: 2,
      ingredients: [
        ...items,
        "2 cloves garlic, minced",
        "1 medium onion, diced",
        "1 tbsp cooking oil or butter",
        "1 tbsp soy sauce or seasoning",
        "Salt and black pepper"
      ],
      steps: [
        `Prep Leftovers: Chop ${allItemsJoined} into uniform bite-sized pieces for quick, even heating.`,
        "Sauté Aromatics: Heat 1 tbsp oil in a skillet over medium-high heat. Sauté garlic and onions for 2 minutes.",
        `Combine Leftovers: Add ${allItemsJoined} together into the skillet. Drizzle soy sauce or seasoning, tossing regularly for 4 minutes until every ingredient is hot and seared.`,
        "Season & Serve: Garnish with fresh herbs and serve hot featuring all leftovers."
      ],
      nutrition: { calories: 380, protein: 18, carbs: 44, fat: 12 }
    },
    {
      recipeName: `Golden ${itemSummary} Savory Frittata`,
      cookingTime: 15,
      difficulty: "Easy",
      servings: 2,
      ingredients: [
        ...items,
        "3 large eggs, beaten",
        "2 tbsp milk",
        "1/4 cup shredded cheese",
        "1 tbsp butter",
        "Salt and black pepper"
      ],
      steps: [
        "Whisk Egg Mix: Whisk eggs with milk, salt, and black pepper in a bowl.",
        `Sauté Leftovers: Melt butter in an oven-safe skillet over medium heat. Sauté ${allItemsJoined} together for 3 minutes.`,
        "Pour & Set: Pour beaten eggs over the sautéed leftovers. Top with cheese and cook on low for 3 minutes until bottom sets.",
        "Bake & Serve: Broil or cover for 3 minutes until top is golden and puffed. Slice and serve."
      ],
      nutrition: { calories: 410, protein: 22, carbs: 28, fat: 20 }
    },
    {
      recipeName: `Spiced ${itemSummary} Fusion Bowl`,
      cookingTime: 12,
      difficulty: "Easy",
      servings: 2,
      ingredients: [
        ...items,
        "1 tbsp olive oil",
        "1 tsp lemon juice",
        "1/2 tsp cumin & paprika",
        "Fresh cilantro"
      ],
      steps: [
        `Warm Leftovers: Heat olive oil in a wide skillet and warm ${allItemsJoined} with cumin and paprika for 4 minutes.`,
        "Assemble Bowl: Transfer warm ingredients to wide bowls.",
        "Drizzle & Garnish: Drizzle with fresh lemon juice and top with fresh cilantro before serving."
      ],
      nutrition: { calories: 350, protein: 16, carbs: 42, fat: 11 }
    }
  ];
}

