"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, LayoutDashboard, ArrowRight } from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { UserDropdown, type UserDropdownProps } from "@/components/auth/UserDropdown";

export interface NavbarProps {
  user?: UserDropdownProps | null;
}

export function Navbar({ user }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t, isRTL } = useTranslation();

  // Hide landing navbar on dashboard, employee portal routes, and auth pages
  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/employees") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/search") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/quick-login") ||
    pathname === "/register" ||
    pathname === "/login" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password"
  ) {
    return null;
  }

  const navLinks = [
    { href: "/#home", label: t("nav.home", "Home") },
    { href: "/#features", label: t("nav.features", "Features") },
    { href: "/#about", label: t("nav.about", "About") },
    { href: "/#contact", label: t("nav.contact", "Contact") },
  ];

  return (
    <nav className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 max-w-6xl mx-auto pointer-events-none">
      <div className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between pointer-events-auto transition-all">
        {/* Left: Brand Identity with Circular "E" Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none select-none"
          aria-label="EMPLOYEE HUB Home"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 flex items-center justify-center text-white font-extrabold text-base shadow-sm ring-2 ring-blue-500/20 group-hover:scale-105 transition-transform">
            <span>E</span>
          </div>
          <div className="flex flex-col text-start">
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-[#0a1128] dark:text-white leading-tight font-sans">
              EMPLOYEE HUB
            </span>
            <span className="text-[9px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
              EMPLOYEE MANAGEMENT SYSTEM
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100/70 dark:bg-slate-800/60 p-1 rounded-full border border-slate-200/50 dark:border-slate-700/50">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0a1128] dark:hover:text-white hover:bg-white dark:hover:bg-slate-700/70 rounded-full transition-all"
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <Link
              href="/dashboard"
              className="px-4 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-full transition-all flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </Link>
          )}
        </div>

        {/* Right: Actions, Language Switcher & Auth */}
        <div className="hidden md:flex items-center gap-2.5">
          <LanguageSwitcher size="sm" />

          {user ? (
            <UserDropdown
              email={user.email}
              fullName={user.fullName}
              avatarUrl={user.avatarUrl}
            />
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0a1128] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                {t("nav.login", "Login")}
              </Link>

              <Link
                href="/register"
                className="h-9 px-4.5 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#0a1128] hover:bg-slate-900 rounded-full shadow-[0_4px_14px_rgba(10,17,40,0.25)] hover:shadow-[0_6px_20px_rgba(10,17,40,0.35)] transition-all group"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400 group-hover:rotate-12 transition-transform" />
                <span>{t("nav.signup", "Get Started")}</span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher size="sm" />

          {user && (
            <UserDropdown
              email={user.email}
              fullName={user.fullName}
              avatarUrl={user.avatarUrl}
            />
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden mt-2 p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl pointer-events-auto animate-in fade-in slide-in-from-top-2 duration-150 ${
            isRTL ? "text-end" : "text-start"
          }`}
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-bold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-colors flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
            )}
          </div>

          {!user && (
            <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700"
              >
                {t("nav.login", "Login")}
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-xs font-bold text-white bg-[#0a1128] hover:bg-slate-900 rounded-full shadow-md flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>{t("nav.signup", "Get Started")}</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
