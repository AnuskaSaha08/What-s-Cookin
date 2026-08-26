"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      await resetPassword(email);
      setMessage("Check your inbox for further instructions.");
    } catch (err) {
      setError(err.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-md bg-white border-2 border-dark rounded-2xl p-8 card-shadow noise-bg">
        <h2 className="text-3xl font-serif font-bold mb-2 text-center">Reset Password</h2>
        <p className="text-center text-sm text-gray-500 mb-6 font-medium">
          Enter your email and we'll send you a link to reset your password.
        </p>
        
        {error && (
          <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 rounded-lg mb-6 text-sm font-bold">
            {error}
          </div>
        )}
        
        {message && (
          <div className="bg-green-100 border-2 border-green-500 text-green-700 p-3 rounded-lg mb-6 text-sm font-bold">
            {message}
          </div>
        )}

        <form onSubmit={handleReset} className="space-y-4">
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

          <Button type="submit" variant="dark" className="w-full mt-6" disabled={loading}>
            {loading ? "Sending..." : "Reset Password"}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm font-bold">
          <Link href="/login" className="text-brand-orange hover:underline">
            &larr; Back to Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
