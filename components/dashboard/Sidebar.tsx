"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Users,
  Search,
  ShieldAlert,
  Settings,
  LogOut,
  Sparkles,
  ChevronRight,
  FlaskConical,
} from "lucide-react";
import { logoutAction } from "@/app/actions/auth";

interface SidebarProps {
  userRole?: string;
  employeeId?: string;
}

export function Sidebar({ userRole = "Employee", employeeId = "1" }: SidebarProps) {
  const pathname = usePathname();
  const isAdmin =
    userRole.toLowerCase() === "admin" ||
    userRole.toLowerCase() === "administrator";

  const navigation = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: pathname === "/dashboard",
    },
    {
      name: "My Profile",
      href: `/profile/${employeeId}`,
      icon: User,
      active: pathname.startsWith("/profile"),
    },
    {
      name: "Employee Directory",
      href: "/employees",
      icon: Users,
      active: pathname === "/employees",
    },
    {
      name: "Search Employees",
      href: "/search",
      icon: Search,
      active: pathname === "/search",
    },
    ...(isAdmin
      ? [
          {
            name: "Admin Panel",
            href: "/admin",
            icon: ShieldAlert,
            active: pathname === "/admin",
            badge: "Admin",
          },
        ]
      : []),
    {
      name: "Security Labs (V1-V5)",
      href: "/quick-login",
      icon: FlaskConical,
      active: pathname === "/quick-login",
      badge: "V1-V5",
    },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 select-none min-h-screen">
      {/* Brand Header */}
      <div className="h-20 px-6 flex items-center border-b border-slate-200 dark:border-slate-800">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 flex items-center justify-center text-white font-extrabold text-sm shadow-xs group-hover:scale-105 transition-transform">
            <span>E</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm tracking-tight text-[#0a1128] dark:text-white leading-tight">
              EMPLOYEE HUB
            </span>
            <span className="text-[9px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              WORKFORCE PORTAL
            </span>
          </div>
        </Link>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Core Navigation
        </div>

        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                item.active
                  ? "bg-[#0a1128] text-white shadow-[0_4px_14px_rgba(10,17,40,0.18)]"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#0a1128] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    item.active
                      ? "text-blue-400"
                      : "text-slate-400 group-hover:text-[#0a1128] dark:group-hover:text-white"
                  }`}
                />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    item.active
                      ? "bg-blue-500/20 text-blue-200 border border-blue-400/30"
                      : "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-900"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        {/* Competition Tag Banner */}
        <div className="pt-6">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50/40 dark:from-slate-800/60 dark:to-slate-800/30 border border-blue-100 dark:border-slate-700/60 text-xs">
            <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 font-bold text-[11px] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visio Spark 2026</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
              Employee Hub Portal with verified RLS & intentional competition demonstration labs.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Navigation: Settings & Logout */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
        <Link
          href="/dashboard#settings"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#0a1128] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
        >
          <Settings className="w-4 h-4 text-slate-400" />
          <span>Workspace Settings</span>
        </Link>

        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer text-left"
          >
            <LogOut className="w-4 h-4 text-red-500" />
            <span>Sign Out</span>
          </button>
        </form>
      </div>
    </aside>
  );
}
