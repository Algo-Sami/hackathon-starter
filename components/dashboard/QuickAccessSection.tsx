import Link from "next/link";
import { User, Users, Search, ShieldCheck, ArrowUpRight } from "lucide-react";

interface QuickAccessSectionProps {
  userRole?: string;
  numericId?: number | string;
}

export function QuickAccessSection({
  userRole = "Employee",
  numericId = "1",
}: QuickAccessSectionProps) {
  const isAdmin =
    userRole.toLowerCase() === "admin" ||
    userRole.toLowerCase() === "administrator";

  const cards = [
    {
      title: "My Profile",
      description: "View your personal employee information.",
      href: `/profile/${numericId}`,
      icon: User,
      gradient: "from-blue-600 to-indigo-600",
      bgLight: "bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400",
      visible: true,
    },
    {
      title: "Employee Directory",
      description: "Browse employee records.",
      href: "/employees",
      icon: Users,
      gradient: "from-cyan-600 to-blue-600",
      bgLight: "bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400",
      visible: true,
    },
    {
      title: "Search Employees",
      description: "Find employees using the search functionality.",
      href: "/search",
      icon: Search,
      gradient: "from-indigo-600 to-purple-600",
      bgLight: "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400",
      visible: true,
    },
    {
      title: "Admin Panel",
      description: "Access administrative management features.",
      href: "/admin",
      icon: ShieldCheck,
      gradient: "from-[#0a1128] to-purple-800",
      bgLight: "bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400",
      badge: "Admin Only",
      visible: isAdmin, // Only displayed for administrator accounts in the normal interface
    },
  ];

  const visibleCards = cards.filter((c) => c.visible);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#0a1128] dark:text-white tracking-tight">
            Quick Access
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Rapid shortcuts to your most frequented employee tools.
          </p>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          visibleCards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        } gap-4`}
      >
        {visibleCards.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.07)] hover:border-blue-400/50 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-10 h-10 rounded-2xl ${item.bgLight} flex items-center justify-center transition-transform group-hover:scale-110`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-[#0a1128] dark:group-hover:text-white group-hover:bg-blue-50 transition-colors">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-sm text-[#0a1128] dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                <span>Access Feature</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
