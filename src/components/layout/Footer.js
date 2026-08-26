import Link from "next/link";
import Badge from "@/components/ui/Badge";

export default function Footer() {
  return (
    <footer className="container mx-auto px-6 pt-16 pb-10">
      <div className="border-t-2 border-dark pt-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-orange border-2 border-dark rounded-md flex items-center justify-center btn-shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="16" height="16">
                  <path d="M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6v18Zm2 0V3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6Z" />
                </svg>
              </div>
              <span className="font-extrabold tracking-tight">What's Cookin'</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              AI-powered cooking assistant. Turn any ingredients into chef-level meals.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-sm mb-4 uppercase tracking-wide">Product</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#features" className="hover:text-brand-orange transition-colors">Features</Link></li>
              <li><Link href="#pricing" className="hover:text-brand-orange transition-colors">Pricing</Link></li>
              <li><Link href="#community" className="hover:text-brand-orange transition-colors">Community</Link></li>
              <li><Link href="#meal-planner" className="hover:text-brand-orange transition-colors">Meal Planner</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4 uppercase tracking-wide">Company</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#about" className="hover:text-brand-orange transition-colors">About</Link></li>
              <li><Link href="#blog" className="hover:text-brand-orange transition-colors">Blog</Link></li>
              <li><Link href="#careers" className="hover:text-brand-orange transition-colors">Careers</Link></li>
              <li><Link href="#contact" className="hover:text-brand-orange transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-4 uppercase tracking-wide">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#privacy" className="hover:text-brand-orange transition-colors">Privacy Policy</Link></li>
              <li><Link href="#terms" className="hover:text-brand-orange transition-colors">Terms of Service</Link></li>
              <li><Link href="#cookies" className="hover:text-brand-orange transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-dark/20">
          <p className="text-xs text-gray-500">© 2026 What's Cookin'. All rights reserved. Built with Gemini AI.</p>
          <div className="flex items-center gap-4">
            <Badge color="lightGreen">🤖 Powered by Gemini</Badge>
            <Badge color="lightOrange">🔥 Firebase</Badge>
            <Badge color="dark">▲ Vercel</Badge>
          </div>
        </div>
      </div>
    </footer>
  );
}
