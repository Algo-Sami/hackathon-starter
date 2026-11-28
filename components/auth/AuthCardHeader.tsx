"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTranslation } from "@/components/providers/LanguageProvider";

interface AuthCardHeaderProps {
  titleKey: string;
  subtitleKey: string;
}

export function AuthCardHeader({ titleKey, subtitleKey }: AuthCardHeaderProps) {
  const { t } = useTranslation();

  return (
    <div className="text-center mb-6">
      {/* Brand Identity with Circular "E" Logo */}
      <Link
        href="/"
        className="inline-flex items-center gap-3 group mb-4 focus:outline-none select-none hover:scale-105 transition-transform"
        aria-label={`${siteConfig.name} Home`}
      >
        <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 flex items-center justify-center text-white font-extrabold text-base shadow-sm ring-2 ring-blue-500/20">
          <span>E</span>
        </div>
        <div className="flex flex-col text-start">
          <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#0a1128] dark:text-white leading-tight font-sans">
            {siteConfig.name}
          </span>
          <span className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase">
            {siteConfig.tagline}
          </span>
        </div>
      </Link>

      {/* Small blue gradient decorative pill */}
      <div className="flex justify-center mb-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
          <Sparkles className="w-3 h-3 text-blue-600" />
          <span>Smart Employee Portal</span>
        </span>
      </div>

      {/* Form Heading & Subtitle */}
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0a1128] dark:text-white tracking-tight font-sans">
        {t(titleKey, "Create an Account")}
      </h1>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
        {t(subtitleKey, "Sign up to get started with the platform")}
      </p>
    </div>
  );
}
