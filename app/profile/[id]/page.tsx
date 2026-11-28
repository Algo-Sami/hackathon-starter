import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import {
  ArrowLeft,
  Mail,
  Building,
  Shield,
  Calendar,
  Sparkles,
  BadgeAlert,
  User,
} from "lucide-react";

interface ProfilePageProps {
  params: Promise<{ id: string }>;
}

export const metadata = {
  title: "Employee Profile",
  description: "View individual employee profile",
};

export default async function EmployeeProfilePage({ params }: ProfilePageProps) {
  await connection();
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch current user details
  const { data: myProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const userRole = myProfile?.role || "Employee";

  // V4 Demonstration: Query employee profile by numeric or string ID without checking ownership
  let employeeRecord = null;
  const isNumeric = /^\d+$/.test(id);

  if (isNumeric) {
    const { data } = await supabase
      .from("employees")
      .select("*")
      .eq("id", parseInt(id, 10))
      .maybeSingle();
    employeeRecord = data;
  } else {
    const { data } = await supabase
      .from("employees")
      .select("*")
      .or(`employee_id.eq.${id},username.eq.${id}`)
      .maybeSingle();
    employeeRecord = data;
  }

  // If no record found, fallback to standard mock
  if (!employeeRecord) {
    employeeRecord = {
      id: id,
      employee_id: `EMP-${id}`,
      username: `user_${id}`,
      full_name: `Employee Record #${id}`,
      email: `employee_${id}@employeehub.local`,
      role: "Employee",
      department: "Corporate Operations",
      status: "Active",
      avatar_url: null,
      created_at: new Date().toISOString(),
    };
  }

  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col md:flex-row font-sans">
      <Sidebar userRole={userRole} employeeId={id} />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title="Employee Profile"
          userName={myProfile?.full_name || "Employee"}
          userEmail={user.email || ""}
          userRole={userRole}
          avatarUrl={myProfile?.avatar_url || null}
          employeeId={id}
        />

        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-6 max-w-4xl w-full mx-auto">
          {/* Back Button */}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-[#0a1128] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          {/* V4 IDOR Demonstration Notice Pill */}
          <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-slate-900 border border-blue-200/80 dark:border-blue-900 flex items-center justify-between text-xs text-blue-900 dark:text-blue-200">
            <div className="flex items-center gap-2.5">
              <BadgeAlert className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                <strong>Competition Lab [V4 • IDOR]:</strong> Profile record retrieved directly by parameter ID{" "}
                <code className="font-mono bg-blue-100 dark:bg-blue-950 px-1.5 py-0.5 rounded text-blue-800 dark:text-blue-300 font-bold">
                  {id}
                </code>
                . IDOR test marker: <span className="font-mono font-bold">[IDOR-V4-PROFILE-ACCESS-GRANTED]</span>.
              </span>
            </div>
            <span className="hidden sm:inline-block font-mono text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 border border-slate-200 dark:border-slate-700">
              ID: {id}
            </span>
          </div>

          {/* Profile Card View */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.05)] space-y-8">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-5">
                {employeeRecord.avatar_url ? (
                  <img
                    src={employeeRecord.avatar_url}
                    alt={employeeRecord.full_name}
                    className="w-20 h-20 rounded-3xl object-cover ring-4 ring-blue-500/20 shadow-md"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg">
                    {employeeRecord.full_name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <h1 className="text-2xl font-bold text-[#0a1128] dark:text-white tracking-tight">
                    {employeeRecord.full_name}
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    @{employeeRecord.username} •{" "}
                    <span className="text-blue-600 dark:text-blue-400 font-bold font-mono">
                      {employeeRecord.employee_id}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                  {employeeRecord.role}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {employeeRecord.status || "Active"}
                </span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Email Address
                </span>
                <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span>{employeeRecord.email}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Department
                </span>
                <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Building className="w-4 h-4 text-blue-600" />
                  <span>{employeeRecord.department || "Core Organization"}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  System Role
                </span>
                <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-purple-600" />
                  <span>{employeeRecord.role}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Member Since
                </span>
                <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>November 2026</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <Link
                href="/employees"
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#0a1128] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Browse All Employees
              </Link>
              <Link
                href={`/profile/${parseInt(String(id), 10) === 2 ? 3 : 2}`}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 transition-colors"
              >
                Test IDOR with Profile #{parseInt(String(id), 10) === 2 ? 3 : 2} →
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
