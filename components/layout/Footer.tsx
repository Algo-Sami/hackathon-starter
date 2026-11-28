"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, CheckCircle2, ShieldCheck, Layers, Cpu, Users } from "lucide-react";
import { siteConfig } from "@/config/site";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const pathname = usePathname();

  // Hide on dashboard workspace, employee portal routes, and auth pages
  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/employees") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/search") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/quick-login") ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password"
  ) {
    return null;
  }

  return (
    <footer className="w-full bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 mt-auto">
      <div className="site-container max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand & Overview */}
          <div className="space-y-4 md:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="EMPLOYEE HUB Home"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 flex items-center justify-center text-white font-extrabold text-sm shadow-xs group-hover:scale-105 transition-transform">
                <span>E</span>
              </div>
              <div className="flex flex-col text-start">
                <span className="font-extrabold text-base tracking-tight text-[#0a1128] dark:text-white leading-tight font-sans">
                  EMPLOYEE HUB
                </span>
                <span className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase">
                  EMPLOYEE MANAGEMENT SYSTEM
                </span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[460px]">
              Modern employee management portal designed for high-performance organizations. Streamline personnel profiles, enforce role-based access, and empower your workplace.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Enterprise Ready
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5" />
                Role-Based Security (RLS)
              </span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a1128] dark:text-white">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/#home" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                  Employee Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                  Register Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Architecture Stack */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0a1128] dark:text-white">
              Technology Stack
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
              <li className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Next.js App Router & TypeScript</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Supabase SSR Authentication</span>
              </li>
              <li className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Tailwind CSS & Lucide Icons</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Bilingual English & Urdu</span>
              </li>
              <li className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Speech-to-Text & Audio Synthesis</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {COPYRIGHT_YEAR} EMPLOYEE HUB. All rights reserved.
          </p>
          <p className="text-slate-400">
            Smart. Simple. Efficient. Enterprise Workforce Management.
          </p>
        </div>
      </div>
    </footer>
  );
}
