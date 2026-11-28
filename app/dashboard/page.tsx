import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { QuickAccessSection } from "@/components/dashboard/QuickAccessSection";
import { ActivitySection } from "@/components/dashboard/ActivitySection";
import { EmployeeTable, type EmployeeRecord } from "@/components/dashboard/EmployeeTable";
import { VulnerabilityLabsCard } from "@/components/dashboard/VulnerabilityLabsCard";
import { Calendar, Shield, Sparkles } from "lucide-react";

export const metadata = {
  title: "Dashboard",
  description: "Employee Hub Workforce Management Dashboard",
};

export default async function DashboardPage() {
  await connection();
  const supabase = await createClient();

  // Verify authenticated session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 1. Fetch user profile from public.profiles
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const userEmail = user.email || "";
  const fullName =
    profile?.full_name || user.user_metadata?.full_name || "Employee";
  const userRole =
    profile?.role || user.user_metadata?.role || "Employee";
  const avatarUrl =
    profile?.avatar_url || user.user_metadata?.avatar_url || null;

  // 2. Fetch or sync employee record from public.employees
  let { data: myEmployee } = await supabase
    .from("employees")
    .select("*")
    .or(`profile_id.eq.${user.id},email.eq.${userEmail}`)
    .limit(1)
    .maybeSingle();

  // If no employee row exists yet for this user, insert or adopt one
  if (!myEmployee) {
    const generatedId = `EMP-${user.id.replace(/-/g, "").slice(0, 4).toUpperCase()}`;
    const username = userEmail.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "_") || "user";

    const { data: inserted } = await supabase
      .from("employees")
      .insert({
        employee_id: generatedId,
        username: username,
        full_name: fullName,
        email: userEmail,
        role: userRole,
        department: "Operations & Systems",
        status: "Active",
        avatar_url: avatarUrl,
        profile_id: user.id,
      })
      .select()
      .single();

    myEmployee = inserted;
  }

  const employeeId = myEmployee?.employee_id || "EMP-001";
  const numericId = myEmployee?.id || 1;
  const department = myEmployee?.department || "Core Organization";
  const username = myEmployee?.username || userEmail.split("@")[0] || "employee";
  const accountStatus = myEmployee?.status || "Active";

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

            <div className="space-y-3 relative z-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0a1128] text-white shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>Smart Employee Workspace</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-white/80 dark:bg-slate-800/80 px-3 py-1 rounded-full border border-slate-200/80 dark:border-slate-700">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  <span>{todayFormatted}</span>
                </span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a1128] dark:text-white tracking-tight">
                  Welcome Back, {fullName}! 👋
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Here's an overview of your employee workspace.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-medium">
                  <span className="text-slate-400 uppercase text-[10px] font-bold">ID:</span>
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                    {employeeId}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-medium">
                  <Shield className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-slate-700 dark:text-slate-300 font-bold">
                    {userRole}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{accountStatus} Status</span>
                </div>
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

          {/* ── 4. Competition Vulnerabilities Labs ── */}
          <section>
            <VulnerabilityLabsCard />
          </section>

          {/* ── 5. Employee Information Table ── */}
          <section>
            <EmployeeTable employees={allEmployees} />
          </section>

          {/* ── 6. Recent Activity Section ── */}
          <section>
            <ActivitySection
              userCreatedAt={user.created_at}
              userLastSignIn={user.last_sign_in_at}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
