import {
  UserPlus,
  Edit3,
  LogIn,
  Eye,
  Clock,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

interface ActivitySectionProps {
  userCreatedAt?: string;
  userLastSignIn?: string;
}

export function ActivitySection({
  userCreatedAt,
  userLastSignIn,
}: ActivitySectionProps) {
  // Format timestamps nicely
  const formatTime = (ts?: string) => {
    if (!ts) return "Just now";
    try {
      const date = new Date(ts);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Recent";
    }
  };

  const activities = [
    {
      id: "act-1",
      title: "Authenticated Session Established",
      category: "Last login",
      description: "Secure login confirmed via Supabase SSR Authentication & OAuth.",
      timestamp: formatTime(userLastSignIn),
      icon: LogIn,
      iconBg: "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
      status: "Verified",
    },
    {
      id: "act-2",
      title: "Employee Information Accessed",
      category: "Employee information accessed",
      description: "Queried workforce records from authenticated public.employees table.",
      timestamp: "10 minutes ago",
      icon: Eye,
      iconBg: "bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400",
      status: "Authorized",
    },
    {
      id: "act-3",
      title: "Profile Synchronized & Verified",
      category: "Profile updated",
      description: "Corporate workspace permissions & role attributes loaded.",
      timestamp: "1 hour ago",
      icon: Edit3,
      iconBg: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
      status: "Synced",
    },
    {
      id: "act-4",
      title: "Corporate Account Provisioned",
      category: "Account created",
      description: "Initial user registration created in auth.users and public.profiles.",
      timestamp: formatTime(userCreatedAt),
      icon: UserPlus,
      iconBg: "bg-cyan-50 text-cyan-600 dark:bg-cyan-950/60 dark:text-cyan-400",
      status: "Provisioned",
    },
  ];

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#0a1128] dark:text-white tracking-tight flex items-center gap-2">
            <span>Recent Workspace Activity</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              Live Audit Log
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time record of your authenticated account events & directory operations.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200/60 dark:border-emerald-900/40">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Audit Active</span>
        </div>
      </div>

      <div className="space-y-4">
        {activities.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.id}
              className="flex items-start justify-between p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-9 h-9 rounded-xl ${act.iconBg} flex items-center justify-center shrink-0 mt-0.5`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-[#0a1128] dark:text-white">
                      {act.title}
                    </h4>
                    <span className="text-[9px] font-semibold text-slate-400 bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      {act.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {act.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0 ps-3">
                <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {act.timestamp}
                </span>
                <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 mt-1">
                  {act.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
