"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, CheckCircle2, ShieldCheck, Layers, Cpu } from "lucide-react";
import { siteConfig } from "@/config/site";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const pathname = usePathname();

  // When on dashboard workspace, use dedicated dashboard layout
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <footer className="w-full bg-background border-t border-border mt-auto">
      <div className="site-container py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand & Overview */}
          <div className="space-y-3 md:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label={`${siteConfig.name} Home`}
            >
              <div className="w-7 h-7 rounded bg-primary flex items-center justify-center text-white font-bold text-xs shadow-xs group-hover:bg-primary-hover transition-colors">
                <Sparkles className="w-3.5 h-3.5 fill-white text-white" />
              </div>
              <span className="font-semibold text-lg tracking-tight text-foreground">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-[460px]">
              Full-Stack Competition Starter platform featuring Next.js App Router, Supabase Auth & PostgreSQL, bilingual English & Urdu localization, and speech accessibility tools.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-light text-primary border border-primary-accent/30">
                <CheckCircle2 className="w-3 h-3" />
                Competition Ready
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface text-muted border border-border">
                <ShieldCheck className="w-3 h-3" />
                Row-Level Security (RLS)
              </span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#home" className="text-muted hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-muted hover:text-foreground transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-muted hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-muted hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-muted hover:text-foreground transition-colors">
                  Log in
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-muted hover:text-foreground transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Architecture Stack */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground tracking-tight">
              Technology Stack
            </h3>
            <ul className="space-y-1.5 text-xs text-muted">
              <li className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Next.js 15 (App Router) & TypeScript</span>
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Supabase SSR Authentication</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Tailwind CSS & Lucide Icons</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Text-to-Speech & Speech-to-Text</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>English & Urdu Bilingual Support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted gap-4">
          <p>
            © {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Engineered for high performance, accessibility, and competition excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
