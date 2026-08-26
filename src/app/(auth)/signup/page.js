"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { user, signOut, signUp, signInWithGoogle } = useAuth();
  const router = useRouter();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("Account created successfully! Redirecting to complete your profile...");
    setLoading(true);
    try {
      await signUp(email, password, name);
      router.push("/profile?notice=complete_profile");
    } catch (err) {
      setError(err.message || "Failed to create an account.");
      setSuccessMessage("");
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setSuccessMessage("Account created successfully! Redirecting to complete your profile...");
    try {
      await signInWithGoogle();
      router.push("/profile?notice=complete_profile");
    } catch (err) {
      setError(err.message || "Failed to sign up with Google.");
      setSuccessMessage("");
    }
  };

  if (user && !successMessage) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-6">
        <div className="w-full max-w-md bg-white border-2 border-dark rounded-2xl p-8 card-shadow text-center space-y-4">
          <div className="w-16 h-16 bg-brand-yellow border-2 border-dark rounded-2xl flex items-center justify-center text-3xl mx-auto btn-shadow-sm">
            👨‍🍳
          </div>
          <h2 className="text-2xl font-serif font-bold text-dark">You're Already Signed In!</h2>
          <p className="text-xs text-gray-500 font-medium">
            Logged in as <strong>{user.email || user.displayName}</strong>
          </p>
          <div className="pt-2 flex flex-col gap-3">
            <Link
              href="/profile"
              className="w-full py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all text-center"
            >
              Go to Profile & Preferences &rarr;
            </Link>
            <Link
              href="/dashboard"
              className="w-full py-3 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-white transition-all text-center"
            >
              Go to Dashboard
            </Link>
            <button
              onClick={signOut}
              className="text-xs font-bold text-red-500 hover:underline pt-2 cursor-pointer"
            >
              Sign Out of Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-md bg-white border-2 border-dark rounded-2xl p-8 card-shadow noise-bg">
        <h2 className="text-3xl font-serif font-bold mb-6 text-center">Join the Kitchen</h2>
        
        {successMessage && (
          <div className="bg-emerald-100 border-2 border-emerald-600 text-emerald-900 p-3 rounded-xl mb-6 text-xs font-extrabold flex items-center gap-2 animate-bounce">
            <span className="text-lg">🎉</span>
            <span>{successMessage}</span>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 rounded-lg mb-6 text-sm font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange btn-shadow-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange btn-shadow-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange btn-shadow-sm"
              required
              minLength={6}
            />
          </div>

          <Button type="submit" variant="dark" className="w-full mt-6" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </Button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-grow border-t-2 border-dark/20"></div>
          <span className="px-4 text-sm font-bold text-gray-400">OR</span>
          <div className="flex-grow border-t-2 border-dark/20"></div>
        </div>

        <Button onClick={handleGoogleSignIn} variant="secondary" className="w-full flex items-center justify-center gap-2">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Sign up with Google
        </Button>

        <p className="mt-8 text-center text-sm font-bold">
          Already have an account?{" "}
          <Link href="/login" className="text-brand-orange hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
