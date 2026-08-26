"use client";

import { useState } from "react";
import Link from "next/link";
import Badge from "@/components/ui/Badge";

const INITIAL_PENDING_RECIPES = [
  {
    id: "mod-101",
    recipeName: "Tuscan Garlic Butter Shrimp Skillet",
    author: "Elena Rostova",
    submittedAt: "10 mins ago",
    cuisine: "Italian",
    status: "pending",
  },
  {
    id: "mod-102",
    recipeName: "Slow-Cooked Mutton Rogan Josh",
    author: "Rohan Kapoor",
    submittedAt: "45 mins ago",
    cuisine: "Indian",
    status: "pending",
  },
  {
    id: "mod-103",
    recipeName: "Vegan Avocado Lime Cheesecake",
    author: "Chloe Bennett",
    submittedAt: "2 hours ago",
    cuisine: "Dessert",
    status: "pending",
  },
];

const INITIAL_USERS = [
  { uid: "u-1", name: "Marco Rossi", email: "marco@example.com", role: "Chef", status: "Active" },
  { uid: "u-2", name: "Ananya Sharma", email: "ananya@example.com", role: "Pro Chef", status: "Active" },
  { uid: "u-3", name: "Dev User", email: "dev@whatscookin.com", role: "Admin", status: "Active" },
  { uid: "u-4", name: "Spam Bot", email: "bot99@tempmail.com", role: "User", status: "Suspended" },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [pendingRecipes, setPendingRecipes] = useState(INITIAL_PENDING_RECIPES);
  const [users, setUsers] = useState(INITIAL_USERS);

  const handleApproveRecipe = (id) => {
    setPendingRecipes(pendingRecipes.filter((r) => r.id !== id));
  };

  const handleRejectRecipe = (id) => {
    setPendingRecipes(pendingRecipes.filter((r) => r.id !== id));
  };

  const handleToggleUserStatus = (uid) => {
    setUsers(
      users.map((u) =>
        u.uid === uid
          ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" }
          : u
      )
    );
  };

  return (
    <main className="min-h-screen relative pb-16">
      {/* Background Blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/15 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6 py-8 max-w-6xl space-y-8">
        {/* Header Banner */}
        <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-dark text-white border-2 border-dark rounded-xl flex items-center justify-center text-2xl btn-shadow-sm">
              🛡️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-dark">
                  Admin Command Center
                </h1>
                <span className="px-2.5 py-0.5 bg-brand-yellow text-dark border border-dark rounded-full text-[10px] font-extrabold">
                  System Admin
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Platform management, recipe moderation, analytics, and AI monitor
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="px-4 py-2 bg-cream border-2 border-dark rounded-xl text-xs font-bold hover:bg-gray-100 transition-colors"
          >
            &larr; Exit Admin
          </Link>
        </div>

        {/* Tab Selector Bar */}
        <div className="bg-white border-2 border-dark rounded-2xl p-2 card-shadow flex flex-wrap gap-2">
          {[
            { key: "overview", label: "📊 Overview", count: null },
            { key: "moderation", label: "🛡️ Recipe Moderation", count: pendingRecipes.length },
            { key: "users", label: "👥 User Management", count: users.length },
            { key: "analytics", label: "📈 Platform Analytics", count: null },
            { key: "ai", label: "🤖 AI Usage Monitor", count: null },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 min-w-[140px] px-4 py-2.5 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === tab.key
                  ? "bg-brand-orange text-white border-dark btn-shadow-sm"
                  : "bg-cream border-dark/20 text-dark hover:border-dark"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span className="px-2 py-0.2 bg-white text-dark rounded-full text-[10px] font-extrabold border border-dark/20">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow space-y-2">
                <span className="text-2xl">👥</span>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Users</p>
                <h3 className="text-3xl font-extrabold text-dark">1,420</h3>
                <span className="text-[10px] font-bold text-brand-green">↑ 12% this week</span>
              </div>

              <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow space-y-2">
                <span className="text-2xl">🍳</span>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Recipes Generated</p>
                <h3 className="text-3xl font-extrabold text-dark">8,740</h3>
                <span className="text-[10px] font-bold text-brand-green">↑ 24% this week</span>
              </div>

              <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow space-y-2">
                <span className="text-2xl">🛡️</span>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pending Approvals</p>
                <h3 className="text-3xl font-extrabold text-brand-orange">{pendingRecipes.length}</h3>
                <span className="text-[10px] font-bold text-gray-500">Requires review</span>
              </div>

              <div className="bg-white border-2 border-dark rounded-2xl p-5 card-shadow space-y-2">
                <span className="text-2xl">⚡</span>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">System Uptime</p>
                <h3 className="text-3xl font-extrabold text-brand-green">99.9%</h3>
                <span className="text-[10px] font-bold text-brand-green">Operational</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RECIPE MODERATION */}
        {activeTab === "moderation" && (
          <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-dark/10">
              <h3 className="text-lg font-serif font-bold">Pending Community Recipes</h3>
              <span className="text-xs font-bold text-gray-500">{pendingRecipes.length} awaiting review</span>
            </div>

            {pendingRecipes.length === 0 ? (
              <p className="text-xs font-bold text-gray-400 text-center py-8">
                All community recipes reviewed! Queue is clear. ✓
              </p>
            ) : (
              <div className="divide-y divide-dark/10">
                {pendingRecipes.map((r) => (
                  <div key={r.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-dark">{r.recipeName}</h4>
                        <Badge color="yellow">{r.cuisine}</Badge>
                      </div>
                      <p className="text-xs text-gray-500 font-medium mt-1">
                        Submitted by <strong>{r.author}</strong> &middot; {r.submittedAt}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleApproveRecipe(r.id)}
                        className="px-4 py-2 bg-brand-green text-dark border-2 border-dark rounded-xl text-xs font-bold btn-shadow-sm hover:bg-green-400 transition-all"
                      >
                        ✓ Approve
                      </button>
                      <button
                        onClick={() => handleRejectRecipe(r.id)}
                        className="px-4 py-2 bg-red-500 text-white border-2 border-dark rounded-xl text-xs font-bold btn-shadow-sm hover:bg-red-600 transition-all"
                      >
                        ✕ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: USER MANAGEMENT */}
        {activeTab === "users" && (
          <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-4">
            <div className="flex items-center justify-between pb-3 border-b-2 border-dark/10">
              <h3 className="text-lg font-serif font-bold">User Directory</h3>
              <span className="text-xs font-bold text-gray-500">{users.length} users registered</span>
            </div>

            <div className="divide-y divide-dark/10">
              {users.map((u) => (
                <div key={u.uid} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-cream border border-dark rounded-full flex items-center justify-center font-bold text-xs">
                      {u.name[0]}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-dark">{u.name}</p>
                      <p className="text-[10px] text-gray-400">{u.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold px-2.5 py-0.5 bg-cream border border-dark/20 rounded-full">
                      {u.role}
                    </span>
                    <button
                      onClick={() => handleToggleUserStatus(u.uid)}
                      className={`px-3 py-1 border border-dark rounded-lg text-xs font-bold transition-all ${
                        u.status === "Active"
                          ? "bg-brand-green/20 text-brand-green hover:bg-red-100 hover:text-red-600"
                          : "bg-red-500 text-white hover:bg-brand-green hover:text-dark"
                      }`}
                    >
                      {u.status}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ANALYTICS */}
        {activeTab === "analytics" && (
          <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-4">
            <h3 className="text-lg font-serif font-bold pb-3 border-b-2 border-dark/10">
              Feature Usage Popularity
            </h3>
            <div className="space-y-4">
              {[
                { feature: "AI Recipe Generator", pct: 45, color: "bg-brand-orange" },
                { feature: "7-Day Meal Planner", pct: 25, color: "bg-brand-yellow" },
                { feature: "Smart Grocery List", pct: 15, color: "bg-brand-green" },
                { feature: "Voice Chef Assistant", pct: 10, color: "bg-purple-400" },
                { feature: "Leftover Optimizer", pct: 5, color: "bg-amber-400" },
              ].map((item) => (
                <div key={item.feature} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{item.feature}</span>
                    <span>{item.pct}%</span>
                  </div>
                  <div className="h-3 bg-cream border-2 border-dark rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: AI USAGE MONITOR */}
        {activeTab === "ai" && (
          <div className="bg-white border-2 border-dark rounded-2xl p-6 card-shadow space-y-6">
            <h3 className="text-lg font-serif font-bold pb-3 border-b-2 border-dark/10">
              Gemini AI API Monitor
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-cream border-2 border-dark rounded-xl space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Total API Calls</p>
                <p className="text-2xl font-extrabold text-dark">12,450</p>
              </div>
              <div className="p-4 bg-cream border-2 border-dark rounded-xl space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Average Latency</p>
                <p className="text-2xl font-extrabold text-brand-orange">850 ms</p>
              </div>
              <div className="p-4 bg-cream border-2 border-dark rounded-xl space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Success Rate</p>
                <p className="text-2xl font-extrabold text-brand-green">99.4%</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
