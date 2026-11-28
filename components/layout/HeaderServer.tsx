import { connection } from "next/server";
import { headers } from "next/headers";
import { getAppSession } from "@/lib/auth/session";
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

  const session = await getAppSession();

  let userInfo: {
    email: string;
    fullName?: string | null;
    avatarUrl?: string | null;
  } | null = null;

  if (session) {
    userInfo = {
      email: session.email,
      fullName: session.fullName,
      avatarUrl: session.avatarUrl,
    };
  }

  return <Header user={userInfo} />;
}
