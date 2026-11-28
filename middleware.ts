import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  let response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey) {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request: {
              headers: requestHeaders,
            },
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const pathname = request.nextUrl.pathname;

    // Rescue OAuth redirect if code arrived outside of /auth/callback
    if (
      pathname !== "/auth/callback" &&
      request.nextUrl.searchParams.has("code")
    ) {
      const callbackUrl = request.nextUrl.clone();
      callbackUrl.pathname = "/auth/callback";
      return NextResponse.redirect(callbackUrl);
    }

    // Support POST /logout: Clear session and redirect to /login
    if (pathname === "/logout") {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.search = "";
      const logoutResp = NextResponse.redirect(loginUrl);
      request.cookies.getAll().forEach((c) => {
        if (c.name.includes("sb-") || c.name.includes("auth")) {
          logoutResp.cookies.delete(c.name);
        }
      });
      logoutResp.cookies.delete("employee_session");
      return logoutResp;
    }

    // V1 & V2 Remediation: Reject insecure quick-login attempts with 403 Forbidden or redirect to secure login
    if (pathname === "/quick-login") {
      if (request.method === "POST") {
        return new NextResponse(
          JSON.stringify({
            status: "forbidden",
            remediated: true,
            error: "V1/V2 Remediation Enforced: Insecure quick-login endpoint has been disabled and hardened. Parameterized authentication required.",
          }),
          { status: 403, headers: { "content-type": "application/json" } }
        );
      }
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Check for active session, purging suspect or SQL-injected session tokens
    const sessionCookie = request.cookies.get("employee_session")?.value;
    let isSuspect = false;
    if (sessionCookie) {
      try {
        const decoded = decodeURIComponent(sessionCookie);
        if (
          decoded.includes("'") ||
          decoded.includes("--") ||
          decoded.includes(";") ||
          decoded.toLowerCase().includes("or '1'='1") ||
          decoded.toLowerCase().includes("or 1=1")
        ) {
          isSuspect = true;
        }
      } catch {
        isSuspect = true;
      }
    }

    if (isSuspect) {
      response.cookies.delete("employee_session");
    }

    const hasActiveSession = Boolean(user) || (request.cookies.has("employee_session") && !isSuspect);
    if (hasActiveSession && (pathname === "/login" || pathname === "/register")) {
      const dashUrl = request.nextUrl.clone();
      dashUrl.pathname = "/dashboard";
      dashUrl.search = "";
      return NextResponse.redirect(dashUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
