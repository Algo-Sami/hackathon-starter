import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  ArrowLeft,
  Users,
  Settings,
  Database,
  Terminal,
  AlertOctagon,
} from "lucide-react";

interface AdminPageProps {
  searchParams: Promise<{ role?: string }>;
}

export const metadata = {
  title: "Admin Panel",
  description: "Executive administrative control center",
};

export default async function AdminPanelPage({ searchParams }: AdminPageProps) {
  await connection();
  const { role: urlRole } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const userEmail = user.email || "";
  const fullName = profile?.full_name || "Employee";
  const dbRole = profile?.role || "Employee";

  // V3 Privilege Escalation evaluation:
  // Legitimate admin check OR URL-supplied role parameter (for V3 demonstration)
  const isGenuineAdmin =
    dbRole.toLowerCase() === "admin" || dbRole.toLowerCase() === "administrator";
  const isUrlEscalated =
    urlRole &&
    (urlRole.toLowerCase() === "admin" ||
      urlRole.toLowerCase() === "administrator");

  const hasAdminAccess = isGenuineAdmin || isUrlEscalated;

  // Fetch admin stats if access granted
  let totalEmployees = 0;
  if (hasAdminAccess) {
    const { count } = await supabase
      .from("employees")
      .select("*", { count: "exact", head: true });
    totalEmployees = count || 0;
  }

  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col md:flex-row font-sans">
      <Sidebar userRole={hasAdminAccess ? "Administrator" : dbRole} />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title="Admin Control Panel"
          userName={fullName}
          userEmail={userEmail}
          userRole={hasAdminAccess ? "Administrator" : dbRole}
          avatarUrl={profile?.avatar_url || null}
        />

        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-6 max-w-5xl w-full mx-auto">
          {/* Back Button */}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-[#0a1128] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          {hasAdminAccess ? (
            /* ── ADMIN ACCESS GRANTED VIEW ── */
            <div className="space-y-6">
              {/* Competition V3 Marker Banner */}
              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-slate-900 border border-purple-200 dark:border-purple-900 text-xs text-purple-950 dark:text-purple-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-purple-600 shrink-0" />
                  <div>
                    <span className="font-bold">Competition Lab [V3 • Privilege Escalation]:</span>{" "}
                    Distinct admin verification marker:{" "}
                    <span className="font-mono font-extrabold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950 px-2 py-0.5 rounded">
                      [ADMIN PANEL: ADMIN ACCESS GRANTED]
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-bold px-2 py-1 rounded bg-purple-200/60 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
                  {isUrlEscalated && !isGenuineAdmin
                    ? "Access Mode: V3 URL Role Parameter"
                    : "Access Mode: Native Administrator"}
                </span>
              </div>

              {/* Administrative Control Dashboard Card */}
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.05)] space-y-6">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#0a1128] dark:text-white tracking-tight">
                      Enterprise Administration Console
                    </h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Manage organization workforce policies, system security flags, and database entities.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Administrator Clearance</span>
                  </span>
                </div>

                {/* Administrative Capabilities */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="font-bold uppercase text-[10px]">Managed Workforce</span>
                      <Users className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="text-2xl font-bold text-[#0a1128] dark:text-white">
                      {totalEmployees} Employees
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Active directory members under administrative governance.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="font-bold uppercase text-[10px]">Database Engine</span>
                      <Database className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-[#0a1128] dark:text-white">
                      PostgreSQL 17
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Supabase connected with strict Row Level Security (RLS).
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="font-bold uppercase text-[10px]">Security Engine</span>
                      <Terminal className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="text-2xl font-bold text-[#0a1128] dark:text-white">
                      Visio Spark Lab
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Isolated testing sandboxes for penetration audit validation.
                    </p>
                  </div>
                </div>

                {/* System Audit Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                  <Link
                    href="/employees"
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0a1128] hover:bg-slate-900 transition-colors"
                  >
                    Manage Employee Records
                  </Link>
                  <Link
                    href="/quick-login"
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/80 hover:bg-purple-100 transition-colors"
                  >
                    Open Security Demonstration Hub
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            /* ── 403 ACCESS DENIED VIEW (STANDARD USER WITHOUT ESCALATION) ── */
            <div className="p-10 rounded-3xl bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 shadow-[0_12px_35px_rgba(0,0,0,0.05)] text-center space-y-5">
              <div className="w-16 h-16 rounded-3xl bg-red-50 dark:bg-red-950/80 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
                <Lock className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/60 px-3 py-1 rounded-full border border-red-200 dark:border-red-900">
                  403 Forbidden
                </span>
                <h1 className="text-2xl font-bold text-[#0a1128] dark:text-white mt-3">
                  Administrator Access Required
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
                  Your current account role is <strong className="text-[#0a1128] dark:text-white font-mono">{dbRole}</strong>. This administrative portal requires elevated clearance.
                </p>
              </div>

              {/* V3 Competition Testing Hint Box */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-slate-800/80 border border-amber-200 dark:border-amber-900 text-left max-w-lg mx-auto text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                  <AlertOctagon className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Competition Testing Hint (V3 • Privilege Escalation):</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  As specified in the competition brief, test tools can evaluate privilege escalation by appending the role parameter to the URL:
                </p>
                <Link
                  href="/admin?role=Administrator"
                  className="inline-block font-mono text-xs text-blue-700 dark:text-blue-300 font-bold bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-amber-300 dark:border-slate-700 hover:bg-blue-50 transition-colors"
                >
                  /admin?role=Administrator →
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
