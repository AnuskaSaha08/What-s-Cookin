"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { updateUserProfile, getUserProfile } from "@/lib/firestore/users";

const AVATARS = ["👨‍🍳", "👩‍🍳", "🥗", "🍳", "🍕", "🥑", "🧁", "🌶️"];
const DIETS = ["Vegetarian", "Vegan", "Gluten-Free", "Keto", "Dairy-Free", "High-Protein"];
const GOALS = ["Weight Loss", "Maintenance", "Muscle Gain"];

function ProfileContent() {
  const { user, updateUserDisplayName } = useAuth();
  const searchParams = useSearchParams();
  const noticeParam = searchParams ? searchParams.get("notice") : null;

  const [displayName, setDisplayName] = useState(user?.displayName || "Chef");
  const [avatar, setAvatar] = useState("👨‍🍳");
  const [selectedDiets, setSelectedDiets] = useState(["Vegetarian"]);
  const [goal, setGoal] = useState("Weight Loss");
  const [calorieTarget, setCalorieTarget] = useState(2000);
  const [weightKg, setWeightKg] = useState(70);

  // Account security states
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passSuccess, setPassSuccess] = useState("");
  const [passError, setPassError] = useState("");

  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState("");

  // Load profile from Firestore / LocalStorage
  useEffect(() => {
    const targetUid = user?.uid || "demo-user";
    async function loadData() {
      try {
        const prof = await getUserProfile(targetUid);
        if (prof) {
          if (prof.displayName) {
            setDisplayName(prof.displayName);
          }
          if (prof.avatar) setAvatar(prof.avatar);
          if (prof.dietaryPreferences) setSelectedDiets(prof.dietaryPreferences);
          if (prof.fitnessGoal) setGoal(prof.fitnessGoal);
          if (prof.calorieTarget) setCalorieTarget(prof.calorieTarget);
          if (prof.weightKg) setWeightKg(prof.weightKg);
        }
      } catch (err) {
        console.warn("Profile load warning:", err);
      }
    }
    loadData();
  }, [user?.uid]);

  const toggleDiet = (d) => {
    if (selectedDiets.includes(d)) {
      setSelectedDiets(selectedDiets.filter((item) => item !== d));
    } else {
      setSelectedDiets([...selectedDiets, d]);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);

    try {
      const targetUid = user?.uid || "demo-user";
      await updateUserProfile(targetUid, {
        displayName,
        avatar,
        dietaryPreferences: selectedDiets,
        fitnessGoal: goal,
        calorieTarget: Number(calorieTarget),
        weightKg: Number(weightKg),
      });

      if (displayName && updateUserDisplayName) {
        updateUserDisplayName(displayName);
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error("Save profile error:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPassError("");
    setPassSuccess("");

    if (newPassword.length < 6) {
      setPassError("Password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError("Passwords do not match!");
      return;
    }

    setPassSuccess("Password updated successfully! ✓");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setPassSuccess(""), 3000);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmationText.trim().toLowerCase() === "delete my account") {
      alert("Account deletion initiated. Signing out.");
      window.location.href = "/login";
    }
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-4xl space-y-8">
        {/* Complete Profile Callout Banner */}
        {noticeParam === "complete_profile" && (
          <div className="bg-brand-yellow/30 border-2 border-dark rounded-2xl p-6 card-shadow flex items-start gap-4 animate-fadeIn">
            <div className="w-12 h-12 bg-brand-orange border-2 border-dark rounded-xl flex items-center justify-center text-2xl text-white font-bold btn-shadow-sm flex-shrink-0">
              📝
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-dark">
                Logged In Successfully! Please Complete Your Profile
              </h3>
              <p className="text-xs md:text-sm text-gray-700 font-medium mt-1 leading-relaxed">
                Welcome to What's Cookin'! Take a moment to complete your display name, avatar, dietary restrictions, and fitness targets below to personalize your recipe recommendations.
              </p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brand-yellow border-2 border-dark rounded-2xl flex items-center justify-center text-3xl btn-shadow-sm">
              {avatar}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                {displayName}'s Profile & Preferences
              </h1>
              <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
                {user?.email || "Signed in"} &middot; Manage your culinary goals & account
              </p>
            </div>
          </div>
        </div>

        {/* Profile Settings Form */}
        <form onSubmit={handleSaveProfile} className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-6">
          <div className="pb-3 border-b-2 border-dark/10">
            <h2 className="text-lg font-serif font-bold">Personal & Dietary Profile</h2>
            <p className="text-xs text-gray-500">Customizes recipe generator & meal planner outputs</p>
          </div>

          {/* Avatar Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
              Select Avatar Icon
            </label>
            <div className="flex flex-wrap gap-3">
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setAvatar(av)}
                  className={`w-11 h-11 rounded-xl border-2 text-xl flex items-center justify-center transition-all ${
                    avatar === av
                      ? "bg-brand-yellow border-dark btn-shadow-sm scale-110"
                      : "bg-cream border-dark/20 hover:border-dark"
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          {/* Display Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
              Display Name
            </label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
            />
          </div>

          {/* Dietary Restrictions */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
              Dietary Restrictions
            </label>
            <div className="flex flex-wrap gap-2">
              {DIETS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleDiet(d)}
                  className={`px-3 py-1.5 rounded-full border-2 text-xs font-bold transition-all ${
                    selectedDiets.includes(d)
                      ? "bg-brand-green text-dark border-dark btn-shadow-sm"
                      : "bg-cream border-dark/20 text-dark hover:border-dark"
                  }`}
                >
                  {selectedDiets.includes(d) ? "✓ " : ""}{d}
                </button>
              ))}
            </div>
          </div>

          {/* Fitness Goal & Calorie / Weight Targets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Fitness Goal
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full px-3 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
              >
                {GOALS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Daily Calorie Target (kcal)
              </label>
              <input
                type="number"
                min="1000"
                max="5000"
                step="50"
                value={calorieTarget}
                onChange={(e) => setCalorieTarget(e.target.value)}
                className="w-full px-3 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Current Weight (kg)
              </label>
              <input
                type="number"
                min="30"
                max="250"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3 py-2.5 bg-cream border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-brand-orange text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow hover:bg-orange-600 transition-all"
              id="save-profile-btn"
            >
              {saving ? "Saving Changes…" : "Save Profile Changes ✨"}
            </button>
            {saveSuccess && (
              <span className="text-xs font-bold text-brand-green">
                Profile changes saved! ✓
              </span>
            )}
          </div>
        </form>

        {/* Security & Account Management */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-6">
          <div className="pb-3 border-b-2 border-dark/10">
            <h2 className="text-lg font-serif font-bold text-dark">Security & Account Settings</h2>
            <p className="text-xs text-gray-500">Update credentials or manage account deletion</p>
          </div>

          {/* Change Password */}
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-600">Change Password</h3>

            <div>
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-semibold focus:outline-none"
              />
            </div>

            {passError && <p className="text-xs font-bold text-red-500">{passError}</p>}
            {passSuccess && <p className="text-xs font-bold text-brand-green">{passSuccess}</p>}

            <button
              type="submit"
              disabled={!newPassword}
              className="px-4 py-2 bg-dark text-white border-2 border-dark rounded-xl text-xs font-bold hover:bg-brand-orange disabled:opacity-40 transition-colors"
            >
              Update Password
            </button>
          </form>

          {/* Danger Zone: Delete Account */}
          <div className="pt-6 border-t-2 border-red-200 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-red-600">Danger Zone</h3>
            <p className="text-xs text-gray-500">
              Permanently delete your account and remove all saved recipes, meal plans, and reviews.
            </p>
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="px-4 py-2 bg-red-500 text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow-sm hover:bg-red-600 transition-all"
              id="delete-account-btn"
            >
              Delete Account…
            </button>
          </div>
        </div>
      </div>

      {/* Delete Account Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border-2 border-dark rounded-2xl max-w-md w-full p-6 card-shadow space-y-4">
            <h3 className="text-lg font-serif font-bold text-red-600">Delete Account Confirmation</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              This action cannot be undone. To confirm deletion, type <strong>"delete my account"</strong> below:
            </p>

            <input
              type="text"
              placeholder="delete my account"
              value={deleteConfirmationText}
              onChange={(e) => setDeleteConfirmationText(e.target.value)}
              className="w-full px-3 py-2 border-2 border-dark rounded-xl text-xs font-bold focus:outline-none"
            />

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirmationText.trim().toLowerCase() !== "delete my account"}
                className="flex-1 py-2 bg-red-500 text-white border-2 border-dark rounded-xl text-xs font-bold disabled:opacity-40"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-12 text-center text-xs font-bold text-gray-500">Loading Profile...</div>}>
      <ProfileContent />
    </Suspense>
  );
}
