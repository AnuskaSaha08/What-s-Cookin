import { db } from "@/lib/firebase/client";
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  getDocs,
  deleteDoc,
  serverTimestamp 
} from "firebase/firestore";

// Helper function to race Firestore calls with a fast fallback timeout
async function withTimeout(promise, timeoutMs = 2000) {
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("Firestore timeout")), timeoutMs);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timer));
}

/**
 * Get the user's profile document.
 */
export async function getUserProfile(uid) {
  if (!uid) return null;

  // 1. Try local storage cache first
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("user_profile_" + uid);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
  }

  // 2. Try Firestore with timeout fallback
  try {
    if (!db) return null;
    const docRef = doc(db, "users", uid);
    const docSnap = await withTimeout(getDoc(docRef), 1500);
    if (docSnap && docSnap.exists()) {
      const data = { id: docSnap.id, ...docSnap.data() };
      if (typeof window !== "undefined") {
        localStorage.setItem("user_profile_" + uid, JSON.stringify(data));
      }
      return data;
    }
  } catch (e) {
    console.warn("Firestore profile fetch notice (using local storage):", e?.message);
  }
  return null;
}

/**
 * Create or update the user's profile.
 */
export async function updateUserProfile(uid, data) {
  if (!uid) return;

  // 1. Always persist to localStorage immediately
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("user_profile_" + uid);
      const existing = stored ? JSON.parse(stored) : {};
      const updated = { ...existing, ...data, updatedAt: new Date().toISOString() };
      localStorage.setItem("user_profile_" + uid, JSON.stringify(updated));

      // Also update stored user displayName if included
      if (data.displayName) {
        const localUser = localStorage.getItem("whats_cookin_local_user");
        if (localUser) {
          const parsedUser = JSON.parse(localUser);
          parsedUser.displayName = data.displayName;
          localStorage.setItem("whats_cookin_local_user", JSON.stringify(parsedUser));
        }
      }
    } catch (e) {}
  }

  // 2. Sync to Firestore in background
  try {
    if (db) {
      const docRef = doc(db, "users", uid);
      await withTimeout(setDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      }, { merge: true }), 2000);
    }
  } catch (err) {
    console.warn("Firestore profile sync notice (saved locally):", err?.message);
  }
}

/**
 * Save a recipe to the user's savedRecipes subcollection.
 */
export async function saveRecipe(uid, recipeData) {
  if (!uid) throw new Error("UID is required");
  // If the recipe already has an ID (e.g., from community), use it. Otherwise, Firestore generates one.
  const recipeId = recipeData.id || recipeData.recipeId;
  
  const savedRecipesRef = collection(db, "users", uid, "savedRecipes");
  const docRef = recipeId ? doc(savedRecipesRef, recipeId) : doc(savedRecipesRef);
  
  await setDoc(docRef, {
    ...recipeData,
    savedAt: serverTimestamp()
  });
  
  return docRef.id;
}

/**
 * Get all saved recipes for a user.
 */
export async function getSavedRecipes(uid) {
  if (!uid) throw new Error("UID is required");
  const savedRecipesRef = collection(db, "users", uid, "savedRecipes");
  const snapshot = await getDocs(savedRecipesRef);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

/**
 * Remove a saved recipe.
 */
export async function removeSavedRecipe(uid, recipeId) {
  if (!uid || !recipeId) throw new Error("UID and Recipe ID are required");
  const docRef = doc(db, "users", uid, "savedRecipes", recipeId);
  await deleteDoc(docRef);
}

/**
 * Log a meal/calories to the user's daily log.
 * dateId should be 'YYYY-MM-DD'
 */
export async function logCalories(uid, dateId, mealData) {
  if (!uid || !dateId) throw new Error("UID and dateId are required");
  const docRef = doc(db, "users", uid, "calorieLog", dateId);
  const docSnap = await getDoc(docRef);
  
  const existingMeals = docSnap.exists() ? (docSnap.data().meals || []) : [];
  const updatedMeals = [...existingMeals, { ...mealData, loggedAt: new Date().toISOString() }];
  const totalCalories = updatedMeals.reduce((sum, m) => sum + (Number(m.calories) || 0), 0);

  await setDoc(docRef, {
    dateId,
    meals: updatedMeals,
    totalCalories,
    lastUpdated: serverTimestamp()
  }, { merge: true });

  return { dateId, meals: updatedMeals, totalCalories };
}

/**
 * Get calorie log entries for a user.
 */
export async function getCalorieLogs(uid) {
  if (!uid) throw new Error("UID is required");
  const logRef = collection(db, "users", uid, "calorieLog");
  const snapshot = await getDocs(logRef);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

/**
 * Get custom collections for a user.
 */
export async function getCollections(uid) {
  if (!uid) throw new Error("UID is required");
  const collectionsRef = collection(db, "users", uid, "collections");
  const snapshot = await getDocs(collectionsRef);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}

/**
 * Create a new custom collection.
 */
export async function createCollection(uid, name) {
  if (!uid || !name) throw new Error("UID and collection name are required");
  const colRef = collection(db, "users", uid, "collections");
  const docRef = doc(colRef);
  
  await setDoc(docRef, {
    name,
    createdAt: serverTimestamp()
  });

  return { id: docRef.id, name };
}

/**
 * Delete a custom collection.
 */
export async function deleteCollection(uid, collectionId) {
  if (!uid || !collectionId) throw new Error("UID and collectionId are required");
  const docRef = doc(db, "users", uid, "collections", collectionId);
  await deleteDoc(docRef);
}

/**
 * Save an active 7-day meal plan.
 */
export async function saveMealPlan(uid, planData) {
  if (!uid || !planData) throw new Error("UID and planData are required");
  const planRef = doc(db, "users", uid, "mealPlans", "activePlan");
  await setDoc(planRef, {
    ...planData,
    savedAt: serverTimestamp()
  });
}

/**
 * Get the active meal plan.
 */
export async function getActiveMealPlan(uid) {
  if (!uid) throw new Error("UID is required");
  const planRef = doc(db, "users", uid, "mealPlans", "activePlan");
  const snap = await getDoc(planRef);
  if (snap.exists()) {
    return snap.data();
  }
  return null;
}
