import { Users, UserCheck, ShieldCheck, CheckCircle2 } from "lucide-react";

interface StatsProps {
  totalEmployees: number;
  activeEmployees: number;
  totalAdmins: number;
  profileStatus?: string;
}

export function StatsCard({
  totalEmployees,
  activeEmployees,
  totalAdmins,
  profileStatus = "Verified / Active",
}: StatsProps) {
  const cards = [
    {
      title: "Total Employees",
      value: totalEmployees,
      label: "Registered workforce members",
      badge: "+12% this month",
      icon: Users,
      accent: "from-blue-600 to-indigo-600",
      bgBadge: "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300",
      iconBg: "bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Active Employees",
      value: activeEmployees,
      label: "In good organizational standing",
      badge: "100% Active",
      icon: UserCheck,
      accent: "from-emerald-600 to-teal-600",
      bgBadge: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300",
      iconBg: "bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Administrators",
      value: totalAdmins,
      label: "Elevated access controllers",
      badge: "Role Protected",
      icon: ShieldCheck,
      accent: "from-purple-600 to-indigo-600",
      bgBadge: "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300",
      iconBg: "bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400",
    },
    {
      title: "My Profile Status",
      value: profileStatus,
      label: "Supabase authenticated session",
      badge: "RLS Secured",
      icon: CheckCircle2,
      accent: "from-[#0a1128] to-blue-700",
      bgBadge: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
      iconBg: "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.07)] transition-all flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {card.title}
              </span>
              <div
                className={`w-10 h-10 rounded-2xl ${card.iconBg} flex items-center justify-center transition-transform group-hover:scale-110`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0a1128] dark:text-white tracking-tight mb-1">
                {card.value}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                {card.label}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${card.bgBadge}`}
              >
                {card.badge}
              </span>
              <span className="text-[10px] text-slate-400">Live</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
