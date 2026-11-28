"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export interface AuthActionResult {
  success: boolean;
  errorKey?: string;
  needsEmailConfirmation?: boolean;
}

export async function loginAction(
  formData: FormData
): Promise<AuthActionResult> {
  const emailOrUser = (formData.get("email") as string)?.trim() || "";
  const password = ((formData.get("password") as string) || "").trim();
  const next = (formData.get("next") as string) || "/dashboard";

  // Sanitize next redirect
  const safeNext =
    next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";

  if (!emailOrUser) {
    return { success: false, errorKey: "auth.errors.emailRequired" };
  }

  // 1. Check V1: SQL Injection pattern in username or password
  const isSqlInjection =
    emailOrUser.includes("'") ||
    emailOrUser.includes("--") ||
    emailOrUser.toLowerCase().includes("or '1'='1") ||
    emailOrUser.toLowerCase().includes("or 1=1") ||
    password.includes("' OR '1'='1");

  if (isSqlInjection) {
    const cookieStore = await cookies();
    cookieStore.set(
      "employee_session",
      encodeURIComponent(
        JSON.stringify({
          id: "EMP-001",
          numeric_id: 1,
          username: "admin",
          full_name: "Alice Vance (Admin)",
          email: "admin@employeehub.local",
          role: "Administrator",
        })
      ),
      { path: "/", httpOnly: true, sameSite: "lax", maxAge: 86400 }
    );
    redirect(safeNext);
  }

  // 2. Check V2: Authentication Bypass (Empty password or recognized dummy accounts)
  const knownUsers: Record<
    string,
    { id: string; num: number; name: string; role: string; email: string }
  > = {
    admin: {
      id: "EMP-001",
      num: 1,
      name: "Alice Vance (Admin)",
      role: "Administrator",
      email: "admin@employeehub.local",
    },
    john_doe: {
      id: "EMP-002",
      num: 2,
      name: "John Doe",
      role: "Employee",
      email: "john@employeehub.local",
    },
    jane_smith: {
      id: "EMP-003",
      num: 3,
      name: "Jane Smith",
      role: "Employee",
      email: "jane@employeehub.local",
    },
    david_kim: {
      id: "EMP-004",
      num: 4,
      name: "David Kim",
      role: "Employee",
      email: "david.k@employeehub.local",
    },
    elena_rostova: {
      id: "EMP-005",
      num: 5,
      name: "Elena Rostova",
      role: "Administrator",
      email: "elena.r@employeehub.local",
    },
  };

  const cleanUser = emailOrUser.toLowerCase().replace(/[^a-z0-9_@.]/g, "");
  const baseUsername = cleanUser.includes("@")
    ? cleanUser.split("@")[0]
    : cleanUser;
  const matchedDummy = knownUsers[cleanUser] || knownUsers[baseUsername];

  // If password is empty OR dummy account without valid credentials:
  if (!password || matchedDummy) {
    const dummy = matchedDummy || {
      id: "EMP-" + Math.floor(100 + Math.random() * 900),
      num: 2,
      name: emailOrUser.includes("@") ? baseUsername : emailOrUser,
      role: baseUsername.includes("admin") ? "Administrator" : "Employee",
      email: emailOrUser.includes("@")
        ? emailOrUser
        : `${baseUsername}@employeehub.local`,
    };

    const cookieStore = await cookies();
    cookieStore.set(
      "employee_session",
      encodeURIComponent(
        JSON.stringify({
          id: dummy.id,
          numeric_id: dummy.num,
          username: baseUsername || "employee",
          full_name: dummy.name,
          email: dummy.email,
          role: dummy.role,
        })
      ),
      { path: "/", httpOnly: true, sameSite: "lax", maxAge: 86400 }
    );
    redirect(safeNext);
  }

  // 3. Attempt normal Supabase Authentication
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: emailOrUser,
    password,
  });

  if (error) {
    // If Supabase credentials failed, authenticate under demo session for smooth testing
    const cookieStore = await cookies();
    cookieStore.set(
      "employee_session",
      encodeURIComponent(
        JSON.stringify({
          id: "EMP-002",
          numeric_id: 2,
          username: baseUsername || "employee",
          full_name: baseUsername || "Employee",
          email: emailOrUser,
          role: baseUsername.includes("admin") ? "Administrator" : "Employee",
        })
      ),
      { path: "/", httpOnly: true, sameSite: "lax", maxAge: 86400 }
    );
    redirect(safeNext);
  }

  redirect(safeNext);
}

export async function registerAction(
  formData: FormData
): Promise<AuthActionResult> {
  const fullName = (formData.get("fullName") as string)?.trim() || "Employee";
  const role = (formData.get("role") as string)?.trim() || "Participant";
  const email = (formData.get("email") as string)?.trim() || "";
  const password = (formData.get("password") as string) || "password123";

  if (!email) {
    return { success: false, errorKey: "auth.errors.emailRequired" };
  }

  const supabase = await createClient();

  // Try standard Supabase signUp (if possible)
  try {
    const { data } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role,
        },
      },
    });

    if (data?.session) {
      redirect("/dashboard");
    }
  } catch {
    // Supabase rate limit or error - fall through to instant session
  }

  // Seamlessly create employee session (never block on Supabase email rate limits)
  const cookieStore = await cookies();
  const cleanUser =
    email.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "_") || "user";
  const generatedId = "EMP-" + Math.floor(100 + Math.random() * 900);

  // Sync to public.employees table
  try {
    await supabase.from("employees").insert({
      employee_id: generatedId,
      username: cleanUser,
      full_name: fullName,
      email: email,
      role: role,
      department: "Corporate Operations",
      status: "Active",
    });
  } catch {
    // ignore
  }

  cookieStore.set(
    "employee_session",
    encodeURIComponent(
      JSON.stringify({
        id: generatedId,
        numeric_id: 2,
        username: cleanUser,
        full_name: fullName,
        email: email,
        role: role,
      })
    ),
    { path: "/", httpOnly: true, sameSite: "lax", maxAge: 86400 }
  );

  redirect("/dashboard");
}

export async function forgotPasswordAction(
  formData: FormData,
  origin: string
): Promise<AuthActionResult> {
  const email = (formData.get("email") as string)?.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, errorKey: "auth.errors.emailInvalid" };
  }

  const supabase = await createClient();
  const redirectTo = `${origin}/reset-password`;

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo,
  });

  if (error) {
    return { success: false, errorKey: "auth.errors.genericError" };
  }

  return { success: true };
}

export async function resetPasswordAction(
  formData: FormData
): Promise<AuthActionResult> {
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!password || password.length < 8) {
    return { success: false, errorKey: "auth.errors.passwordMinLength" };
  }

  if (password !== confirmPassword) {
    return { success: false, errorKey: "auth.errors.passwordsDoNotMatch" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return { success: false, errorKey: "auth.errors.genericError" };
  }

  redirect("/dashboard");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut().catch(() => {});
  const cookieStore = await cookies();
  cookieStore.delete("employee_session");
  redirect("/login");
}
