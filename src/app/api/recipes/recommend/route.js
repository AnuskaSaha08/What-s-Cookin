import { NextResponse } from "next/server";
import { getGeminiModel } from "@/lib/gemini/client";
import { recipesArraySchema } from "@/lib/gemini/schema";
import { parseGeminiResponse, withRetry } from "@/lib/gemini/parser";

export async function POST(request) {
  let requestData = {};
  try {
    requestData = await request.json();
  } catch (e) {}

  const { timeOfDay = "evening", userPreferences = {}, savedHistory = [] } = requestData;

  try {
    const model = getGeminiModel();

    let prompt = `You are an expert AI Culinary Recommendation Engine. Generate 3 unique, delicious recipe suggestions tailored strictly to the user's cuisine and dietary preferences.
    
- Time of Day Signal: ${timeOfDay.toUpperCase()} meal suggestions.
- MANDATORY Dietary Restrictions: ${JSON.stringify(userPreferences.dietType || [])}
- MANDATORY Preferred Cuisines: ${JSON.stringify(userPreferences.cuisine || ["Indian"])}
- Fitness Goal: ${userPreferences.goal || "Healthy & Balanced"}

CRITICAL INSTRUCTIONS:
1. Every single recipe MUST strictly belong to one of the user's selected preferred cuisines: ${JSON.stringify(userPreferences.cuisine || ["Indian"])}.
2. Every single recipe MUST strictly comply with all specified dietary restrictions: ${JSON.stringify(userPreferences.dietType || [])}.
3. Every ingredient in the ingredients array MUST have exact measurements (e.g. "2 cups cooked basmati rice", "200g paneer, cubed"). NEVER use generic placeholders like "Fresh ingredients selected for...".
4. Every step in the steps array MUST be an explicit, step-by-step cooking direction.

Return exactly 3 recipes as a JSON object matching the schema with key "recipes".`;

    if (savedHistory.length > 0) {
      prompt += `\n- User Cooking History: ${JSON.stringify(savedHistory.map((r) => r.recipeName || r))}`;
    }

    const result = await withRetry(async () => {
      const response = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: recipesArraySchema,
        },
      });
      return response.response.text();
    });

    const parsed = parseGeminiResponse(result);
    const recipes = parsed.recipes || (Array.isArray(parsed) ? parsed : [parsed]);

    if (recipes && recipes.length > 0) {
      return NextResponse.json({ recipes });
    }
  } catch (error) {
    console.warn("Recommendation Gemini call warning, using preference-matched recommendations:", error?.message || error);
  }

  // Fallback: Build preference-matched recommendations matching user's selected cuisines & diet
  const fallbackRecipes = getCuisineAwareRecommendations(userPreferences);
  return NextResponse.json({ recipes: fallbackRecipes });
}

const ALL_RECIPES_DATABASE = [
  // --- INDIAN ---
  {
    recipeName: "Paneer Tikka Masala & Basmati Rice",
    cuisine: "Indian",
    diets: ["Vegetarian", "Gluten-Free", "High-Protein"],
    cookingTime: 25,
    difficulty: "Medium",
    servings: 2,
    ingredients: ["200g paneer, cubed", "1 cup basmati rice, cooked", "1/2 cup tomato puree", "1/4 cup heavy cream", "1 onion & 2 garlic cloves, minced", "1 tsp garam masala & turmeric", "Fresh cilantro"],
    steps: ["Sauté minced onion and garlic in butter until translucent.", "Add tomato puree, garam masala, turmeric, and salt. Simmer for 5 minutes.", "Stir in paneer cubes and cream, simmer for 5 minutes.", "Serve hot with fluffy basmati rice and fresh cilantro."],
    nutrition: { calories: 480, protein: 22, carbs: 48, fat: 22 }
  },
  {
    recipeName: "Dal Tadka with Garlic Butter Naan",
    cuisine: "Indian",
    diets: ["Vegetarian"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 cup yellow toor dal or red lentils", "2 tbsp ghee or butter", "1 tsp cumin & mustard seeds", "1 pinch asafoetida (hing)", "1 tomato, chopped", "2 green chilies", "Garlic butter naan"],
    steps: ["Boil lentils with turmeric and salt until tender.", "Heat ghee, crackle cumin and mustard seeds, sauté garlic and tomatoes.", "Pour hot temper (tadka) over cooked dal.", "Serve steaming hot with garlic butter naan."],
    nutrition: { calories: 420, protein: 18, carbs: 62, fat: 12 }
  },
  {
    recipeName: "Vegetable Biryani with Cucumber Raita",
    cuisine: "Indian",
    diets: ["Vegetarian", "Gluten-Free"],
    cookingTime: 30,
    difficulty: "Medium",
    servings: 3,
    ingredients: ["1.5 cups aged basmati rice", "1 cup mixed veggies (carrots, peas, potatoes)", "1/2 cup plain yogurt", "Whole biryani spices (cardamom, cloves, bay leaf)", "1 fried golden onion", "1/2 cucumber grated into yogurt"],
    steps: ["Parboil basmati rice with whole spices until 70% cooked.", "Sauté mixed vegetables with yogurt and biryani spices.", "Layer rice over vegetables, top with golden fried onions, cover tightly and dum-cook for 12 minutes.", "Serve with chilled cucumber raita."],
    nutrition: { calories: 440, protein: 14, carbs: 68, fat: 12 }
  },
  {
    recipeName: "Chana Masala with Fluffy Jeera Rice",
    cuisine: "Indian",
    diets: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free", "High-Protein"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 can (15 oz) chickpeas, rinsed", "1 cup jeera (cumin) basmati rice", "1/2 cup tomato puree", "1 onion & 3 garlic cloves, minced", "1 tsp chana masala powder", "Fresh lemon & cilantro"],
    steps: ["Sauté onions and garlic in olive oil until golden.", "Add tomato puree, chana masala spice, and salt. Simmer 4 minutes.", "Add chickpeas and 1/2 cup water, simmer for 10 minutes.", "Serve hot over cumin rice garnished with lemon juice and cilantro."],
    nutrition: { calories: 390, protein: 16, carbs: 64, fat: 8 }
  },
  {
    recipeName: "Tandoori Chicken Skewers with Mint Chutney",
    cuisine: "Indian",
    diets: ["Keto", "Gluten-Free", "High-Protein"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 lb chicken breast, cut into cubes", "1/2 cup Greek yogurt", "1 tbsp tandoori masala spice", "1 tbsp lemon juice", "2 cloves garlic, minced", "Fresh mint chutney"],
    steps: ["Marinate chicken cubes in Greek yogurt, tandoori masala, garlic, and lemon juice for 15 minutes.", "Thread chicken onto skewers.", "Grill over high heat for 10-12 minutes until charred and cooked through.", "Serve hot with fresh mint chutney."],
    nutrition: { calories: 360, protein: 44, carbs: 8, fat: 14 }
  },

  // --- ITALIAN ---
  {
    recipeName: "Creamy Garlic Butter Mushroom Pasta",
    cuisine: "Italian",
    diets: ["Vegetarian"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["8 oz fettuccine pasta", "2 cups sliced cremini mushrooms", "4 cloves garlic, minced", "3 tbsp butter", "1/2 cup heavy cream", "Grated parmesan cheese"],
    steps: ["Boil fettuccine in salted water until al dente.", "Sauté sliced mushrooms and garlic in butter until golden.", "Stir in heavy cream and parmesan, simmer 2 minutes.", "Toss pasta with sauce and serve warm."],
    nutrition: { calories: 450, protein: 12, carbs: 54, fat: 20 }
  },
  {
    recipeName: "Classic Tuscan Grilled Chicken & Polenta",
    cuisine: "Italian",
    diets: ["Gluten-Free", "High-Protein"],
    cookingTime: 25,
    difficulty: "Medium",
    servings: 2,
    ingredients: ["2 skinless chicken breasts", "1 cup creamy polenta", "1 tbsp olive oil", "1 tsp dried rosemary & thyme", "1 cup cherry tomatoes", "2 cloves garlic"],
    steps: ["Marinate chicken in olive oil, garlic, and rosemary.", "Grill chicken for 6 minutes per side.", "Sauté cherry tomatoes in garlic oil until blistered.", "Serve grilled chicken over warm creamy polenta topped with tomatoes."],
    nutrition: { calories: 490, protein: 42, carbs: 34, fat: 16 }
  },
  {
    recipeName: "Vegan Pesto Penne with Roasted Tomatoes",
    cuisine: "Italian",
    diets: ["Vegan", "Vegetarian", "Dairy-Free"],
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["8 oz penne pasta", "1/3 cup vegan basil pesto (pine nuts, olive oil, basil)", "1 cup cherry tomatoes, roasted", "1 tbsp olive oil", "Nutritional yeast for topping"],
    steps: ["Boil penne until al dente, reserving 1/4 cup pasta water.", "Toss hot penne with vegan basil pesto and roasted tomatoes.", "Add pasta water as needed for a smooth coating.", "Garnish with nutritional yeast and serve."],
    nutrition: { calories: 410, protein: 11, carbs: 58, fat: 16 }
  },
  {
    recipeName: "Zucchini Ribbon Low-Carb Lasagna",
    cuisine: "Italian",
    diets: ["Keto", "Gluten-Free", "Vegetarian", "High-Protein"],
    cookingTime: 25,
    difficulty: "Medium",
    servings: 2,
    ingredients: ["3 large zucchini, sliced into wide ribbons", "1 cup marinara sauce", "1 cup ricotta cheese", "1 cup shredded mozzarella", "1 egg", "Italian seasoning"],
    steps: ["Salt zucchini ribbons and pat dry with paper towels.", "Mix ricotta, egg, and Italian seasoning.", "Layer marinara, zucchini, ricotta mix, and mozzarella in baking dish.", "Bake at 190°C (375°F) for 20 minutes until bubbly and golden."],
    nutrition: { calories: 340, protein: 24, carbs: 14, fat: 20 }
  },

  // --- MEXICAN ---
  {
    recipeName: "Smokey Sweet Potato & Black Bean Tacos",
    cuisine: "Mexican",
    diets: ["Vegan", "Vegetarian", "Dairy-Free"],
    cookingTime: 25,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 large sweet potato, cubed", "1 can black beans, drained", "4 warm corn tortillas", "1 tsp smoked paprika", "1 tbsp olive oil", "Fresh cilantro & lime"],
    steps: ["Toss sweet potato cubes in olive oil and paprika. Roast at 200°C for 20 mins.", "Warm black beans in skillet.", "Assemble tacos with roasted sweet potatoes, black beans, and cilantro."],
    nutrition: { calories: 380, protein: 14, carbs: 62, fat: 10 }
  },
  {
    recipeName: "Sizzling Chicken Fajita Power Bowl",
    cuisine: "Mexican",
    diets: ["Keto", "Gluten-Free", "High-Protein", "Dairy-Free"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 lb chicken breast, sliced into strips", "2 bell peppers & 1 red onion, sliced", "1 tbsp fajita seasoning", "1 avocado, sliced", "2 tbsp olive oil", "Fresh lime wedges"],
    steps: ["Sauté chicken strips in olive oil with fajita seasoning for 6 minutes.", "Add sliced peppers and onions, stir-fry over high heat for 4 minutes.", "Serve sizzling fajita mix in bowls garnished with sliced avocado and fresh lime."],
    nutrition: { calories: 430, protein: 44, carbs: 16, fat: 20 }
  },
  {
    recipeName: "Chipotle Grilled Shrimp Tacos with Mango Salsa",
    cuisine: "Mexican",
    diets: ["Dairy-Free", "High-Protein", "Gluten-Free"],
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1/2 lb large peeled shrimp", "1 tsp chipotle powder", "4 corn tortillas", "1 ripe mango, diced", "1/4 red onion & cilantro", "Lime juice"],
    steps: ["Toss shrimp with chipotle powder, olive oil, and salt. Sear in pan for 3 minutes.", "Mix diced mango, red onion, cilantro, and lime juice for fresh salsa.", "Fill warmed corn tortillas with chipotle shrimp and top with mango salsa."],
    nutrition: { calories: 360, protein: 28, carbs: 42, fat: 8 }
  },

  // --- CHINESE ---
  {
    recipeName: "Kung Pao Tofu with Crunchy Peanuts",
    cuisine: "Chinese",
    diets: ["Vegan", "Vegetarian", "Dairy-Free"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["200g firm tofu, pressed & cubed", "1 bell pepper & 2 green onions", "1/4 cup roasted peanuts", "2 tbsp soy sauce & 1 tbsp hoisin", "1 tsp chili flakes", "1 tbsp sesame oil"],
    steps: ["Crisp tofu cubes in sesame oil for 6 minutes until golden.", "Sauté bell pepper, garlic, and dried chili flakes.", "Pour soy sauce and hoisin over tofu and veggies, toss with roasted peanuts.", "Serve hot over rice or noodles."],
    nutrition: { calories: 410, protein: 20, carbs: 32, fat: 22 }
  },
  {
    recipeName: "Ginger Sesame Chicken & Broccoli Stir-Fry",
    cuisine: "Chinese",
    diets: ["Keto", "Gluten-Free", "Dairy-Free", "High-Protein"],
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 lb chicken breast, sliced", "2 cups broccoli florets", "1 tbsp fresh ginger, minced", "3 cloves garlic", "2 tbsp tamari (gluten-free soy sauce)", "1 tbsp sesame oil"],
    steps: ["Heat sesame oil in wok. Sauté minced ginger and garlic for 30 seconds.", "Add sliced chicken breast and stir-fry for 5 minutes.", "Add broccoli florets and tamari, tossing over high heat for 3 minutes until tender-crisp."],
    nutrition: { calories: 370, protein: 44, carbs: 12, fat: 14 }
  },
  {
    recipeName: "Steamed Garlic Eggplant & Jasmine Rice",
    cuisine: "Chinese",
    diets: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["2 Chinese eggplants, cut into batons", "3 cloves garlic, minced", "2 tbsp soy sauce", "1 tsp sesame oil", "1 cup jasmine rice", "Spring onions"],
    steps: ["Steam eggplant batons for 8 minutes until tender.", "Whisk soy sauce, sesame oil, minced garlic, and rice vinegar.", "Pour garlic glaze over hot steamed eggplant and top with green onions.", "Serve alongside fragrant jasmine rice."],
    nutrition: { calories: 310, protein: 7, carbs: 58, fat: 5 }
  },

  // --- THAI ---
  {
    recipeName: "Thai Green Vegetable Curry with Coconut Rice",
    cuisine: "Thai",
    diets: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free"],
    cookingTime: 25,
    difficulty: "Medium",
    servings: 2,
    ingredients: ["1 can coconut milk", "2 tbsp Thai green curry paste", "1 cup bamboo shoots & eggplant", "1 cup jasmine rice cooked in coconut milk", "Fresh Thai basil", "1 tbsp soy sauce"],
    steps: ["Simmer 2 tbsp coconut cream with green curry paste until fragrant.", "Pour in remaining coconut milk, bamboo shoots, and eggplant.", "Simmer for 10 minutes, stir in fresh Thai basil leaves.", "Serve steaming hot over coconut rice."],
    nutrition: { calories: 490, protein: 10, carbs: 62, fat: 24 }
  },
  {
    recipeName: "Pad Thai Noodles with Tofu & Crushed Peanuts",
    cuisine: "Thai",
    diets: ["Vegetarian", "Gluten-Free", "Dairy-Free"],
    cookingTime: 20,
    difficulty: "Medium",
    servings: 2,
    ingredients: ["8 oz flat rice noodles", "200g firm tofu, cubed", "2 eggs", "1 cup bean sprouts", "2 tbsp tamarind paste & soy sauce", "2 tbsp crushed peanuts & lime"],
    steps: ["Soak rice noodles in warm water until soft.", "Stir-fry tofu cubes and scramble eggs in wok.", "Add noodles, tamarind paste, soy sauce, and bean sprouts. Toss rapidly over high heat.", "Serve topped with crushed peanuts and fresh lime wedges."],
    nutrition: { calories: 460, protein: 18, carbs: 64, fat: 16 }
  },
  {
    recipeName: "Thai Basil Chicken (Pad Krapow Gai)",
    cuisine: "Thai",
    diets: ["High-Protein", "Dairy-Free", "Gluten-Free"],
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 lb minced chicken", "1 cup fresh holy basil leaves", "4 cloves garlic & 2 Thai chilies", "2 tbsp tamari & 1 tbsp fish sauce", "2 fried eggs", "Jasmine rice"],
    steps: ["Pound garlic and chilies in mortar. Sauté in hot oil for 30 seconds.", "Add minced chicken, stirring over high heat until cooked through.", "Stir in tamari, fish sauce, and fresh basil leaves until wilted.", "Serve over jasmine rice topped with a crispy fried egg."],
    nutrition: { calories: 480, protein: 42, carbs: 36, fat: 18 }
  },

  // --- MEDITERRANEAN ---
  {
    recipeName: "Mediterranean Avocado & Chickpea Salad Bowl",
    cuisine: "Mediterranean",
    diets: ["Vegan", "Vegetarian", "Gluten-Free", "Dairy-Free"],
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1 can chickpeas, rinsed", "1 ripe avocado, diced", "1 cup cherry tomatoes", "1 English cucumber", "2 tbsp extra virgin olive oil", "1 tbsp lemon juice"],
    steps: ["Combine chickpeas, diced avocado, halved cherry tomatoes, and cucumber.", "Whisk olive oil, lemon juice, salt, and black pepper.", "Pour dressing over bowl and toss gently.", "Serve fresh chilled."],
    nutrition: { calories: 360, protein: 12, carbs: 38, fat: 18 }
  },
  {
    recipeName: "Greek Lemon Herb Grilled Salmon with Tzatziki",
    cuisine: "Mediterranean",
    diets: ["Keto", "Gluten-Free", "High-Protein"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["2 fresh salmon fillets", "1/2 cup Greek yogurt & cucumber tzatziki", "1 lemon", "2 tbsp olive oil", "1 tsp dried oregano", "Greek side salad"],
    steps: ["Marinate salmon in olive oil, lemon juice, oregano, salt, and pepper.", "Grill salmon for 4 minutes per side until flaky.", "Serve salmon over crisp cucumber-tomato Greek salad with a generous dollop of tzatziki."],
    nutrition: { calories: 520, protein: 44, carbs: 10, fat: 34 }
  },

  // --- JAPANESE ---
  {
    recipeName: "Vegetable Teriyaki Rice Bowl with Edamame",
    cuisine: "Japanese",
    diets: ["Vegan", "Vegetarian", "Dairy-Free"],
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["2 cups steamed short-grain rice", "1 cup shelled edamame", "1 cup broccoli & carrots", "3 tbsp teriyaki sauce", "1 tsp sesame seeds"],
    steps: ["Steam broccoli, carrots, and edamame until tender-crisp.", "Sauté veggies in teriyaki sauce for 2 minutes.", "Serve over warm short-grain rice and sprinkle with toasted sesame seeds."],
    nutrition: { calories: 390, protein: 16, carbs: 68, fat: 6 }
  },
  {
    recipeName: "Miso Glazed Salmon with Sesame Spinach",
    cuisine: "Japanese",
    diets: ["Keto", "Gluten-Free", "Dairy-Free", "High-Protein"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["2 salmon fillets", "2 tbsp white miso paste", "1 tbsp mirin or honey", "2 cups fresh baby spinach", "1 tbsp sesame oil"],
    steps: ["Whisk miso paste, mirin, and sesame oil. Brush generously over salmon fillets.", "Broil salmon in oven for 8-10 minutes until glazed and caramelised.", "Sauté baby spinach in sesame oil for 2 minutes.", "Serve miso salmon over sautéed spinach."],
    nutrition: { calories: 460, protein: 42, carbs: 12, fat: 26 }
  },

  // --- AMERICAN ---
  {
    recipeName: "Loaded Cheeseburger Salad Bowl",
    cuisine: "American",
    diets: ["Keto", "Gluten-Free", "High-Protein"],
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["1/2 lb lean ground beef, browned", "4 cups chopped romaine lettuce", "1/2 cup shredded cheddar cheese", "1/4 cup diced pickles", "2 tbsp secret burger sauce"],
    steps: ["Brown ground beef in skillet with salt, pepper, and onion powder.", "Assemble chopped romaine lettuce in wide bowls.", "Top lettuce with warm seasoned beef, shredded cheddar, and diced pickles.", "Drizzle with secret burger sauce and serve."],
    nutrition: { calories: 480, protein: 38, carbs: 8, fat: 32 }
  },
  {
    recipeName: "Plant-Based Beyond Veggie Burger & Sweet Potato Fries",
    cuisine: "American",
    diets: ["Vegan", "Vegetarian", "Dairy-Free"],
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: ["2 plant-based burger patties", "2 whole wheat buns", "1 large sweet potato, cut into fries", "Lettuce, tomato & vegan mayo", "1 tbsp olive oil"],
    steps: ["Toss sweet potato fries in olive oil and bake at 200°C for 20 minutes.", "Pan-fry plant-based burger patties for 4 minutes per side.", "Assemble burgers with lettuce, sliced tomato, and vegan mayo on toasted buns.", "Serve hot with crispy sweet potato fries."],
    nutrition: { calories: 520, protein: 26, carbs: 64, fat: 20 }
  }
];

function getCuisineAwareRecommendations(userPreferences) {
  const selectedCuisines = (userPreferences?.cuisine || []).map((c) => c.toLowerCase());
  const selectedDiets = (userPreferences?.dietType || []).map((d) => d.toLowerCase());
  const userGoal = (userPreferences?.goal || "").toLowerCase();

  // Step 1: Filter by Cuisine
  let cuisineMatched = ALL_RECIPES_DATABASE.filter((r) => {
    if (selectedCuisines.length === 0) return true;
    return selectedCuisines.includes(r.cuisine.toLowerCase());
  });

  if (cuisineMatched.length === 0) {
    cuisineMatched = ALL_RECIPES_DATABASE;
  }

  // Step 2: Filter by Dietary Restrictions
  let dietMatched = cuisineMatched.filter((r) => {
    if (selectedDiets.length === 0) return true;
    const itemDiets = (r.diets || []).map((d) => d.toLowerCase());
    return selectedDiets.every((userDiet) => itemDiets.includes(userDiet));
  });

  // Fall back to cuisineMatched if exact diet combination yields fewer than 3 items
  let finalPool = dietMatched.length >= 3 ? dietMatched : cuisineMatched;
  if (finalPool.length < 3) {
    finalPool = ALL_RECIPES_DATABASE;
  }

  // Step 3: Sort/Score by Fitness Goal
  const sorted = [...finalPool].sort((a, b) => {
    if (userGoal.includes("muscle") || userGoal.includes("high-protein")) {
      return (b.nutrition?.protein || 0) - (a.nutrition?.protein || 0);
    }
    if (userGoal.includes("weight loss") || userGoal.includes("calorie")) {
      return (a.nutrition?.calories || 500) - (b.nutrition?.calories || 500);
    }
    return 0;
  });

  return sorted.slice(0, 3);
}

