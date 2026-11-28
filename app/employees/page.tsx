import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { EmployeeTable, type EmployeeRecord } from "@/components/dashboard/EmployeeTable";

export const metadata = {
  title: "Employee Directory",
  description: "Browse corporate employee directory",
};

export default async function EmployeesPage() {
  await connection();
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
  const fullName =
    profile?.full_name || user.user_metadata?.full_name || "Employee";
  const userRole = profile?.role || "Employee";
  const avatarUrl = profile?.avatar_url || null;

  // Fetch all employees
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

  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col md:flex-row font-sans">
      <Sidebar userRole={userRole} />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title="Employee Directory"
          userName={fullName}
          userEmail={userEmail}
          userRole={userRole}
          avatarUrl={avatarUrl}
        />

        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-6 max-w-7xl w-full mx-auto">
          <EmployeeTable
            employees={allEmployees}
            title="Complete Corporate Directory"
            subtitle="View, search and inspect all personnel records registered within the Employee Hub platform."
          />
        </main>
      </div>
    </div>
  );
}
