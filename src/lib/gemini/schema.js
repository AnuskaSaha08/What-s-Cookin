import { SchemaType } from "@google/generative-ai";

// Standard JSON schema for all recipe outputs
export const recipeSchema = {
  type: SchemaType.OBJECT,
  properties: {
    recipeName: {
      type: SchemaType.STRING,
      description: "The name of the recipe",
    },
    cookingTime: {
      type: SchemaType.NUMBER,
      description: "Total cooking and preparation time in minutes",
    },
    difficulty: {
      type: SchemaType.STRING,
      description: "Difficulty level: Easy, Medium, or Hard",
    },
    servings: {
      type: SchemaType.NUMBER,
      description: "Number of servings the recipe yields",
    },
    ingredients: {
      type: SchemaType.ARRAY,
      description: "List of ingredients with quantities",
      items: {
        type: SchemaType.STRING,
      },
    },
    steps: {
      type: SchemaType.ARRAY,
      description: "Step-by-step cooking instructions",
      items: {
        type: SchemaType.STRING,
      },
    },
    nutrition: {
      type: SchemaType.OBJECT,
      description: "Estimated nutritional information per serving",
      properties: {
        calories: {
          type: SchemaType.NUMBER,
        },
        protein: {
          type: SchemaType.NUMBER,
          description: "Protein in grams",
        },
        carbs: {
          type: SchemaType.NUMBER,
          description: "Carbohydrates in grams",
        },
        fat: {
          type: SchemaType.NUMBER,
          description: "Fat in grams",
        },
      },
      required: ["calories", "protein", "carbs", "fat"],
    },
  },
  required: [
    "recipeName",
    "cookingTime",
    "difficulty",
    "servings",
    "ingredients",
    "steps",
    "nutrition",
  ],
};

// We can define other schemas here if needed (e.g., for meal plans, or shopping lists)

// Schema for returning multiple recipes in a single response
export const recipesArraySchema = {
  type: SchemaType.OBJECT,
  properties: {
    recipes: {
      type: SchemaType.ARRAY,
      description: "Array of recipe objects",
      items: recipeSchema,
    },
  },
  required: ["recipes"],
};

