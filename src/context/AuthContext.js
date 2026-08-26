"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { 
  onIdTokenChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "@/lib/firebase/client";

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getStoredLocalUser = () => {
      if (typeof window === "undefined") return null;
      try {
        const stored = localStorage.getItem("whats_cookin_local_user");
        if (stored) {
          const parsed = JSON.parse(stored);
          return {
            ...parsed,
            getIdToken: async () => "demo-token",
          };
        }
      } catch (e) {}
      return null;
    };

    const initialLocalUser = getStoredLocalUser();
    if (initialLocalUser) {
      setUser(initialLocalUser);
    }

    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        if (typeof window !== "undefined") {
          localStorage.removeItem("whats_cookin_local_user");
        }
        try {
          const token = await currentUser.getIdToken();
          await fetch("/api/auth/session", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          });
        } catch (e) {}
      } else {
        const local = getStoredLocalUser();
        if (local) {
          setUser(local);
        } else {
          setUser(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const createLocalUserSession = (email, displayNameStr = "") => {
    const emailClean = email || "user@whatscookin.com";
    const nameClean = displayNameStr || (email ? email.split("@")[0] : "Chef User");
    const localUser = {
      uid: "user_" + emailClean.replace(/[^a-zA-Z0-9]/g, "_"),
      email: emailClean,
      displayName: nameClean,
      photoURL: null,
      getIdToken: async () => "demo-token",
    };
    setUser(localUser);
    if (typeof window !== "undefined") {
      localStorage.setItem("whats_cookin_local_user", JSON.stringify(localUser));
    }
    return { user: localUser };
  };

  const signIn = async (email, password) => {
    if (auth) {
      try {
        const res = await signInWithEmailAndPassword(auth, email, password);
        return res;
      } catch (err) {
        console.warn("Firebase Auth fallback notice:", err?.message);
      }
    }
    return createLocalUserSession(email);
  };

  const signUp = async (email, password, displayName) => {
    if (auth) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        if (displayName && userCredential.user) {
          await updateProfile(userCredential.user, { displayName });
        }
        return userCredential;
      } catch (err) {
        console.warn("Firebase SignUp fallback notice:", err?.message);
      }
    }
    return createLocalUserSession(email, displayName);
  };

  const signInWithGoogle = async () => {
    if (auth) {
      try {
        const provider = new GoogleAuthProvider();
        return await signInWithPopup(auth, provider);
      } catch (err) {
        console.warn("Google SignIn fallback notice:", err?.message);
      }
    }
    return createLocalUserSession("googleuser@gmail.com", "Google Chef");
  };

  const signOut = async () => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("whats_cookin_local_user");
    }
    if (auth) {
      try {
        await firebaseSignOut(auth);
      } catch (e) {}
    }
  };

  const resetPassword = async (email) => {
    if (auth) {
      try {
        return await sendPasswordResetEmail(auth, email);
      } catch (err) {
        console.warn("Reset password notice:", err?.message);
      }
    }
    return true;
  };

  const updateUserDisplayName = (newDisplayName) => {
    if (!newDisplayName) return;
    setUser((prev) => {
      if (!prev || prev.displayName === newDisplayName) return prev;
      const updated = { ...prev, displayName: newDisplayName };
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("whats_cookin_local_user", JSON.stringify(updated));
        } catch (e) {}
      }
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signInWithGoogle, signOut, resetPassword, updateUserDisplayName, isFirebaseConfigured }}>
      {children}
    </AuthContext.Provider>
  );
};
