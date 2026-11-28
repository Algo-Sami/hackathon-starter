"use client";

import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Users,
  Building2,
  Lock,
  Play,
  CheckCircle2,
} from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";

export function Hero() {
  const { t, isRTL } = useTranslation();

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-32 sm:pt-40 pb-20 sm:pb-28 flex flex-col justify-center items-center overflow-hidden bg-gradient-to-b from-[#f8fbff] via-[#eef6ff]/60 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      {/* ── Background Geometric Network & Soft Glow Accents ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        {/* Soft cyan & blue-purple ambient radial glows */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] h-[450px] sm:h-[600px] bg-gradient-to-tr from-cyan-300/25 via-blue-400/25 to-purple-500/20 rounded-full blur-[100px] opacity-75" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-cyan-200/30 rounded-full blur-[90px] opacity-60" />
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-purple-300/25 rounded-full blur-[90px] opacity-60" />

        {/* Large abstract geometric network structure behind the heading */}
        <svg
          className="absolute inset-0 w-full h-full opacity-40 dark:opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="meshGradient" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#6366f1" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </radialGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Connected Network Web */}
          <g stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 3" opacity="0.65">
            <line x1="20%" y1="25%" x2="35%" y2="20%" />
            <line x1="35%" y1="20%" x2="50%" y2="15%" />
            <line x1="50%" y1="15%" x2="65%" y2="20%" />
            <line x1="65%" y1="20%" x2="80%" y2="25%" />

            <line x1="25%" y1="45%" x2="40%" y2="38%" />
            <line x1="40%" y1="38%" x2="50%" y2="42%" />
            <line x1="50%" y1="42%" x2="60%" y2="38%" />
            <line x1="60%" y1="38%" x2="75%" y2="45%" />

            <line x1="35%" y1="20%" x2="40%" y2="38%" />
            <line x1="50%" y1="15%" x2="50%" y2="42%" />
            <line x1="65%" y1="20%" x2="60%" y2="38%" />

            <line x1="30%" y1="65%" x2="45%" y2="58%" />
            <line x1="45%" y1="58%" x2="55%" y2="58%" />
            <line x1="55%" y1="58%" x2="70%" y2="65%" />

            <line x1="40%" y1="38%" x2="45%" y2="58%" />
            <line x1="60%" y1="38%" x2="55%" y2="58%" />
          </g>

          {/* Connected Nodes with Glowing Concentric Circles */}
          <g fill="#2563eb">
            <circle cx="20%" cy="25%" r="3" />
            <circle cx="35%" cy="20%" r="4" filter="url(#glow)" />
            <circle cx="50%" cy="15%" r="5" fill="#4f46e5" filter="url(#glow)" />
            <circle cx="65%" cy="20%" r="4" filter="url(#glow)" />
            <circle cx="80%" cy="25%" r="3" />

            <circle cx="25%" cy="45%" r="3.5" />
            <circle cx="40%" cy="38%" r="4.5" fill="#38bdf8" filter="url(#glow)" />
            <circle cx="50%" cy="42%" r="5" fill="#8b5cf6" filter="url(#glow)" />
            <circle cx="60%" cy="38%" r="4.5" fill="#38bdf8" filter="url(#glow)" />
            <circle cx="75%" cy="45%" r="3.5" />

            <circle cx="30%" cy="65%" r="3" />
            <circle cx="45%" cy="58%" r="4" filter="url(#glow)" />
            <circle cx="55%" cy="58%" r="4" filter="url(#glow)" />
            <circle cx="70%" cy="65%" r="3" />
          </g>
        </svg>

        {/* Subtle geometric floating accent shapes */}
        <div className="absolute top-28 left-[12%] w-12 h-12 border border-blue-400/30 rounded-2xl rotate-12 animate-pulse" />
        <div className="absolute top-44 right-[14%] w-16 h-16 border border-purple-400/30 rounded-full animate-bounce [animation-duration:6s]" />
        <div className="absolute bottom-20 left-[18%] w-10 h-10 border border-cyan-400/30 rounded-lg -rotate-45" />
        <div className="absolute bottom-24 right-[16%] w-14 h-14 border border-indigo-400/25 rounded-2xl rotate-45" />
      </div>

      {/* ── Hero Foreground Content ── */}
      <div className="site-container relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto px-4">
        {/* Floating Feature Card Left (Hidden on small mobile) */}
        <div className="hidden lg:flex items-center gap-3 absolute top-6 -left-12 p-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.06)] animate-in fade-in slide-in-from-left duration-700">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div className="text-start">
            <p className="text-xs font-bold text-[#0a1128] dark:text-white leading-tight">
              Workforce Directory
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              Real-time Organization Chart
            </p>
          </div>
        </div>

        {/* Floating Feature Card Right (Hidden on small mobile) */}
        <div className="hidden lg:flex items-center gap-3 absolute top-12 -right-12 p-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.06)] animate-in fade-in slide-in-from-right duration-700">
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="text-start">
            <p className="text-xs font-bold text-[#0a1128] dark:text-white leading-tight">
              Role-Based Access
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              Enterprise Security Verified
            </p>
          </div>
        </div>

        {/* Small Badge above heading */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-white/95 dark:bg-slate-900/90 text-blue-700 dark:text-blue-400 border border-blue-200/80 dark:border-blue-900/50 shadow-xs mb-8 hover:border-blue-400/60 transition-colors">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 fill-blue-600/30" />
          <span>{t("home.hero.badge", "Smart Employee Management System")}</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#0a1128] dark:text-white leading-[1.12] mb-6 font-sans">
          <span>{t("home.hero.title1", "Manage Your Workforce")}</span>
          <span className="block mt-1 sm:mt-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent pb-1">
            {t("home.hero.title2", "Smarter & Faster")}
          </span>
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          {t(
            "home.hero.description",
            "Manage employee information, access organizational resources, explore employee profiles, and simplify workplace management through one intelligent platform."
          )}
        </p>

        {/* Two Call-to-Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12">
          {/* 1. Access Employee Portal (Primary dark navy button with arrow) */}
          <Link
            href="/login"
            className="w-full sm:w-auto h-12 px-7 inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#0a1128] hover:bg-slate-900 rounded-full shadow-[0_8px_25px_rgba(10,17,40,0.28)] hover:shadow-[0_12px_30px_rgba(10,17,40,0.38)] hover:-translate-y-0.5 transition-all group"
          >
            <span>{t("home.hero.ctaPortal", "Access Employee Portal")}</span>
            <ArrowRight
              className={`w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform ${
                isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
              }`}
            />
          </Link>

          {/* 2. Explore Features (Secondary white button with play/arrow) */}
          <Link
            href="#features"
            className="w-full sm:w-auto h-12 px-7 inline-flex items-center justify-center gap-2 text-sm font-bold text-[#0a1128] dark:text-white bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all group"
          >
            <Play className="w-3.5 h-3.5 text-blue-600 fill-blue-600 group-hover:scale-110 transition-transform" />
            <span>{t("home.hero.ctaFeatures", "Explore Features")}</span>
          </Link>
        </div>

        {/* ── Bottom Proof Section: Avatars & Subtitle ── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
          {/* Three Overlapping Circular Avatar Placeholders */}
          <div className="flex -space-x-2.5 rtl:space-x-reverse overflow-hidden p-0.5">
            <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
              JD
            </div>
            <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
              AR
            </div>
            <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-900 bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
              MS
            </div>
          </div>

          {/* Text: Designed for Modern Organizations */}
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
            <span>{t("home.hero.designedFor", "Designed for Modern Organizations")}</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            {/* Small highlighted text: Simple. Smart. Efficient. */}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-900/50">
              {t("home.hero.tagline", "Simple. Smart. Efficient.")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
