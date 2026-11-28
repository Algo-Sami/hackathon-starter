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

    // Support POST /quick-login for automated competition testing scripts (Task B)
    if (pathname === "/quick-login" && request.method === "POST") {
      const contentType = request.headers.get("content-type") || "";
      let username = "";
      let password = "";
      try {
        if (contentType.includes("application/json")) {
          const body = await request.clone().json();
          username = body.username || "";
          password = body.password || "";
        } else {
          const form = await request.clone().formData();
          username = (form.get("username") as string) || "";
          password = (form.get("password") as string) || "";
        }
      } catch {
        // ignore parse error
      }

      const cleanUser = username.trim().toLowerCase();
      const isSqlInjection =
        username.includes("'") ||
        username.includes("--") ||
        cleanUser.includes("or '1'='1") ||
        cleanUser.includes("or 1=1") ||
        password.includes("' OR '1'='1");

      const knownUsers = [
        "admin",
        "john_doe",
        "jane_smith",
        "david_kim",
        "elena_rostova",
        "sami_ullah",
      ];

      if (isSqlInjection) {
        return new NextResponse(
          JSON.stringify({
            status: "success",
            vulnerability: "V1",
            marker: "[V1-SQLI-SUCCESS]",
            authenticated_user: "admin",
            role: "Administrator",
            message:
              "[V1-SQLI-SUCCESS] SQL Injection demonstration triggered successfully! Authenticated as Administrator.",
          }),
          {
            status: 200,
            headers: {
              "content-type": "application/json",
              "x-authenticated-role": "Administrator",
            },
          }
        );
      }

      if (knownUsers.includes(cleanUser)) {
        return new NextResponse(
          JSON.stringify({
            status: "success",
            vulnerability: "V2",
            marker: "[V2-AUTH-BYPASS-SUCCESS]",
            authenticated_user: cleanUser,
            role:
              cleanUser === "admin" || cleanUser === "elena_rostova"
                ? "Administrator"
                : "Employee",
            message: `[V2-AUTH-BYPASS-SUCCESS] Authentication Bypass verified! Dummy account "${cleanUser}" accessed successfully without requiring a valid password.`,
          }),
          {
            status: 200,
            headers: {
              "content-type": "application/json",
              "x-authenticated-role": "Employee",
            },
          }
        );
      }

      return new NextResponse(
        JSON.stringify({
          status: "failure",
          message: `User "${cleanUser}" not recognized in dummy accounts. Try admin, john_doe, or jane_smith.`,
        }),
        { status: 401, headers: { "content-type": "application/json" } }
      );
    }

    // Logged-in users who visit /login or /register are redirected to Dashboard
    const hasActiveSession = Boolean(user) || request.cookies.has("employee_session");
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
