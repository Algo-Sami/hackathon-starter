import Link from "next/link";
import {
  User,
  Mail,
  BadgeCheck,
  Building,
  Shield,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface ProfileCardProps {
  fullName: string;
  employeeId: string;
  email: string;
  username: string;
  department?: string;
  role: string;
  status?: string;
  avatarUrl?: string | null;
  numericId?: number | string;
}

export function ProfileCard({
  fullName,
  employeeId,
  email,
  username,
  department = "Engineering",
  role,
  status = "Active",
  avatarUrl,
  numericId = "1",
}: ProfileCardProps) {
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.05)] relative overflow-hidden flex flex-col justify-between">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-400/10 via-purple-400/5 to-transparent rounded-full blur-2xl pointer-events-none" />

      <div>
        {/* Card Header Tag */}
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>My Employee Profile</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-900/40">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {status}
          </span>
        </div>

        {/* Profile Avatar & Primary Info */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-blue-500/15 shadow-sm"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
              {fullName.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0a1128] dark:text-white tracking-tight">
              {fullName}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-2 mt-0.5">
              <span>@{username}</span>
              <span>•</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">{employeeId}</span>
            </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              Email Address
            </span>
            <div className="font-semibold text-slate-800 dark:text-slate-200 truncate flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{email}</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              Department
            </span>
            <div className="font-semibold text-slate-800 dark:text-slate-200 truncate flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{department}</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              Account Role
            </span>
            <div className="font-semibold text-[#0a1128] dark:text-white flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{role}</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              Access Scope
            </span>
            <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Standard Enterprise</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80">
        <Link
          href={`/profile/${numericId}`}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#0a1128] hover:bg-slate-900 shadow-[0_4px_16px_rgba(10,17,40,0.18)] hover:shadow-[0_6px_22px_rgba(10,17,40,0.25)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
        >
          <span>View Full Profile</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
