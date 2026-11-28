import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Sparkles,
  LogOut,
  User,
  Shield,
  Layers,
  Code2,
  Mic,
  Volume2,
  Globe2,
  ExternalLink,
  CheckCircle2,
  FolderPlus,
  ArrowRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/app/actions/auth";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Dashboard",
  description: "Competition starter dashboard",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user profile from database
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const fullName =
    profile?.full_name || user.user_metadata?.full_name || "Competitor";
  const role = profile?.role || user.user_metadata?.role || "Participant";
  const email = user.email || "";

  return (
    <div className="min-h-screen bg-surface/30 flex flex-col">
      {/* ── Top Dashboard Header ── */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-xs border-b border-border">
        <div className="site-container h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label="Home"
            >
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-sm shadow-xs group-hover:bg-primary-hover transition-colors">
                <Sparkles className="w-4 h-4 fill-white text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-base tracking-tight text-foreground leading-none">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] text-muted font-medium tracking-wide uppercase mt-0.5">
                  Dashboard
                </span>
              </div>
            </Link>

            <div className="hidden sm:flex items-center gap-2 border-s border-border ps-4 ms-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-light text-primary border border-primary-accent/30">
                <Shield className="w-3 h-3" />
                {role}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs text-muted hover:text-foreground hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded hover:bg-surface border border-transparent hover:border-border transition-colors"
            >
              <span>Public Landing</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            {/* User Info Capsule */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs">
              <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">
                {fullName.charAt(0).toUpperCase()}
              </div>
              <span className="font-medium text-foreground max-w-[120px] truncate hidden md:inline-block">
                {fullName}
              </span>
            </div>

            {/* Sign Out Form */}
            <form action={logoutAction}>
              <button
                type="submit"
                className="h-8 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-muted hover:text-red-600 bg-surface hover:bg-red-50 dark:hover:bg-red-950/20 border border-border rounded transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* ── Main Dashboard Workspace ── */}
      <main className="flex-1 site-container py-8 space-y-8">
        {/* Welcome Banner */}
        <section className="p-6 sm:p-8 rounded-xl bg-gradient-to-r from-primary/10 via-primary-light/40 to-surface border border-primary/20 relative overflow-hidden">
          <div className="max-w-2xl relative z-10 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-white">
              <Sparkles className="w-3 h-3" />
              <span>Workspace Ready</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Welcome back, {fullName}! 👋
            </h1>
            <p className="text-sm text-muted leading-relaxed">
              Your competition environment is primed and ready. All previous post-login demo screens have been cleanly pruned, preserving your full-stack authentication, English-to-Urdu bilingual localization, and speech accessibility capabilities.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                Supabase Auth Verified ({email})
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                Role: {role}
              </span>
            </div>
          </div>
        </section>

        {/* ── Quick Metrics Row ── */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-lg bg-background border border-border space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium uppercase tracking-wider">Environment</span>
              <Code2 className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">Next.js 15</div>
            <p className="text-xs text-muted">App Router & TypeScript</p>
          </div>

          <div className="p-5 rounded-lg bg-background border border-border space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium uppercase tracking-wider">Database & Auth</span>
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">Supabase SSR</div>
            <p className="text-xs text-muted">Strict Row Level Security</p>
          </div>

          <div className="p-5 rounded-lg bg-background border border-border space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium uppercase tracking-wider">Localization</span>
              <Globe2 className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">Bilingual</div>
            <p className="text-xs text-muted">English & Nastaliq Urdu</p>
          </div>

          <div className="p-5 rounded-lg bg-background border border-border space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="text-xs font-medium uppercase tracking-wider">Voice Accessibility</span>
              <Volume2 className="w-4 h-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">TTS & STT</div>
            <p className="text-xs text-muted">Audio Synthesis & Recognition</p>
          </div>
        </section>

        {/* ── Starter Modules ── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Competition Modules
              </h2>
              <p className="text-xs text-muted">
                Pre-wired components ready for your new hackathon problem statement.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Module 1: Build New Feature */}
            <div className="p-6 rounded-xl bg-background border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                  <FolderPlus className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground text-base">
                  Main Application Engine
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Scaffold your new feature routes, UI components, and state management here. Connect directly to Supabase via server actions or client hooks.
                </p>
              </div>
              <div className="pt-2 border-t border-border/60">
                <span className="text-xs text-primary font-medium inline-flex items-center gap-1">
                  Ready to implement <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Module 2: Voice & Multilingual Tools */}
            <div className="p-6 rounded-xl bg-background border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                  <Mic className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground text-base">
                  Voice & Urdu Localization
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Speech-to-text recording, text-to-speech audio playback via SelectionSpeaker, and full English & Urdu translation support are available across all routes.
                </p>
              </div>
              <div className="pt-2 border-t border-border/60">
                <span className="text-xs text-green-600 font-medium inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active & Tested
                </span>
              </div>
            </div>

            {/* Module 3: Database & Security */}
            <div className="p-6 rounded-xl bg-background border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground text-base">
                  Database & Migrations
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  PostgreSQL with Row Level Security (RLS) is configured in <code className="text-[11px] bg-surface px-1 py-0.5 rounded font-mono">supabase/migrations</code>. Run <code className="text-[11px] bg-surface px-1 py-0.5 rounded font-mono">npx supabase db push</code> to apply new tables.
                </p>
              </div>
              <div className="pt-2 border-t border-border/60">
                <span className="text-xs text-green-600 font-medium inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> RLS Enforced
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Development Guidelines Note ── */}
        <section className="p-4 rounded-lg bg-surface/70 border border-border text-xs text-muted flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <span>
              Tip: Highlight any text on the page with your mouse to trigger the built-in Text-to-Speech audio reader widget.
            </span>
          </div>
          <span className="shrink-0 font-medium text-foreground">
            Competition Starter Template
          </span>
        </section>
      </main>
    </div>
  );
}
