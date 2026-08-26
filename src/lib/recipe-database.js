// Comprehensive Central Recipe Database & Grocery Extraction Utilities

export const RECIPE_DATABASE = {
  // --- MONDAY MEALS ---
  "avocado-egg-toast": {
    recipeName: "Avocado & Egg Toast",
    cookingTime: 10,
    difficulty: "Easy",
    servings: 1,
    ingredients: [
      "2 slices thick sourdough or whole wheat bread",
      "1 ripe avocado, pitted and peeled",
      "2 large free-range eggs",
      "1 tbsp butter or olive oil",
      "1 tsp red chili flakes & cracked black pepper",
      "1 tbsp fresh lemon juice",
      "Fresh microgreens or parsley for garnish"
    ],
    steps: [
      "Toast Bread: Toast sourdough bread slices in a toaster or pan until golden brown and sturdy.",
      "Mash Avocado: In a small bowl, mash the ripe avocado with lemon juice, salt, and black pepper until creamy yet slightly chunky.",
      "Cook Eggs: Melt butter in a non-stick skillet over medium-low heat. Fry eggs to your liking (poached, sunny-side up, or softly scrambled).",
      "Assemble Toast: Spread the seasoned avocado mash evenly across both toasted bread slices.",
      "Plate & Finish: Top each toast with a cooked egg, sprinkle with red chili flakes and fresh microgreens, and serve warm immediately."
    ],
    nutrition: { calories: 350, protein: 14, carbs: 32, fat: 18 },
  },

  "quinoa-black-bean-salad": {
    recipeName: "Quinoa & Black Bean Salad",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "1 cup cooked quinoa, cooled",
      "1 can (15 oz) black beans, rinsed & drained",
      "1/2 cup sweet corn kernels",
      "1/2 red bell pepper, finely diced",
      "1/4 red onion, finely minced",
      "2 tbsp extra virgin olive oil",
      "1 tbsp fresh lime juice & 1/2 tsp ground cumin",
      "Chopped fresh cilantro"
    ],
    steps: [
      "Combine Salad Base: In a large bowl, combine cooled cooked quinoa, rinsed black beans, sweet corn, diced red bell pepper, and minced red onion.",
      "Whisk Citrus Dressing: In a small jar or bowl, whisk extra virgin olive oil, fresh lime juice, ground cumin, salt, and cracked black pepper.",
      "Toss Ingredients: Pour dressing over salad ingredients and toss thoroughly until all grains and vegetables are well coated.",
      "Chill & Marinate: Let salad rest for 5-10 minutes (or chill in fridge) to allow quinoa to absorb citrus dressing flavors.",
      "Garnish & Serve: Top with freshly chopped cilantro and serve chilled as a light, protein-packed meal."
    ],
    nutrition: { calories: 500, protein: 16, carbs: 72, fat: 14 },
  },

  "grilled-lemon-herb-chicken-with-vegetables": {
    recipeName: "Grilled Lemon Herb Chicken with Vegetables",
    cookingTime: 25,
    difficulty: "Medium",
    servings: 2,
    ingredients: [
      "2 skinless chicken breasts",
      "1 cup broccoli florets",
      "1 medium zucchini, sliced into rounds",
      "1 lemon (juiced & zested)",
      "2 tbsp extra virgin olive oil",
      "2 cloves garlic, minced",
      "1 tsp dried oregano & thyme",
      "Salt & black pepper"
    ],
    steps: [
      "Marinate Chicken: Whisk olive oil, lemon juice, lemon zest, minced garlic, oregano, thyme, salt, and pepper in a bowl. Marinate chicken breasts for 15 minutes.",
      "Prep Grill & Veggies: Heat a grill pan over medium-high heat. Toss zucchini rounds and broccoli florets with 1 tbsp olive oil, salt, and pepper.",
      "Grill Chicken: Grill marinated chicken breasts for 6-7 minutes per side until deeply seared and cooked through (internal temp 75°C / 165°F).",
      "Grill Vegetables: Grill zucchini and broccoli in the same pan for 4-5 minutes until tender-crisp with visible char marks.",
      "Slice & Serve: Rest chicken for 5 minutes, slice into strips, and serve alongside warm grilled vegetables."
    ],
    nutrition: { calories: 550, protein: 44, carbs: 24, fat: 18 },
  },

  // --- TUESDAY MEALS ---
  "berry-oatmeal-bowl": {
    recipeName: "Berry Oatmeal Bowl",
    cookingTime: 10,
    difficulty: "Easy",
    servings: 1,
    ingredients: [
      "1 cup rolled oats",
      "2 cups almond milk or oat milk",
      "1/2 cup fresh mixed berries (blueberries, raspberries, strawberries)",
      "1 tbsp chia seeds",
      "1 tbsp honey or maple syrup",
      "2 tbsp sliced almonds"
    ],
    steps: [
      "Simmer Oats: In a small saucepan, bring almond milk to a gentle boil over medium heat. Stir in rolled oats and a pinch of salt.",
      "Cook to Creamy: Reduce heat to low and simmer for 5-7 minutes, stirring frequently until thick and creamy.",
      "Transfer & Top: Scoop hot oatmeal into a wide serving bowl.",
      "Arrange Berries: Top with fresh mixed berries, chia seeds, and toasted sliced almonds.",
      "Drizzle & Serve: Drizzle raw honey or maple syrup over the berries and serve warm."
    ],
    nutrition: { calories: 350, protein: 11, carbs: 58, fat: 9 },
  },

  "turkey-wrap-veggies": {
    recipeName: "Turkey Wrap & Veggies",
    cookingTime: 10,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "2 large whole wheat tortillas",
      "6 oz smoked turkey breast, sliced",
      "1/2 cup shredded romaine lettuce",
      "1 tomato, sliced",
      "1/4 English cucumber, julienned",
      "2 tbsp hummus or light mayo",
      "2 slices provolone or cheddar cheese"
    ],
    steps: [
      "Prep Tortillas: Lay whole wheat tortillas flat on a clean cutting board.",
      "Spread Base: Spread 1 tbsp hummus or light mayo evenly over each tortilla, leaving a 1-inch border around the edges.",
      "Layer Turkey & Cheese: Place provolone cheese slices and smoked turkey breast in the center of each wrap.",
      "Add Vegetables: Top with crisp shredded romaine lettuce, fresh tomato slices, and julienned cucumber strips.",
      "Roll & Serve: Fold in side edges, roll tightly from bottom up, slice diagonally in half, and serve."
    ],
    nutrition: { calories: 500, protein: 32, carbs: 48, fat: 16 },
  },

  "garlic-butter-baked-salmon-with-broccoli": {
    recipeName: "Garlic Butter Baked Salmon with Broccoli",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "2 fresh salmon fillets (6 oz each)",
      "2 cups fresh broccoli florets",
      "3 tbsp butter, melted",
      "3 cloves garlic, minced",
      "1 tbsp fresh lemon juice",
      "1 tsp chopped fresh dill or parsley",
      "Salt & black pepper"
    ],
    steps: [
      "Preheat & Prep: Preheat oven to 200°C (400°F). Line a large baking sheet with parchment paper.",
      "Arrange Sheet: Place salmon fillets and broccoli florets side-by-side on the sheet.",
      "Whisk Garlic Butter: Combine melted butter, minced garlic, fresh lemon juice, salt, and pepper in a small bowl.",
      "Pour & Season: Drizzle garlic butter sauce generously over both salmon fillets and broccoli.",
      "Bake & Serve: Bake for 12-15 minutes until salmon flakes easily with a fork and broccoli is tender-crisp. Garnish with fresh dill."
    ],
    nutrition: { calories: 550, protein: 42, carbs: 14, fat: 34 },
  },

  // --- WEDNESDAY MEALS ---
  "greek-yogurt-parfait": {
    recipeName: "Greek Yogurt Parfait",
    cookingTime: 5,
    difficulty: "Easy",
    servings: 1,
    ingredients: [
      "1.5 cups plain Greek yogurt",
      "1/2 cup crunchy oat granola",
      "1/2 cup fresh mixed berries",
      "1 tbsp honey or agave nectar",
      "1 tsp chia seeds",
      "1/4 tsp vanilla extract"
    ],
    steps: [
      "Flavor Yogurt: Stir vanilla extract into cold Greek yogurt until smooth.",
      "First Layer: Spoon 3 tablespoons of Greek yogurt into the bottom of a tall glass or jar.",
      "Add Granola & Berries: Layer crunchy granola followed by fresh mixed berries.",
      "Repeat Layers: Repeat yogurt, granola, and berry layers until glass is full.",
      "Drizzle & Serve: Top with chia seeds and a drizzle of raw honey before serving chilled."
    ],
    nutrition: { calories: 350, protein: 24, carbs: 46, fat: 8 },
  },

  "mediterranean-chickpea-salad": {
    recipeName: "Mediterranean Chickpea Salad",
    cookingTime: 10,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "1 can (15 oz) chickpeas, rinsed and drained",
      "1 cup cherry tomatoes, halved",
      "1 English cucumber, diced",
      "1/4 red onion, thinly sliced",
      "1/3 cup crumbled feta cheese",
      "1/4 cup kalamata olives, pitted",
      "2 tbsp extra virgin olive oil & 1 tbsp red wine vinegar"
    ],
    steps: [
      "Combine Bowl: In a large salad bowl, combine chickpeas, halved cherry tomatoes, diced cucumber, sliced red onion, and olives.",
      "Whisk Dressing: Whisk olive oil, red wine vinegar, dried oregano, salt, and black pepper.",
      "Dress Salad: Pour dressing over salad ingredients and toss gently to coat.",
      "Top with Feta: Crumble fresh feta cheese over the top.",
      "Chill & Serve: Rest for 5-10 minutes in the fridge before serving fresh."
    ],
    nutrition: { calories: 500, protein: 16, carbs: 54, fat: 22 },
  },

  "vegetable-stir-fry-with-tofu": {
    recipeName: "Vegetable Stir-Fry with Tofu",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "200g firm tofu, pressed & cubed",
      "1 cup broccoli florets",
      "1 red bell pepper, sliced",
      "1 carrot, julienned",
      "2 tbsp soy sauce & 1 tsp sriracha",
      "1 tbsp sesame oil & 2 cloves garlic"
    ],
    steps: [
      "Crisp Tofu: Press tofu dry and cut into cubes. Heat sesame oil in a wok and fry tofu for 6 minutes until golden, then set aside.",
      "Stir-Fry Vegetables: Add minced garlic, broccoli, bell pepper, and carrots to wok. Stir-fry over high heat for 4 minutes.",
      "Combine Ingredients: Return seared tofu to wok and pour soy sauce and sriracha over top.",
      "Glaze & Toss: Toss rapidly over high heat for 2 minutes until vegetables are tender-crisp and coated in sauce.",
      "Serve: Serve hot over brown rice or noodles."
    ],
    nutrition: { calories: 550, protein: 22, carbs: 48, fat: 20 },
  },

  // --- THURSDAY MEALS ---
  "spinach-mushroom-omelette": {
    recipeName: "Spinach & Mushroom Omelette",
    cookingTime: 10,
    difficulty: "Easy",
    servings: 1,
    ingredients: [
      "3 large eggs",
      "1 cup fresh baby spinach",
      "1/2 cup button mushrooms, sliced",
      "1 tbsp butter",
      "2 tbsp grated Swiss or cheddar cheese",
      "Salt & cracked black pepper"
    ],
    steps: [
      "Whisk Eggs: Crack eggs into a bowl, season with salt and black pepper, and whisk until frothy.",
      "Sauté Veggies: Melt 1/2 tbsp butter in an omelette pan over medium heat. Sauté mushrooms and spinach for 3 minutes until tender, then remove.",
      "Pour Eggs: Melt remaining butter in pan, pour in beaten eggs, and swirl to cover pan base.",
      "Fill Omelette: Cook for 2 minutes on low until edges set. Spoon sautéed mushrooms, spinach, and cheese onto one half.",
      "Fold & Serve: Fold omelette over, cook for 1 minute until cheese melts, and slide onto plate."
    ],
    nutrition: { calories: 350, protein: 22, carbs: 6, fat: 26 },
  },

  "lentil-soup-side-salad": {
    recipeName: "Lentil Soup & Side Salad",
    cookingTime: 30,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "1 cup brown or green lentils, rinsed",
      "1 carrot & 1 celery stalk, diced",
      "1 small onion, diced",
      "4 cups vegetable broth",
      "1 tsp ground cumin & 1 bay leaf",
      "2 cups mixed salad greens & 1 tbsp vinaigrette"
    ],
    steps: [
      "Sauté Mirepoix: Heat 1 tbsp olive oil in a soup pot over medium heat. Sauté onion, carrot, and celery for 5 minutes until softened.",
      "Add Lentils & Broth: Add lentils, cumin, bay leaf, salt, pepper, and vegetable broth. Bring to a boil.",
      "Simmer Soup: Reduce heat to low, cover pot, and simmer for 25 minutes until lentils are tender and soup is rich.",
      "Prep Side Salad: Toss mixed salad greens with olive oil vinaigrette in a small bowl.",
      "Ladle & Serve: Ladle hot lentil soup into bowls and serve alongside crisp garden side salad."
    ],
    nutrition: { calories: 500, protein: 24, carbs: 76, fat: 10 },
  },

  "baked-cod-with-asparagus": {
    recipeName: "Baked Cod with Asparagus",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "2 cod fillets (6 oz each)",
      "1 bunch fresh asparagus, trimmed",
      "2 tbsp olive oil",
      "1 fresh lemon, sliced",
      "2 cloves garlic, minced",
      "1/2 tsp paprika, salt & pepper"
    ],
    steps: [
      "Preheat & Line: Preheat oven to 200°C (400°F). Line a baking sheet with parchment paper.",
      "Arrange Sheet: Snap tough ends off asparagus and place alongside cod fillets on sheet.",
      "Whisk Garlic Oil: Combine olive oil, minced garlic, paprika, salt, and pepper in a small bowl.",
      "Brush & Top: Brush garlic oil over cod and asparagus. Top cod fillets with lemon slices.",
      "Bake & Serve: Bake for 12-14 minutes until cod flakes easily and asparagus is tender."
    ],
    nutrition: { calories: 550, protein: 42, carbs: 12, fat: 22 },
  },

  // --- FRIDAY MEALS ---
  "smoothie-bowl-banana-spinach": {
    recipeName: "Smoothie Bowl (Banana & Spinach)",
    cookingTime: 5,
    difficulty: "Easy",
    servings: 1,
    ingredients: [
      "2 frozen ripe bananas, sliced",
      "1 cup fresh baby spinach",
      "1/2 cup almond milk",
      "1 tbsp chia seeds",
      "1/4 cup crunchy granola",
      "Fresh blueberries & coconut flakes"
    ],
    steps: [
      "Blend Smoothie: Add frozen bananas, spinach, and almond milk to a blender.",
      "Blend Thick: Blend on high speed for 60-90 seconds until thick and velvety.",
      "Pour Bowl: Scoop thick green smoothie into a wide chilled bowl.",
      "Add Toppings: Arrange granola, fresh blueberries, chia seeds, and coconut flakes in rows on top.",
      "Serve Fresh: Serve immediately with a spoon."
    ],
    nutrition: { calories: 350, protein: 9, carbs: 68, fat: 8 },
  },

  "caprese-sandwich-on-whole-wheat": {
    recipeName: "Caprese Sandwich on Whole Wheat",
    cookingTime: 10,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "4 slices whole wheat artisan bread",
      "4 oz fresh mozzarella cheese, sliced",
      "2 ripe vine tomatoes, sliced",
      "8 fresh basil leaves",
      "2 tbsp balsamic glaze & 1 tbsp olive oil"
    ],
    steps: [
      "Prep Bread: Brush outer sides of whole wheat bread slices with olive oil.",
      "Layer Filling: Layer fresh mozzarella slices, ripe tomato slices, and fresh basil leaves inside.",
      "Drizzle Balsamic: Drizzle balsamic glaze over basil leaves before closing sandwiches.",
      "Grill Sandwich: Grill in a skillet over medium heat for 3-4 minutes per side until cheese melts and bread is golden.",
      "Slice & Serve: Cut in half diagonally and serve warm."
    ],
    nutrition: { calories: 500, protein: 22, carbs: 52, fat: 22 },
  },

  "homemade-veggie-pizza": {
    recipeName: "Homemade Veggie Pizza",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "1 whole wheat pre-baked pizza crust",
      "1/2 cup marinara or pizza sauce",
      "1 cup shredded mozzarella cheese",
      "1/2 bell pepper & 1/2 red onion, sliced",
      "1/2 cup mushrooms, sliced",
      "1 tsp dried oregano"
    ],
    steps: [
      "Preheat Oven: Preheat oven to 220°C (425°F). Place pizza crust on a tray.",
      "Sauce & Cheese: Spread marinara sauce evenly over crust, then sprinkle shredded mozzarella.",
      "Top Vegetables: Scatter sliced bell peppers, red onions, and mushrooms over cheese.",
      "Bake Pizza: Bake for 12-15 minutes until cheese is bubbly and golden and crust is crisp.",
      "Slice & Serve: Sprinkle oregano, slice into 6 wedges, and serve hot."
    ],
    nutrition: { calories: 550, protein: 24, carbs: 70, fat: 20 },
  },

  // --- SATURDAY MEALS ---
  "fluffy-whole-wheat-pancakes": {
    recipeName: "Fluffy Whole Wheat Pancakes",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "1.5 cups whole wheat flour",
      "2 tbsp sugar & 1 tbsp baking powder",
      "1.25 cups milk",
      "1 egg",
      "3 tbsp melted butter & 1 tsp vanilla",
      "Maple syrup & fresh berries"
    ],
    steps: [
      "Dry Mix: Whisk flour, sugar, baking powder, and a pinch of salt in a bowl.",
      "Wet Mix: Whisk milk, egg, melted butter, and vanilla extract in another bowl.",
      "Combine Batter: Pour wet ingredients into dry and gently fold until just combined.",
      "Cook Pancakes: Pour 1/4 cup batter onto a greased griddle over medium heat. Cook 2-3 minutes until bubbles form, then flip for 2 minutes.",
      "Stack & Serve: Stack pancakes high, top with fresh berries, and drizzle with maple syrup."
    ],
    nutrition: { calories: 350, protein: 12, carbs: 56, fat: 10 },
  },

  "chicken-salad-lettuce-wraps": {
    recipeName: "Chicken Salad Lettuce Wraps",
    cookingTime: 10,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "2 cups cooked shredded chicken breast",
      "1/4 cup Greek yogurt or light mayo",
      "1/2 cup celery, finely diced",
      "1/4 cup dried cranberries",
      "1 head butter lettuce",
      "2 tbsp chopped walnuts"
    ],
    steps: [
      "Combine Chicken: In a bowl, combine shredded chicken, diced celery, dried cranberries, and chopped walnuts.",
      "Add Dressing: Fold in Greek yogurt, 1 tsp Dijon mustard, salt, and black pepper until creamy.",
      "Prep Lettuce: Wash 6-8 large butter lettuce leaves and pat dry with paper towels.",
      "Fill Wraps: Spoon 2-3 tablespoons of chicken salad mixture into each lettuce cup.",
      "Serve: Serve chilled as crisp low-carb lettuce wraps."
    ],
    nutrition: { calories: 500, protein: 38, carbs: 18, fat: 22 },
  },

  "lean-beef-vegetable-skewers": {
    recipeName: "Lean Beef & Vegetable Skewers",
    cookingTime: 20,
    difficulty: "Medium",
    servings: 2,
    ingredients: [
      "1 lb lean sirloin steak, cut into 1-inch cubes",
      "1 bell pepper, cut into squares",
      "1 red onion, cut into wedges",
      "1 zucchini, sliced into rounds",
      "2 tbsp olive oil & 1 tbsp soy sauce",
      "Garlic powder & black pepper"
    ],
    steps: [
      "Marinate Beef: Marinate beef cubes in olive oil, soy sauce, garlic powder, and black pepper for 15 minutes.",
      "Thread Skewers: Alternate beef, bell pepper, onion wedges, and zucchini on skewers.",
      "Grill Skewers: Grill over high heat for 8-10 minutes, turning every 2 minutes for even charring.",
      "Rest: Rest skewers for 3 minutes before serving.",
      "Serve: Serve hot with lemon wedges."
    ],
    nutrition: { calories: 550, protein: 46, carbs: 20, fat: 22 },
  },

  // --- SUNDAY MEALS ---
  "vegetable-frittata": {
    recipeName: "Vegetable Frittata",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "6 large eggs",
      "1/4 cup milk",
      "1 cup fresh baby spinach",
      "1/2 bell pepper, diced",
      "1/2 cup cherry tomatoes, halved",
      "1/2 cup crumbled feta cheese",
      "1 tbsp olive oil"
    ],
    steps: [
      "Whisk Mix: Preheat oven to 190°C (375°F). Whisk eggs, milk, salt, and pepper in a bowl.",
      "Sauté Veggies: Heat olive oil in an oven-safe skillet over medium heat. Sauté bell pepper and spinach for 3 minutes.",
      "Pour Eggs: Pour egg mixture into skillet over vegetables. Top with cherry tomatoes and feta.",
      "Bake Frittata: Cook on stove 3 minutes until bottom sets, then bake in oven for 12-15 minutes until set.",
      "Slice & Serve: Slice into wedges and serve warm."
    ],
    nutrition: { calories: 350, protein: 22, carbs: 12, fat: 24 },
  },

  "quinoa-power-bowl": {
    recipeName: "Quinoa Power Bowl",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "1 cup cooked quinoa",
      "1/2 cup roasted sweet potato",
      "1/2 cup steamed broccoli",
      "1/2 avocado, sliced",
      "1/4 cup chickpeas",
      "2 tbsp tahini dressing & pumpkin seeds"
    ],
    steps: [
      "Base Layer: Scoop warm cooked quinoa into wide bowls.",
      "Arrange Toppings: Arrange sweet potato cubes, steamed broccoli, chickpeas, and sliced avocado over quinoa.",
      "Whisk Tahini: Whisk tahini, lemon juice, warm water, and garlic powder to create creamy dressing.",
      "Drizzle Dressing: Drizzle tahini dressing evenly over the power bowl.",
      "Garnish & Serve: Sprinkle toasted pumpkin seeds on top and serve."
    ],
    nutrition: { calories: 500, protein: 18, carbs: 64, fat: 20 },
  },

  "roasted-vegetable-curry-with-brown-rice": {
    recipeName: "Roasted Vegetable Curry with Brown Rice",
    cookingTime: 30,
    difficulty: "Medium",
    servings: 2,
    ingredients: [
      "2 cups mixed vegetable pieces (cauliflower, carrots, bell peppers)",
      "1 can (14 oz) coconut milk",
      "2 tbsp curry paste",
      "1 onion, diced",
      "2 cups cooked brown rice",
      "Fresh cilantro for garnish"
    ],
    steps: [
      "Roast Veggies: Preheat oven to 200°C (400°F). Roast mixed vegetables with oil for 20 minutes.",
      "Sauté Curry Base: Heat oil in a pot, sauté diced onion and curry paste for 2 minutes.",
      "Simmer Coconut Sauce: Pour in coconut milk and 1/2 cup broth; simmer for 5 minutes.",
      "Combine Curry: Stir roasted vegetables into coconut curry and simmer 5 minutes.",
      "Serve Hot: Serve hot over fluffy brown rice garnished with cilantro."
    ],
    nutrition: { calories: 550, protein: 14, carbs: 74, fat: 22 },
  },

  // --- REGIONAL & PREVIOUS FAVORITES ---
  "paneer-tikka-masala-basmati-rice": {
    recipeName: "Paneer Tikka Masala & Basmati Rice",
    cookingTime: 25,
    difficulty: "Medium",
    servings: 2,
    ingredients: [
      "200g paneer, cut into 1-inch cubes",
      "1 cup long-grain basmati rice, steam cooked",
      "1/2 cup rich tomato puree",
      "1/4 cup heavy cream or whisked plain yogurt",
      "1 medium onion & 2 cloves garlic, finely minced",
      "1 tsp garam masala, 1/2 tsp turmeric & 1/2 tsp chili powder",
      "2 tbsp ghee or butter",
      "Fresh cilantro leaves for garnish"
    ],
    steps: [
      "Marinate & Sear Paneer: Toss paneer cubes with 1/2 tsp garam masala, a pinch of turmeric, and 1 tsp oil. Lightly sear in a non-stick skillet for 2 minutes per side until golden-edged, then set aside.",
      "Sauté Aromatics: Melt 2 tbsp ghee or butter in a heavy skillet over medium heat. Add minced onions and garlic, cooking for 5-7 minutes until soft, sweet, and deeply golden brown.",
      "Build Tomato Gravy: Stir in 1/2 cup tomato puree, turmeric, chili powder, and salt. Simmer over medium-low heat for 6-8 minutes until the gravy thickens and oil begins to separate around the edges.",
      "Simmer & Cream: Gently fold seared paneer cubes and 1/4 cup heavy cream into the simmering tomato masala sauce. Stir carefully so paneer stays intact and simmer on low for 3-4 minutes.",
      "Plate & Garnish: Fluff warm, fragrant basmati rice onto serving plates. Ladle the rich Paneer Tikka Masala over the rice, garnish generously with fresh cilantro leaves, and serve hot."
    ],
    nutrition: { calories: 480, protein: 22, carbs: 48, fat: 22 },
  },

  "dal-tadka-with-garlic-butter-naan": {
    recipeName: "Dal Tadka with Garlic Butter Naan",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "1 cup yellow toor dal (split pigeon peas) or red lentils",
      "2 tbsp ghee or butter",
      "1 tsp cumin seeds & 1/2 tsp mustard seeds",
      "1 pinch asafoetida (hing)",
      "1 ripe tomato, finely chopped",
      "2 green chilies, slit lengthwise",
      "3 cloves garlic, finely minced",
      "2 garlic butter naan breads"
    ],
    steps: [
      "Boil the Lentils: Rinse yellow dal thoroughly. Pressure cook or boil in 3 cups water with 1/2 tsp turmeric and 1 tsp salt for 20-25 minutes until soft, creamy, and tender.",
      "Prepare Garlic Tadka (Tempering): Heat 2 tbsp ghee or butter in a small saucepan over medium-high heat. Add cumin seeds, mustard seeds, and asafoetida, letting them crackle for 30 seconds.",
      "Sauté Aromatics & Tomatoes: Add minced garlic, slit green chilies, and chopped tomatoes to the hot ghee. Sauté for 3-4 minutes until tomatoes soften and garlic turns fragrant and golden.",
      "Combine & Simmer: Pour the sizzling garlic-spice tadka directly into the cooked dal pot. Stir gently over low heat for 2 minutes so all aromatic ghee flavors infuse into the lentils.",
      "Serve with Warm Naan: Warm garlic butter naan breads in a skillet until fluffy with golden char marks. Ladle steaming hot Dal Tadka into bowls, top with fresh cilantro, and serve immediately."
    ],
    nutrition: { calories: 420, protein: 18, carbs: 62, fat: 12 },
  },

  "vegetable-biryani-with-cucumber-raita": {
    recipeName: "Vegetable Biryani with Cucumber Raita",
    cookingTime: 30,
    difficulty: "Medium",
    servings: 3,
    ingredients: [
      "1.5 cups aged long-grain basmati rice",
      "1 cup mixed diced vegetables (carrots, green peas, potatoes)",
      "1/2 cup plain whisked yogurt",
      "Whole biryani spices (1 bay leaf, 2 green cardamoms, 3 cloves)",
      "1 large onion, thinly sliced and fried golden",
      "1/2 English cucumber, grated",
      "Fresh mint & cilantro leaves"
    ],
    steps: [
      "Parboil Basmati Rice: Soak basmati rice for 20 minutes. Boil 6 cups water with whole cardamom, cloves, and bay leaf. Cook soaked rice for 6-7 minutes until 70% tender, then drain and set aside.",
      "Sauté Spiced Vegetables: Heat 2 tbsp ghee in a heavy pot (handi). Add mixed diced vegetables, yogurt, 1 tsp biryani masala powder, and salt. Cook over medium heat for 8-10 minutes until tender.",
      "Layer Dum Biryani: Lower heat to minimum. Spread sautéed vegetables evenly at the bottom of the pot. Layer parboiled rice on top, scattering golden fried onions, fresh mint, and chopped cilantro.",
      "Dum Steam Seal: Cover pot tightly with a lid or foil. Steam on ultra-low heat for 12-15 minutes, allowing rice grains to absorb all aromatic vegetable steam and spices.",
      "Prepare Raita & Serve: Grate cucumber into cold whisked yogurt seasoned with roasted cumin and salt. Gently fluff Biryani layers with a fork and serve hot with chilled cucumber raita."
    ],
    nutrition: { calories: 440, protein: 14, carbs: 68, fat: 12 },
  },

  "spicy-garlic-butter-egg-fried-rice": {
    recipeName: "Spicy Garlic Butter Egg Fried Rice",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "2 cups cooked & chilled basmati rice",
      "3 large eggs, lightly beaten",
      "4 cloves garlic, minced",
      "2 tbsp butter",
      "1 tbsp soy sauce",
      "1 tsp sriracha or chili oil",
      "2 spring onions, chopped",
      "Salt and freshly cracked black pepper"
    ],
    steps: [
      "Sauté Garlic: Melt 1 tbsp butter in a wok over medium-high heat. Add minced garlic and sauté for 1 minute until fragrant.",
      "Scramble Eggs: Push garlic to side. Pour in beaten eggs and scramble softly for 1-2 minutes until just cooked.",
      "Add Cold Rice: Add remaining butter and cold rice. Break up rice clumps with spatula.",
      "Stir-Fry & Season: Drizzle soy sauce and sriracha. Stir-fry on high heat for 3-4 minutes until rice is hot and evenly seasoned.",
      "Garnish & Serve: Garnish with spring onions, season with salt and pepper, and serve hot."
    ],
    nutrition: { calories: 420, protein: 16, carbs: 52, fat: 16 }
  },
  "creative-cooked-rice-rescue-stir-fry": {
    recipeName: "Creative Cooked Rice Rescue Stir-Fry",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "2 cups day-old cooked basmati or jasmine rice (chilled)",
      "1 cup leftover roast chicken or cooked protein, shredded",
      "3 cloves garlic, finely minced",
      "1/2 cup mixed diced vegetables (carrots, green peas, bell peppers)",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil or vegetable oil",
      "1 tsp sriracha or chili oil",
      "2 spring onions, finely chopped",
      "Salt and freshly ground black pepper to taste"
    ],
    steps: [
      "Prep Ingredients: Shred leftover roast chicken into uniform bite-sized pieces. Gently break up cold day-old cooked rice with your fingers to ensure grains separate easily during frying.",
      "Heat Oil & Sauté Garlic: Heat 1 tbsp sesame oil in a large wok or non-stick skillet over high heat. Add 3 cloves of finely minced garlic and stir-fry for 30–45 seconds until golden and fragrant.",
      "Sear Protein & Vegetables: Add shredded roast chicken and mixed diced vegetables to the hot wok. Stir-fry vigorously for 2 minutes until heated through and lightly seared.",
      "Toss Rice & Drizzle Sauces: Add cold cooked rice into the skillet. Drizzle 2 tbsp soy sauce and 1 tsp sriracha evenly over the rice. Stir-fry on high heat for 3–4 minutes, tossing continuously until rice grains are steaming hot and evenly glazed.",
      "Garnish & Serve: Remove from heat, season with black pepper, top with freshly chopped spring onions, and serve hot."
    ],
    nutrition: { calories: 410, protein: 24, carbs: 48, fat: 12 },
  },
  "community-1": {
    recipeName: "Authentic Creamy Carbonara ala Roma",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "200g (7 oz) Spaghetti or Bucatini pasta",
      "100g (3.5 oz) Guanciale or thick-cut pancetta, diced",
      "3 large fresh egg yolks + 1 whole egg",
      "50g (1.8 oz) Pecorino Romano cheese, finely grated",
      "2 tsp coarsely cracked black pepper",
      "Sea salt for pasta water"
    ],
    steps: [
      "Boil Pasta: Bring a large pot of salted water to a rolling boil. Cook spaghetti for 8–9 minutes until al dente. Reserve 1/2 cup of starchy pasta water before draining.",
      "Crisp Guanciale: In a cold wide skillet, add diced guanciale. Turn heat to medium and render fat for 6–7 minutes until crispy and golden brown. Turn off heat.",
      "Whisk Carbonara Cream: In a medium bowl, whisk together egg yolks, whole egg, grated Pecorino Romano, and generous cracked black pepper until a thick paste forms.",
      "Toss & Emulsify (Off Heat): Transfer hot drained pasta into the skillet with rendered guanciale. Pour in egg-cheese mixture along with 3 tbsp reserved hot pasta water. Toss rapidly off heat for 2 minutes so eggs gently cook from residual heat into a silky, glossy sauce.",
      "Garnish & Serve: Plate immediately, top with crispy guanciale, extra Pecorino Romano, and cracked black pepper."
    ],
    nutrition: { calories: 580, protein: 26, carbs: 64, fat: 24 }
  },
  "authentic-creamy-carbonara-ala-roma": {
    recipeName: "Authentic Creamy Carbonara ala Roma",
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "200g (7 oz) Spaghetti or Bucatini pasta",
      "100g (3.5 oz) Guanciale or thick-cut pancetta, diced",
      "3 large fresh egg yolks + 1 whole egg",
      "50g (1.8 oz) Pecorino Romano cheese, finely grated",
      "2 tsp coarsely cracked black pepper",
      "Sea salt for pasta water"
    ],
    steps: [
      "Boil Pasta: Bring a large pot of salted water to a rolling boil. Cook spaghetti for 8–9 minutes until al dente. Reserve 1/2 cup of starchy pasta water before draining.",
      "Crisp Guanciale: In a cold wide skillet, add diced guanciale. Turn heat to medium and render fat for 6–7 minutes until crispy and golden brown. Turn off heat.",
      "Whisk Carbonara Cream: In a medium bowl, whisk together egg yolks, whole egg, grated Pecorino Romano, and generous cracked black pepper until a thick paste forms.",
      "Toss & Emulsify (Off Heat): Transfer hot drained pasta into the skillet with rendered guanciale. Pour in egg-cheese mixture along with 3 tbsp reserved hot pasta water. Toss rapidly off heat for 2 minutes so eggs gently cook from residual heat into a silky, glossy sauce.",
      "Garnish & Serve: Plate immediately, top with crispy guanciale, extra Pecorino Romano, and cracked black pepper."
    ],
    nutrition: { calories: 580, protein: 26, carbs: 64, fat: 24 }
  },
  "community-2": {
    recipeName: "Homestyle Shahi Paneer Butter Masala",
    cookingTime: 30,
    difficulty: "Medium",
    servings: 3,
    ingredients: [
      "250g (8.8 oz) Fresh Paneer, cubed",
      "4 ripe tomatoes, 1 onion, 2 green chilies",
      "15 whole cashews (soaked in warm water for 15 mins)",
      "2 tbsp butter & 1 tbsp ghee",
      "1 tbsp ginger-garlic paste",
      "1 tsp kasoori methi (crushed dried fenugreek leaves)",
      "1/4 cup heavy cream",
      "1/2 tsp turmeric, 1 tsp Kashmiri red chili powder, 1 tsp garam masala",
      "Salt to taste & fresh cilantro"
    ],
    steps: [
      "Make Shahi Gravy Base: Boil onions, tomatoes, green chilies, and soaked cashews in 1 cup water for 10 minutes until soft. Allow to cool, then blend into a smooth velvet puree.",
      "Sauté Aromatics & Spices: Melt 1 tbsp ghee and 1 tbsp butter in a handi or pan over medium heat. Sauté ginger-garlic paste for 1 minute until fragrant, then stir in Kashmiri chili powder, turmeric, and salt.",
      "Simmer Velvet Sauce: Pour in the blended tomato-cashew puree. Cover and simmer over medium-low heat for 8–10 minutes until oil separates from the edges.",
      "Add Paneer & Cream: Stir in heavy cream, garam masala, crushed kasoori methi, and paneer cubes. Simmer gently for 3–4 minutes over low heat so paneer absorbs the gravy without breaking.",
      "Plate & Garnish: Top with a drizzle of heavy cream, a dab of butter, and fresh cilantro. Serve hot with garlic naan or basmati rice."
    ],
    nutrition: { calories: 490, protein: 20, carbs: 22, fat: 38 }
  },
  "homestyle-shahi-paneer-butter-masala": {
    recipeName: "Homestyle Shahi Paneer Butter Masala",
    cookingTime: 30,
    difficulty: "Medium",
    servings: 3,
    ingredients: [
      "250g (8.8 oz) Fresh Paneer, cubed",
      "4 ripe tomatoes, 1 onion, 2 green chilies",
      "15 whole cashews (soaked in warm water for 15 mins)",
      "2 tbsp butter & 1 tbsp ghee",
      "1 tbsp ginger-garlic paste",
      "1 tsp kasoori methi (crushed dried fenugreek leaves)",
      "1/4 cup heavy cream",
      "1/2 tsp turmeric, 1 tsp Kashmiri red chili powder, 1 tsp garam masala",
      "Salt to taste & fresh cilantro"
    ],
    steps: [
      "Make Shahi Gravy Base: Boil onions, tomatoes, green chilies, and soaked cashews in 1 cup water for 10 minutes until soft. Allow to cool, then blend into a smooth velvet puree.",
      "Sauté Aromatics & Spices: Melt 1 tbsp ghee and 1 tbsp butter in a handi or pan over medium heat. Sauté ginger-garlic paste for 1 minute until fragrant, then stir in Kashmiri chili powder, turmeric, and salt.",
      "Simmer Velvet Sauce: Pour in the blended tomato-cashew puree. Cover and simmer over medium-low heat for 8–10 minutes until oil separates from the edges.",
      "Add Paneer & Cream: Stir in heavy cream, garam masala, crushed kasoori methi, and paneer cubes. Simmer gently for 3–4 minutes over low heat so paneer absorbs the gravy without breaking.",
      "Plate & Garnish: Top with a drizzle of heavy cream, a dab of butter, and fresh cilantro. Serve hot with garlic naan or basmati rice."
    ],
    nutrition: { calories: 490, protein: 20, carbs: 22, fat: 38 }
  },
  "community-3": {
    recipeName: "Crispy Birria Tacos with Consomé Dip",
    cookingTime: 45,
    difficulty: "Medium",
    servings: 3,
    ingredients: [
      "400g (14 oz) Tender Shredded Beef Birria",
      "1.5 cups rich Birria beef consomé (broth)",
      "6 yellow corn tortillas",
      "1.5 cups Oaxaca or Chihuahua cheese, shredded",
      "1/2 white onion, finely diced",
      "1/2 cup fresh cilantro, chopped",
      "1 lime, cut into wedges",
      "1 tbsp cooking oil for skillet"
    ],
    steps: [
      "Heat Consomé & Skillet: Warm the rich beef birria consomé in a saucepan over low heat. Heat a cast-iron skillet or griddle over medium-high heat.",
      "Dip Tortillas: Dip each corn tortilla into the top layer of shimmering red oil on the warm consomé so tortillas are lightly coated.",
      "Sear & Layer Cheese: Place dipped tortillas onto the hot skillet. Layer each tortilla generously with shredded cheese and shredded beef birria.",
      "Fold & Crisp Tacos: Fold tortillas in half into taco shapes. Press down with a spatula and fry for 2–3 minutes per side until the corn shell is deeply golden brown, crispy, and cheese is melted.",
      "Plate with Consomé Dip: Ladle hot consomé broth into individual dipping bowls, topped with diced white onion and cilantro. Serve crispy tacos with consomé dip and lime wedges."
    ],
    nutrition: { calories: 590, protein: 38, carbs: 42, fat: 28 }
  },
  "crispy-birria-tacos-with-consome-dip": {
    recipeName: "Crispy Birria Tacos with Consomé Dip",
    cookingTime: 45,
    difficulty: "Medium",
    servings: 3,
    ingredients: [
      "400g (14 oz) Tender Shredded Beef Birria",
      "1.5 cups rich Birria beef consomé (broth)",
      "6 yellow corn tortillas",
      "1.5 cups Oaxaca or Chihuahua cheese, shredded",
      "1/2 white onion, finely diced",
      "1/2 cup fresh cilantro, chopped",
      "1 lime, cut into wedges",
      "1 tbsp cooking oil for skillet"
    ],
    steps: [
      "Heat Consomé & Skillet: Warm the rich beef birria consomé in a saucepan over low heat. Heat a cast-iron skillet or griddle over medium-high heat.",
      "Dip Tortillas: Dip each corn tortilla into the top layer of shimmering red oil on the warm consomé so tortillas are lightly coated.",
      "Sear & Layer Cheese: Place dipped tortillas onto the hot skillet. Layer each tortilla generously with shredded cheese and shredded beef birria.",
      "Fold & Crisp Tacos: Fold tortillas in half into taco shapes. Press down with a spatula and fry for 2–3 minutes per side until the corn shell is deeply golden brown, crispy, and cheese is melted.",
      "Plate with Consomé Dip: Ladle hot consomé broth into individual dipping bowls, topped with diced white onion and cilantro. Serve crispy tacos with consomé dip and lime wedges."
    ],
    nutrition: { calories: 590, protein: 38, carbs: 42, fat: 28 }
  },
  "community-4": {
    recipeName: "Thai Spicy Basil Stir-fry (Pad Krapow)",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "300g (10.5 oz) Ground Chicken or Pork",
      "1 cup fresh Thai Holy Basil (or Italian Sweet Basil) leaves",
      "5 cloves garlic & 3 Thai birdseye chilies, pounded into paste",
      "1 tbsp oyster sauce",
      "1 tbsp soy sauce & 1/2 tsp dark soy sauce",
      "1 tsp fish sauce & 1 tsp sugar",
      "2 tbsp oil for high-heat wok frying",
      "2 large eggs (for crispy Thai fried eggs)",
      "Steamed jasmine rice for serving"
    ],
    steps: [
      "Fry Crispy Thai Egg: Heat 2 tbsp oil in a wok over high heat until smoking. Crack in eggs one at a time and spoon hot oil over top until edges are crispy and brown with a runny yolk. Drain and set aside.",
      "Sauté Chili-Garlic Paste: In the hot wok, sauté pounded garlic and birdseye chilies for 30 seconds until intensely fragrant and spicy.",
      "Sear Ground Meat: Add ground chicken into the wok. Break up meat with a spatula and stir-fry vigorously on high heat for 3 minutes until cooked through.",
      "Add Sauces & Basil: Drizzle oyster sauce, soy sauce, dark soy sauce, fish sauce, and sugar. Stir-fry for 1 minute, then turn off heat and toss in fresh holy basil leaves until just wilted.",
      "Serve Hot: Heap spicy Pad Krapow over warm steamed jasmine rice, top with the crispy fried egg, and serve with sliced cucumber."
    ],
    nutrition: { calories: 510, protein: 32, carbs: 46, fat: 20 }
  },
  "thai-spicy-basil-stir-fry-pad-krapow": {
    recipeName: "Thai Spicy Basil Stir-fry (Pad Krapow)",
    cookingTime: 15,
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      "300g (10.5 oz) Ground Chicken or Pork",
      "1 cup fresh Thai Holy Basil (or Italian Sweet Basil) leaves",
      "5 cloves garlic & 3 Thai birdseye chilies, pounded into paste",
      "1 tbsp oyster sauce",
      "1 tbsp soy sauce & 1/2 tsp dark soy sauce",
      "1 tsp fish sauce & 1 tsp sugar",
      "2 tbsp oil for high-heat wok frying",
      "2 large eggs (for crispy Thai fried eggs)",
      "Steamed jasmine rice for serving"
    ],
    steps: [
      "Fry Crispy Thai Egg: Heat 2 tbsp oil in a wok over high heat until smoking. Crack in eggs one at a time and spoon hot oil over top until edges are crispy and brown with a runny yolk. Drain and set aside.",
      "Sauté Chili-Garlic Paste: In the hot wok, sauté pounded garlic and birdseye chilies for 30 seconds until intensely fragrant and spicy.",
      "Sear Ground Meat: Add ground chicken into the wok. Break up meat with a spatula and stir-fry vigorously on high heat for 3 minutes until cooked through.",
      "Add Sauces & Basil: Drizzle oyster sauce, soy sauce, dark soy sauce, fish sauce, and sugar. Stir-fry for 1 minute, then turn off heat and toss in fresh holy basil leaves until just wilted.",
      "Serve Hot: Heap spicy Pad Krapow over warm steamed jasmine rice, top with the crispy fried egg, and serve with sliced cucumber."
    ],
    nutrition: { calories: 510, protein: 32, carbs: 46, fat: 20 }
  }
};

export function normalizeSlugKey(str) {
  if (!str) return "";
  return decodeURIComponent(str)
    .toLowerCase()
    .replace(/%26/g, "")
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateDetailedFallbackRecipe(title) {
  const cleanTitle = title || "Chef Special Dish";
  const titleLower = cleanTitle.toLowerCase();

  let ingredients = [];
  let steps = [];

  if (titleLower.includes("sattu")) {
    ingredients = [
      "1/2 cup Sattu (Roasted Gram Flour)",
      "2 cups Cooked Rice (mashed)",
      "1 small onion, finely diced",
      "1 green chili, finely minced",
      "1/2 tsp roasted cumin powder & 1/2 tsp chaat masala",
      "2 tbsp chopped fresh cilantro",
      "2 tbsp cooking oil for shallow frying",
      "Salt & freshly cracked black pepper"
    ];
    steps = [
      "Mash Rice Base: Place cooked rice in a mixing bowl and mash coarsely using your hands or a potato masher.",
      "Form Cutlet Dough: Add sattu (roasted gram flour), diced onion, minced green chili, cumin powder, chaat masala, cilantro, and salt. Knead thoroughly until sattu binds the mashed rice into a soft, non-sticky dough.",
      "Shape Patties: Divide mixture into 6 equal portions and shape into 1/2-inch thick round tikki patties.",
      "Shallow Fry: Heat 2 tbsp oil in a non-stick skillet over medium heat. Shallow fry tikkis for 3–4 minutes per side until deeply golden brown and crispy.",
      "Serve Hot: Serve piping hot with mint chutney, tomato ketchup, or a warm cup of chai."
    ];
  } else if (titleLower.includes("rice") || titleLower.includes("stir fry") || titleLower.includes("stir-fry")) {
    ingredients = [
      "2 cups day-old cooked basmati or jasmine rice (chilled)",
      "1 cup leftover cooked protein (shredded chicken, tofu, or beef)",
      "1/2 cup mixed diced vegetables (carrots, green peas, bell peppers)",
      "3 cloves garlic, finely minced",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "2 spring onions, finely chopped",
      "Salt and cracked black pepper to taste"
    ];
    steps = [
      "Prep & Break Up Rice: Measure out 2 cups of day-old cooked rice, gently breaking up cold clumps with your fingers so grains separate easily.",
      "Heat Wok & Sauté Garlic: Heat 1 tbsp sesame oil in a large skillet or wok over medium-high heat. Sauté 3 minced garlic cloves for 1 minute until fragrant.",
      "Sear Protein & Vegetables: Add shredded cooked protein and mixed vegetables into the pan. Stir-fry for 2–3 minutes until sizzling.",
      "Toss Rice & Soy Sauce: Add cold rice to the wok. Drizzle 2 tbsp soy sauce evenly over the top and stir-fry on high heat for 3–4 minutes until steam rises and rice is glazed.",
      "Garnish & Serve: Turn off heat, toss in fresh spring onions and cracked black pepper, and serve hot."
    ];
  } else if (titleLower.includes("curry") || titleLower.includes("masala") || titleLower.includes("dal")) {
    ingredients = [
      "1.5 cups pre-cooked main ingredients or mixed vegetables",
      "1 cup tomato puree or rich coconut milk",
      "1 medium onion, finely diced",
      "3 cloves garlic & 1 inch ginger, minced",
      "1 tbsp ghee or cooking oil",
      "1 tsp garam masala, 1/2 tsp turmeric & 1/2 tsp cumin powder",
      "Fresh cilantro leaves for garnish",
      "Salt and black pepper to taste"
    ];
    steps = [
      "Sauté Onion & Ginger-Garlic: Heat 1 tbsp ghee in a deep pan over medium heat. Sauté diced onion, minced garlic, and ginger for 5 minutes until soft and golden brown.",
      "Bloom Spices: Stir in garam masala, turmeric, cumin, and 1/2 tsp salt. Toast spices in hot oil for 45 seconds until aromatic.",
      "Build Gravy Base: Pour in tomato puree or coconut milk. Simmer gently over medium-low heat for 6–8 minutes until sauce thickens.",
      "Fold in Ingredients & Simmer: Add your main ingredients into the simmering gravy. Simmer over low heat for 5 minutes to meld flavors.",
      "Plate & Garnish: Ladle hot curry into bowls, top with freshly chopped cilantro, and serve warm."
    ];
  } else if (titleLower.includes("bread") && (titleLower.includes("pasta") || titleLower.includes("noodle"))) {
    ingredients = [
      "2 cups cooked pasta or noodles",
      "4 slices stale bread or leftover roti (cubed)",
      "1 cup marinara or tomato masala sauce",
      "1/2 cup shredded mozzarella or parmesan cheese",
      "3 cloves garlic, minced",
      "2 tbsp olive oil or butter",
      "1 tsp Italian herbs & black pepper"
    ];
    steps = [
      "Crisp Garlic Bread: Cut stale bread or roti into 1/2-inch cubes. Heat 1 tbsp oil in a skillet, sauté minced garlic for 30 seconds, then toss in bread cubes for 3 minutes until crunchy. Set aside.",
      "Warm & Sauce Pasta: In the same skillet, pour marinara sauce and add cooked pasta. Simmer for 3 minutes over medium heat until pasta is piping hot and glazed.",
      "Top with Bread & Cheese: Scatter garlic crispy bread cubes over the cooked pasta, top with shredded cheese, and cover skillet for 2 minutes until cheese melts.",
      "Serve Hot: Serve immediately directly from the skillet featuring both cooked pasta and bread."
    ];
  } else if (titleLower.includes("pasta") || titleLower.includes("noodle") || titleLower.includes("spaghetti")) {
    ingredients = [
      "8 oz (220g) pasta or noodles, cooked al dente",
      "1 cup sliced mushrooms or mixed bell peppers",
      "3 cloves garlic, finely sliced",
      "2 tbsp olive oil or butter",
      "1/4 cup heavy cream or grated parmesan cheese",
      "1 tsp dried oregano or fresh basil leaves",
      "Salt and black pepper to taste"
    ];
    steps = [
      "Cook & Drain Pasta: Bring a salted pot of water to boil and cook pasta until al dente. Reserve 1/2 cup pasta cooking water and drain.",
      "Sauté Garlic & Veggies: Heat 2 tbsp olive oil or butter in a skillet over medium heat. Sauté sliced garlic and vegetables for 4 minutes until tender.",
      "Toss Pasta & Sauce: Add cooked pasta to the skillet and pour in heavy cream or parmesan along with a splash of reserved pasta water.",
      "Simmer & Emulsify: Toss continuously for 2 minutes over low heat until sauce coats every strand of pasta smoothly.",
      "Garnish & Serve: Garnish with fresh basil or oregano, season with cracked black pepper, and serve hot."
    ];
  } else {
    ingredients = [
      "2 cups pre-cooked or prepared main ingredients",
      "1 medium onion, diced",
      "3 cloves garlic, minced",
      "2 tbsp extra virgin olive oil or butter",
      "1 tsp dried herbs (thyme or oregano)",
      "Salt and freshly ground black pepper to taste"
    ];
    steps = [
      "Gather & Prep: Measure out pre-cooked ingredients, finely dice 1 onion, and mince 3 cloves of garlic.",
      "Sauté Aromatics: Melt oil or butter in a wide pan over medium heat. Add onion and garlic, cooking for 3–4 minutes until translucent.",
      "Cook Main Dish: Add primary ingredients to the pan. Cook over medium-high heat for 6–8 minutes, stirring regularly until hot.",
      "Season & Glaze: Sprinkle with dried herbs, sea salt, and black pepper. Stir for another 2 minutes to coat ingredients evenly.",
      "Plate & Serve: Transfer hot meal to serving plates and serve immediately."
    ];
  }

  return {
    recipeName: cleanTitle,
    cookingTime: 20,
    difficulty: "Easy",
    servings: 2,
    ingredients,
    steps,
    nutrition: { calories: 420, protein: 20, carbs: 48, fat: 14 }
  };
}

export function resolveRecipeFromSlug(rawId) {
  if (!rawId) return RECIPE_DATABASE["spicy-garlic-butter-egg-fried-rice"];

  const decoded = decodeURIComponent(rawId).trim();
  const normalizedKey = normalizeSlugKey(rawId);

  // 1. Direct key match in RECIPE_DATABASE
  if (RECIPE_DATABASE[rawId]) return RECIPE_DATABASE[rawId];
  if (RECIPE_DATABASE[decoded]) return RECIPE_DATABASE[decoded];
  if (RECIPE_DATABASE[normalizedKey]) return RECIPE_DATABASE[normalizedKey];

  // 2. Normalized search in RECIPE_DATABASE
  for (const [key, item] of Object.entries(RECIPE_DATABASE)) {
    const dbNorm = normalizeSlugKey(key);
    if (dbNorm === normalizedKey || dbNorm.includes(normalizedKey) || normalizedKey.includes(dbNorm)) {
      return item;
    }
  }

  // 3. Search in client localStorage (recipes generated or saved previously)
  if (typeof window !== "undefined") {
    try {
      const saved = JSON.parse(localStorage.getItem("saved_recipes") || "[]");
      const generated = JSON.parse(localStorage.getItem("generated_recipes") || "[]");
      const allLocal = [...saved, ...generated];

      const match = allLocal.find((r) => {
        if (!r.recipeName) return false;
        const rNorm = normalizeSlugKey(r.recipeName);
        return rNorm === normalizedKey || rNorm.includes(normalizedKey) || normalizedKey.includes(rNorm);
      });

      if (match) return match;
    } catch (e) {}
  }

  // 4. Fallback detailed formatting
  const title = decoded
    .replace(/%26/g, "&")
    .split(/[-_\s]+/)
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : ""))
    .join(" ")
    .trim();

  return generateDetailedFallbackRecipe(title);
}

export function getCanonicalIngredientName(ingredientStr) {
  if (!ingredientStr) return "";

  const lower = ingredientStr.toLowerCase();

  // 1. Core Oils & Fats
  if (lower.includes("olive oil")) return "Olive Oil";
  if (lower.includes("sesame oil")) return "Sesame Oil";
  if (lower.includes("chili oil")) return "Chili Oil";
  if (lower.includes("oil")) return "Cooking Oil";
  if (lower.includes("butter")) return "Butter";
  if (lower.includes("ghee")) return "Ghee";

  // 2. Dairy & Eggs
  if (lower.includes("egg")) return "Eggs";
  if (lower.includes("greek yogurt") || lower.includes("yogurt")) return "Greek Yogurt";
  if (lower.includes("milk")) return "Milk (Almond/Dairy)";
  if (lower.includes("heavy cream") || lower.includes("cream")) return "Heavy Cream";
  if (lower.includes("feta")) return "Feta Cheese";
  if (lower.includes("mozzarella")) return "Mozzarella Cheese";
  if (lower.includes("parmesan")) return "Parmesan Cheese";
  if (lower.includes("provolone")) return "Provolone Cheese";
  if (lower.includes("swiss") || lower.includes("cheddar") || lower.includes("cheese")) return "Cheese";

  // 3. Fresh Produce & Herbs
  if (lower.includes("garlic")) return "Garlic";
  if (lower.includes("lemon")) return "Fresh Lemons";
  if (lower.includes("lime")) return "Fresh Limes";
  if (lower.includes("avocado")) return "Avocados";
  if (lower.includes("spinach")) return "Fresh Spinach";
  if (lower.includes("mushroom")) return "Mushrooms";
  if (lower.includes("broccoli")) return "Broccoli";
  if (lower.includes("zucchini")) return "Zucchini";
  if (lower.includes("cucumber")) return "Cucumber";
  if (lower.includes("tomato")) return "Tomatoes";
  if (lower.includes("red onion") || lower.includes("yellow onion") || lower.includes("onion")) return "Onions";
  if (lower.includes("scallions") || lower.includes("spring onion")) return "Spring Onions";
  if (lower.includes("cilantro")) return "Fresh Cilantro";
  if (lower.includes("parsley")) return "Fresh Parsley";
  if (lower.includes("basil")) return "Fresh Basil";
  if (lower.includes("mint")) return "Fresh Mint";
  if (lower.includes("dill")) return "Fresh Dill";
  if (lower.includes("microgreens")) return "Microgreens";
  if (lower.includes("sweet potato")) return "Sweet Potatoes";
  if (lower.includes("potato")) return "Potatoes";
  if (lower.includes("bell pepper") || lower.includes("pepper") && !lower.includes("black pepper") && !lower.includes("chili") && !lower.includes("paprika")) return "Bell Peppers";
  if (lower.includes("celery")) return "Celery";
  if (lower.includes("carrot")) return "Carrots";
  if (lower.includes("asparagus")) return "Asparagus";
  if (lower.includes("lettuce")) return "Lettuce";
  if (lower.includes("berries") || lower.includes("blueberry") || lower.includes("strawberry") || lower.includes("raspberry")) return "Mixed Berries";
  if (lower.includes("banana")) return "Bananas";

  // 4. Proteins
  if (lower.includes("chicken")) return "Chicken Breasts";
  if (lower.includes("salmon")) return "Salmon Fillets";
  if (lower.includes("cod")) return "Cod Fillets";
  if (lower.includes("turkey")) return "Smoked Turkey";
  if (lower.includes("tofu")) return "Firm Tofu";
  if (lower.includes("paneer")) return "Paneer";
  if (lower.includes("beef") || lower.includes("steak") || lower.includes("sirloin")) return "Sirloin Beef";

  // 5. Staples & Grains
  if (lower.includes("bread") || lower.includes("sourdough")) return "Artisan Bread";
  if (lower.includes("tortilla") || lower.includes("wrap")) return "Tortillas";
  if (lower.includes("pizza crust") || lower.includes("pizza")) return "Pizza Crust";
  if (lower.includes("basmati rice") || lower.includes("jasmine rice") || lower.includes("brown rice") || lower.includes("rice")) return "Rice (Basmati/Brown)";
  if (lower.includes("quinoa")) return "Quinoa";
  if (lower.includes("oats") || lower.includes("oatmeal")) return "Rolled Oats";
  if (lower.includes("pasta") || lower.includes("fettuccine") || lower.includes("penne")) return "Pasta";
  if (lower.includes("black bean")) return "Black Beans";
  if (lower.includes("chickpea") || lower.includes("garbanzo")) return "Chickpeas";
  if (lower.includes("lentils")) return "Lentils";
  if (lower.includes("corn")) return "Sweet Corn";
  if (lower.includes("chia")) return "Chia Seeds";
  if (lower.includes("almond")) return "Sliced Almonds";
  if (lower.includes("walnut")) return "Walnuts";
  if (lower.includes("granola")) return "Granola";
  if (lower.includes("pumpkin seed")) return "Pumpkin Seeds";
  if (lower.includes("coconut")) return "Coconut Flakes";
  if (lower.includes("flour")) return "Whole Wheat Flour";

  // 6. Spices & Condiments
  if (lower.includes("soy sauce")) return "Soy Sauce";
  if (lower.includes("sriracha")) return "Sriracha Hot Sauce";
  if (lower.includes("balsamic")) return "Balsamic Glaze";
  if (lower.includes("honey")) return "Raw Honey";
  if (lower.includes("maple syrup") || lower.includes("syrup")) return "Maple Syrup";
  if (lower.includes("hummus")) return "Hummus";
  if (lower.includes("mayo")) return "Light Mayo";
  if (lower.includes("dijon") || lower.includes("mustard")) return "Mustard";
  if (lower.includes("tahini")) return "Tahini";
  if (lower.includes("vinegar")) return "Red Wine Vinegar";
  if (lower.includes("curry paste")) return "Curry Paste";
  if (lower.includes("coconut milk")) return "Coconut Milk";
  if (lower.includes("broth")) return "Vegetable Broth";
  if (lower.includes("baking powder")) return "Baking Powder";
  if (lower.includes("vanilla")) return "Vanilla Extract";
  if (lower.includes("sugar")) return "Sugar";

  // Spices
  if (lower.includes("salt") && lower.includes("pepper")) return "Salt & Black Pepper";
  if (lower.includes("salt")) return "Sea Salt";
  if (lower.includes("black pepper")) return "Black Pepper";
  if (lower.includes("chili flakes") || lower.includes("red chili")) return "Red Chili Flakes";
  if (lower.includes("cumin")) return "Ground Cumin";
  if (lower.includes("paprika")) return "Smoked Paprika";
  if (lower.includes("turmeric")) return "Ground Turmeric";
  if (lower.includes("garam masala")) return "Garam Masala";
  if (lower.includes("oregano")) return "Dried Oregano";
  if (lower.includes("thyme")) return "Dried Thyme";
  if (lower.includes("asafoetida") || lower.includes("hing")) return "Asafoetida (Hing)";
  if (lower.includes("bay leaf")) return "Bay Leaves";
  if (lower.includes("cardamom")) return "Cardamom";
  if (lower.includes("cloves")) return "Whole Cloves";
  if (lower.includes("biryani masala")) return "Biryani Masala";

  return cleanIngredientName(ingredientStr);
}

export function cleanIngredientName(ingredientStr) {
  if (!ingredientStr) return "";

  let cleaned = ingredientStr
    // Remove parens e.g. (15 oz), (16 oz), (juiced & zested), (6 oz each)
    .replace(/\([^)]*\)/g, "")
    // Remove trailing prep descriptors after comma: , rinsed & drained, , finely minced, , sliced into rounds, etc.
    .replace(/,\s*(rinsed|drained|pitted|peeled|diced|minced|sliced|julienned|cubed|pressed|cooked|cooled|trimmed|halved|slit|crumbled|chopped|scrambled|thoroughly|softened|melted|fluffed|cooled).*$/i, "")
    // Remove leading numbers, fractions & units (e.g. 1/2 cup, 2 tbsp, 1 can, 200g, 15 oz, 1 lb, 6 oz, 2 large, 1 medium, 3 cloves)
    .replace(/^[\d\/\.\s-]+(g|oz|lb|lbs|kg|ml)?\s*/i, "")
    // Remove leading measurement terms & common prep adjectives:
    .replace(/^(cup|cups|tbsp|tsp|can|cans|head|bunch|slice|slices|clove|cloves|pinch|pinch of|small|medium|large|ripe|fresh|raw|frozen|skinless|boneless|cooked|cooled|pressed|minced|diced|sliced|julienned|cubed|crumbled|grated|shredded|chopped)\s+/gi, "")
    .replace(/^(cup|cups|tbsp|tsp|can|cans|head|bunch|slice|slices|clove|cloves|pinch|pinch of|small|medium|large|ripe|fresh|raw|frozen|skinless|boneless|cooked|cooled|pressed|minced|diced|sliced|julienned|cubed|crumbled|grated|shredded|chopped)\s+/gi, "")
    .replace(/^(cup|cups|tbsp|tsp|can|cans|head|bunch|slice|slices|clove|cloves|pinch|pinch of|small|medium|large|ripe|fresh|raw|frozen|skinless|boneless|cooked|cooled|pressed|minced|diced|sliced|julienned|cubed|crumbled|grated|shredded|chopped)\s+/gi, "")
    .replace(/^of\s+/i, "")
    .trim();

  // Clean trailing punctuation
  cleaned = cleaned.replace(/[,.&-]+$/, "").trim();

  if (cleaned.length > 0) {
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  return cleaned || ingredientStr;
}

export function categorizeIngredient(ingredientStr) {
  const lower = ingredientStr.toLowerCase();
  
  if (
    lower.includes("avocado") || lower.includes("spinach") || lower.includes("mushroom") ||
    lower.includes("broccoli") || lower.includes("zucchini") || lower.includes("lemon") ||
    lower.includes("lime") || lower.includes("cucumber") || lower.includes("tomato") ||
    lower.includes("garlic") || lower.includes("onion") || lower.includes("cilantro") ||
    lower.includes("parsley") || lower.includes("sweet potato") || lower.includes("bell pepper") ||
    lower.includes("celery") || lower.includes("carrot") || lower.includes("berries") ||
    lower.includes("banana") || lower.includes("lettuce") || lower.includes("herb") ||
    lower.includes("scallions") || lower.includes("spring onion") || lower.includes("dill") || lower.includes("asparagus")
  ) {
    return "Produce";
  }

  if (
    lower.includes("egg") || lower.includes("butter") || lower.includes("milk") ||
    lower.includes("cream") || lower.includes("yogurt") || lower.includes("feta") ||
    lower.includes("mozzarella") || lower.includes("parmesan") || lower.includes("provolone") ||
    lower.includes("cheese") || lower.includes("ghee")
  ) {
    return "Dairy";
  }

  if (
    lower.includes("chicken") || lower.includes("salmon") || lower.includes("cod") ||
    lower.includes("turkey") || lower.includes("tofu") || lower.includes("paneer") ||
    lower.includes("steak") || lower.includes("beef") || lower.includes("meat") || lower.includes("fish")
  ) {
    return "Proteins";
  }

  if (
    lower.includes("oil") || lower.includes("sauce") || lower.includes("sriracha") ||
    lower.includes("vinegar") || lower.includes("glaze") || lower.includes("honey") ||
    lower.includes("syrup") || lower.includes("cumin") || lower.includes("paprika") ||
    lower.includes("turmeric") || lower.includes("garam masala") || lower.includes("oregano") ||
    lower.includes("thyme") || lower.includes("chili") || lower.includes("salt") ||
    lower.includes("pepper") || lower.includes("vanilla") || lower.includes("curry paste") || lower.includes("tahini")
  ) {
    return "Spices & Condiments";
  }

  return "Staples & Grains";
}

/**
 * Extracts and aggregates all ingredients across a 7-day active meal plan,
 * removing measurement quantities and consolidating repeats into single unique items.
 */
export function extractGroceryListFromPlan(activePlan) {
  if (!activePlan || typeof activePlan !== "object" || Object.keys(activePlan).length === 0) {
    return [];
  }

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const canonicalIngredientsSet = new Set();

  days.forEach((day) => {
    const dayData = activePlan[day];
    if (!dayData) return;

    ["Breakfast", "Lunch", "Dinner"].forEach((mealType) => {
      const meal = dayData[mealType];
      if (!meal) return;

      const mealName = typeof meal === "object" ? meal.name : meal;
      if (!mealName) return;

      const recipeObj = resolveRecipeFromSlug(mealName);
      if (recipeObj && Array.isArray(recipeObj.ingredients)) {
        recipeObj.ingredients.forEach((ing) => {
          const canonicalName = getCanonicalIngredientName(ing);
          if (canonicalName && canonicalName.length > 1) {
            canonicalIngredientsSet.add(canonicalName);
          }
        });
      }
    });
  });

  const rawList = Array.from(canonicalIngredientsSet);

  // Group & assign categories and estimated prices
  const result = rawList.map((itemStr) => {
    const cat = categorizeIngredient(itemStr);
    
    // Estimate a reasonable price based on category
    let estPrice = 2.99;
    if (cat === "Proteins") estPrice = 6.49;
    if (cat === "Produce") estPrice = 2.49;
    if (cat === "Dairy") estPrice = 3.99;
    if (cat === "Spices & Condiments") estPrice = 2.99;
    if (cat === "Staples & Grains") estPrice = 3.49;

    return {
      name: itemStr,
      category: cat,
      estPrice,
    };
  });

  return result;
}
