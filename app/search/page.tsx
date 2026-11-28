import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { EmployeeTable, type EmployeeRecord } from "@/components/dashboard/EmployeeTable";
import { Search, AlertTriangle, ArrowLeft } from "lucide-react";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export const metadata = {
  title: "Search Employees",
  description: "Search corporate employee directory",
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  await connection();
  const { q } = await searchParams;
  const rawQuery = q || "";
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

  const userRole = profile?.role || "Employee";

  // Perform database search if query is provided
  let matchingEmployees: EmployeeRecord[] = [];
  if (rawQuery.trim()) {
    // Sanitize query string for PostgreSQL ilike search to prevent database crash
    const sanitizedSqlPattern = `%${rawQuery.replace(/[%_<>]/g, "")}%`;
    const { data } = await supabase
      .from("employees")
      .select("*")
      .or(
        `full_name.ilike.${sanitizedSqlPattern},email.ilike.${sanitizedSqlPattern},department.ilike.${sanitizedSqlPattern},employee_id.ilike.${sanitizedSqlPattern}`
      );
    matchingEmployees = (data || []).map((e) => ({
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
  } else {
    // Default: fetch all for quick browsing
    const { data } = await supabase
      .from("employees")
      .select("*")
      .limit(10);
    matchingEmployees = (data || []).map((e) => ({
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
  }

  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col md:flex-row font-sans">
      <Sidebar userRole={userRole} />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title="Search Employees"
          userName={profile?.full_name || "Employee"}
          userEmail={user.email || ""}
          userRole={userRole}
          avatarUrl={profile?.avatar_url || null}
        />

        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-6 max-w-7xl w-full mx-auto">
          {/* Back Button */}
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-[#0a1128] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          {/* Search Header Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.05)]">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0a1128] dark:text-white tracking-tight mb-2">
              Workforce Search Engine
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Query corporate employee records by name, email, department, or badge ID.
            </p>

            <form action="/search" method="GET" className="flex gap-3 max-w-2xl">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="q"
                  defaultValue={rawQuery}
                  placeholder="Enter employee name or query..."
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-[#0a1128] dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0a1128] hover:bg-slate-900 transition-all cursor-pointer shadow-sm"
              >
                Search
              </button>
            </form>
          </div>

          {/* V5 Reflected XSS Demonstration Sandbox Banner */}
          {rawQuery && (
            <div className="p-5 rounded-2xl bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-amber-900/60 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Competition Lab [V5 • Reflected XSS Output Demonstration]</span>
                </div>
                <span className="font-mono text-[10px] bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded text-amber-800 dark:text-amber-300">
                  Reflected Response
                </span>
              </div>

              <div className="text-xs text-slate-700 dark:text-slate-300">
                <p className="mb-1 text-[11px] text-slate-500">
                  Search query reflection (Unescaped output container as required by Visio Spark V5 specification):
                </p>
                {/* 
                  Deliberately reflect the untrusted search parameter raw into the markup for V5 evaluation,
                  isolated in this designated competition testing banner.
                */}
                <div
                  className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-amber-300/60 dark:border-amber-900 font-mono text-xs overflow-x-auto"
                  dangerouslySetInnerHTML={{
                    __html: `Search results for: <strong>${rawQuery}</strong>`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Search Results Table */}
          <EmployeeTable
            employees={matchingEmployees}
            title={rawQuery ? `Search Results for "${rawQuery}"` : "All Personnel Directory"}
            subtitle={
              rawQuery
                ? `Found ${matchingEmployees.length} matching employee records in database.`
                : "Browse and select an employee record to view full profile details."
            }
          />
        </main>
      </div>
    </div>
  );
}
