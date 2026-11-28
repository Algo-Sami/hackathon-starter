import { connection } from "next/server";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { Header } from "./Header";

export async function HeaderServer() {
  // `connection()` opts this component out of prerendering —
  // it must run at request time since it reads cookies for auth.
  await connection();

  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "";

  // Never render the public landing header on dashboard, employee portal routes, or auth pages
  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/employees") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/search") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/quick-login") ||
    pathname === "/register" ||
    pathname === "/login" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password"
  ) {
    return null;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let userInfo: {
    email: string;
    fullName?: string | null;
    avatarUrl?: string | null;
  } | null = null;

  if (user) {
    userInfo = {
      email: user.email ?? "",
      fullName:
        (user.user_metadata?.full_name as string | undefined) ?? null,
      avatarUrl:
        (user.user_metadata?.avatar_url as string | undefined) ?? null,
    };
  }

  return <Header user={userInfo} />;
}
