import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export interface AppSession {
  isAuthenticated: boolean;
  user: any | null;
  email: string;
  fullName: string;
  role: string;
  avatarUrl: string | null;
  employeeId: string;
  numericId: number;
  username: string;
}

export async function getAppSession(): Promise<AppSession | null> {
  const supabase = await createClient();
  const cookieStore = await cookies();

  // 1. Check Supabase User
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    const email = user.email || "";
    const fullName =
      profile?.full_name || user.user_metadata?.full_name || "Employee";
    const role = profile?.role || user.user_metadata?.role || "Employee";
    const avatarUrl =
      profile?.avatar_url || user.user_metadata?.avatar_url || null;

    let { data: myEmployee } = await supabase
      .from("employees")
      .select("*")
      .or(`profile_id.eq.${user.id},email.eq.${email}`)
      .limit(1)
      .maybeSingle();

    const employeeId = myEmployee?.employee_id || "EMP-001";
    const numericId = myEmployee?.id || 1;
    const username =
      myEmployee?.username || email.split("@")[0] || "employee";

    return {
      isAuthenticated: true,
      user,
      email,
      fullName,
      role,
      avatarUrl,
      employeeId,
      numericId,
      username,
    };
  }

  // 2. Check Demo / Session Cookie
  const demoCookie = cookieStore.get("employee_session")?.value;
  if (demoCookie) {
    try {
      const decoded = decodeURIComponent(demoCookie);

      // Remediation: Reject and purge corrupted, malicious, or SQL-injected session cookies
      const isSuspect =
        decoded.includes("'") ||
        decoded.includes("--") ||
        decoded.includes(";") ||
        decoded.toLowerCase().includes("or '1'='1") ||
        decoded.toLowerCase().includes("or 1=1");

      if (isSuspect) {
        cookieStore.delete("employee_session");
        return null;
      }

      const demoUser = JSON.parse(decoded);
      const rawName = String(demoUser.full_name || "");
      const rawUser = String(demoUser.username || "");
      const rawEmail = String(demoUser.email || "");

      if (
        rawName.includes("'") ||
        rawName.includes("--") ||
        rawUser.includes("'") ||
        rawUser.includes("--") ||
        rawEmail.includes("'") ||
        rawEmail.includes("--")
      ) {
        cookieStore.delete("employee_session");
        return null;
      }

      return {
        isAuthenticated: true,
        user: null,
        email: demoUser.email || "admin@employeehub.local",
        fullName: demoUser.full_name || "Alice Vance (Admin)",
        role: demoUser.role || "Administrator",
        avatarUrl: null,
        employeeId: demoUser.id || "EMP-001",
        numericId: demoUser.numeric_id || 1,
        username: demoUser.username || "admin",
      };
    } catch {
      cookieStore.delete("employee_session");
      return null;
    }
  }

  return null;
}
