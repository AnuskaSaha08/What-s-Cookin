"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";
import VoiceInputButton from "@/components/voice/VoiceInputButton";
import VoiceChefAssistantModal from "@/components/voice/VoiceChefAssistantModal";

const ALL_NAV_ITEMS = [
  { href: "/generate", label: "Generator" },
  { href: "/meal-planner", label: "Meal Planner" },
  { href: "/grocery-list", label: "Grocery List" },
  { href: "/leftovers", label: "Leftovers ♻️" },
  { href: "/community", label: "Community 👥" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile 👤" },
  { href: "/dashboard", label: "Dashboard", requiresAuth: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = ALL_NAV_ITEMS.filter((item) => {
    if (item.requiresAuth) {
      return !!user;
    }
    return true;
  });

  return (
    <>
      <header className="w-full sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b-2 border-dark/10 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="What's Cookin Homepage">
            <div className="w-8 h-8 bg-brand-orange border-2 border-dark rounded-md flex items-center justify-center btn-shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16" height="16">
                <path d="M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6v18Zm2 0V3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6Z" />
              </svg>
            </div>
            <span className="text-lg md:text-xl font-extrabold tracking-tight">What's Cookin'</span>
          </Link>

          {/* Desktop & Tablet Nav Links */}
          <div className="hidden md:flex items-center gap-1.5 font-bold text-[11px] xl:text-xs uppercase tracking-wider flex-wrap">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? "bg-brand-orange text-white border-2 border-dark btn-shadow-sm font-extrabold"
                      : "text-dark/80 hover:text-brand-orange hover:bg-white/80 border-2 border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Voice Chef, Auth CTAs & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* Voice Chef Trigger Button */}
            <VoiceInputButton
              isListening={false}
              onClick={() => setIsVoiceOpen(true)}
            />

            {!user ? (
              <Link
                href="/login"
                className={`hidden sm:inline-block font-bold text-xs transition-colors cursor-pointer ${
                  pathname === "/login" || pathname === "/signup"
                    ? "text-brand-orange font-extrabold underline underline-offset-4 decoration-2"
                    : "text-dark/80 hover:text-brand-orange"
                }`}
              >
                Sign In
              </Link>
            ) : (
              <Link
                href="/profile"
                className="hidden sm:inline-block font-bold text-xs text-brand-orange hover:underline cursor-pointer"
              >
                {user.displayName ? `Hi, ${user.displayName.split(" ")[0]}` : "My Account"}
              </Link>
            )}

            <Button href="/generate" variant="dark" size="sm" className="hidden sm:inline-flex cursor-pointer">
              Cook Now &rarr;
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-9 h-9 bg-cream border-2 border-dark rounded-xl flex items-center justify-center font-bold text-lg hover:bg-brand-orange hover:text-white transition-all cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden px-6 pt-2 pb-4 border-t border-dark/10 flex flex-col space-y-2 font-bold text-xs uppercase tracking-wider bg-cream animate-fadeIn">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? "bg-brand-orange text-white border-2 border-dark font-extrabold btn-shadow-sm"
                      : "hover:bg-white hover:text-brand-orange"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Voice Chef Assistant Modal */}
      <VoiceChefAssistantModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
      />
    </>
  );
}
