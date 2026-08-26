import { db } from "@/lib/firebase/client";
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp 
} from "firebase/firestore";

/**
 * Create a new public community recipe.
 */
export async function createCommunityRecipe(recipeData) {
  const recipesRef = collection(db, "recipes");
  const docRef = await addDoc(recipesRef, {
    ...recipeData,
    createdAt: serverTimestamp(),
    reviewCount: 0,
    averageRating: 0
  });
  return docRef.id;
}

/**
 * Get a public community recipe by ID.
 */
export async function getRecipeById(recipeId) {
  if (!recipeId) throw new Error("Recipe ID is required");
  const docRef = doc(db, "recipes", recipeId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
}

/**
 * Get community recipes with optional filtering.
 */
export async function getCommunityRecipes(filters = {}) {
  const recipesRef = collection(db, "recipes");
  
  let q = query(recipesRef, orderBy("createdAt", "desc"), limit(20));
  
  // Example filters, requires composite indexes in firestore.indexes.json
  if (filters.cuisine && filters.dietType) {
    q = query(
      recipesRef, 
      where("cuisine", "==", filters.cuisine),
      where("dietType", "==", filters.dietType),
      orderBy("createdAt", "desc"), 
      limit(20)
    );
  } else if (filters.cuisine) {
    q = query(recipesRef, where("cuisine", "==", filters.cuisine), orderBy("createdAt", "desc"), limit(20));
  } else if (filters.dietType) {
    q = query(recipesRef, where("dietType", "==", filters.dietType), orderBy("createdAt", "desc"), limit(20));
  }

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}
