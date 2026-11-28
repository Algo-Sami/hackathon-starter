"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Bell,
  ChevronDown,
  User,
  Shield,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

interface TopbarProps {
  title?: string;
  userName: string;
  userEmail: string;
  userRole: string;
  avatarUrl?: string | null;
  employeeId?: string;
}

export function Topbar({
  title = "Dashboard",
  userName,
  userEmail,
  userRole,
  avatarUrl,
  employeeId = "1",
}: TopbarProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/search");
    }
  };

  const isAdmin =
    userRole.toLowerCase() === "admin" ||
    userRole.toLowerCase() === "administrator";

  return (
    <header className="h-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      {/* Title & Search Bar */}
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <h1 className="text-xl font-bold tracking-tight text-[#0a1128] dark:text-white hidden sm:block">
          {title}
        </h1>

        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employees by name, role or ID..."
            className="w-full text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl pl-9 pr-4 py-2.5 text-[#0a1128] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </form>
      </div>

      {/* Right Controls: Notifications, Language, Profile */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Language Switcher */}
        <div className="hidden md:block">
          <LanguageSwitcher size="sm" />
        </div>

        {/* Public Landing Link */}
        <Link
          href="/"
          className="text-xs text-slate-500 hover:text-[#0a1128] dark:hover:text-white hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span>Landing Page</span>
          <ExternalLink className="w-3 h-3" />
        </Link>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2.5 text-slate-500 hover:text-[#0a1128] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {/* Notifications Popover */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.12)] border border-slate-200 dark:border-slate-800 p-4 z-50 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-[#0a1128] dark:text-white">
                  Notifications
                </span>
                <span className="text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-600 px-2 py-0.5 rounded-full font-semibold">
                  2 New
                </span>
              </div>
              <div className="py-2 space-y-2">
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Welcome to Employee Hub
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Your authenticated session is active and secure.
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Directory Seeded
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    8 corporate employee profiles ready for competition testing.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Capsule with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700 cursor-pointer"
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={userName}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/20"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0a1128] to-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                {userName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="text-left hidden md:block">
              <div className="text-xs font-bold text-[#0a1128] dark:text-white leading-tight">
                {userName}
              </div>
              <div className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                {userRole}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </button>

          {/* User Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.12)] border border-slate-200 dark:border-slate-800 p-2 z-50 text-xs">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                <p className="font-bold text-[#0a1128] dark:text-white truncate">
                  {userName}
                </p>
                <p className="text-[11px] text-slate-500 truncate">{userEmail}</p>
                <span className="inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {userRole}
                </span>
              </div>

              <Link
                href={`/profile/${employeeId}`}
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>My Profile</span>
              </Link>

              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-blue-500" />
                  <span>Admin Panel</span>
                </Link>
              )}

              <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

              <form action={logoutAction}>
                <button
                  type="submit"
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer text-left font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
