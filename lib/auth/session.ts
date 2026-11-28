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

  // 2. Check Demo / Vulnerability Session Cookie
  const demoCookie = cookieStore.get("employee_session")?.value;
  if (demoCookie) {
    try {
      const demoUser = JSON.parse(decodeURIComponent(demoCookie));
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
      // ignore
    }
  }

  return null;
}
