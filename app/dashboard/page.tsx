import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getAppSession } from "@/lib/auth/session";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { QuickAccessSection } from "@/components/dashboard/QuickAccessSection";
import { ActivitySection } from "@/components/dashboard/ActivitySection";
import { EmployeeTable, type EmployeeRecord } from "@/components/dashboard/EmployeeTable";
import { Calendar, Shield, Sparkles } from "lucide-react";

export const metadata = {
  title: "Dashboard",
  description: "Employee Hub Workforce Management Dashboard",
};

export default async function DashboardPage() {
  await connection();
  const session = await getAppSession();

  if (!session) {
    redirect("/login");
  }

  const supabase = await createClient();
  const userEmail = session.email;
  const fullName = session.fullName;
  const userRole = session.role;
  const avatarUrl = session.avatarUrl;
  const employeeId = session.employeeId;
  const numericId = session.numericId;
  const department = "Operations & Systems";
  const username = session.username;
  const accountStatus = "Active";

  // 3. Fetch all employees for statistics and directory table
  const { data: allEmployeesData } = await supabase
    .from("employees")
    .select("*")
    .order("id", { ascending: true });

  const allEmployees: EmployeeRecord[] = (allEmployeesData || []).map((e) => ({
    id: e.id,
    employee_id: e.employee_id,
    username: e.username,
    full_name: e.full_name,
    email: e.email,
    role: e.role,
    department: e.department,
    status: e.status,
    avatar_url: e.avatar_url,
  }));

  const totalEmployees = allEmployees.length;
  const activeEmployees = allEmployees.filter((e) => e.status === "Active").length;
  const totalAdmins = allEmployees.filter(
    (e) =>
      e.role.toLowerCase() === "admin" ||
      e.role.toLowerCase() === "administrator"
  ).length;

  // Formatted date string for the welcome section
  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const isAdmin =
    userRole.toLowerCase() === "admin" ||
    userRole.toLowerCase() === "administrator";

  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col md:flex-row font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ── Left Sidebar ── */}
      <Sidebar userRole={userRole} employeeId={String(numericId)} />

      {/* ── Main Dashboard Workspace ── */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title="Dashboard"
          userName={fullName}
          userEmail={userEmail}
          userRole={userRole}
          avatarUrl={avatarUrl}
          employeeId={String(numericId)}
        />

        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-8 max-w-7xl w-full mx-auto">
          {/* ── 1. Main Welcome Section ── */}
          <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-white via-blue-50/50 to-indigo-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-800/80 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.04)] relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Ambient Background Accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-400/15 via-purple-400/10 to-transparent rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-2 relative z-10">
              {/* Competition Logged-In Identity Marker */}
              <div
                data-testid="logged-in-marker"
                className="hidden"
                aria-hidden="true"
              >
                [LOGGED-IN-USER: {username}] [IDENTITY: {fullName}] [ROLE: {userRole}]
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>{todayFormatted}</span>
              </span>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a1128] dark:text-white tracking-tight">
                  Welcome Back, {fullName}! 👋
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Here's an overview of your employee workspace.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-800 px-3 py-1 rounded-xl border border-slate-200/80 dark:border-slate-700">
                  {employeeId}
                </span>

                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
                  {userRole}
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{accountStatus}</span>
                </span>
              </div>
            </div>

            {/* Profile Avatar Badge */}
            <div className="flex items-center gap-4 relative z-10 shrink-0">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={fullName}
                  className="w-20 h-20 rounded-3xl object-cover ring-4 ring-blue-500/20 shadow-md"
                />
              ) : (
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg">
                  {fullName.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </section>

          {/* ── 2. Statistics Cards Row ── */}
          <section>
            <StatsCard
              totalEmployees={totalEmployees}
              activeEmployees={activeEmployees}
              totalAdmins={totalAdmins}
              profileStatus="Verified / Active"
            />
          </section>

          {/* ── 3. Profile Card & Quick Access Row ── */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <ProfileCard
                fullName={fullName}
                employeeId={employeeId}
                email={userEmail}
                username={username}
                department={department}
                role={userRole}
                status={accountStatus}
                avatarUrl={avatarUrl}
                numericId={numericId}
              />
            </div>
            <div className="lg:col-span-2">
              <QuickAccessSection
                userRole={userRole}
                numericId={numericId}
              />
            </div>
          </section>

          {/* ── 4. Employee Information Table ── */}
          <section>
            <EmployeeTable employees={allEmployees} />
          </section>

          {/* ── 6. Recent Activity Section ── */}
          <section>
            <ActivitySection
              userCreatedAt={session.user?.created_at || new Date().toISOString()}
              userLastSignIn={session.user?.last_sign_in_at || new Date().toISOString()}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
