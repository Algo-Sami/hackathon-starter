"use client";

import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Users,
  Building2,
  Lock,
  Search,
  Mic,
  Zap,
  Layers,
  Cpu,
  Globe2,
  CheckCircle2,
  Mail,
  MapPin,
  Clock,
  Briefcase,
  KeyRound,
  FileCheck2,
} from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { Hero } from "@/components/Hero";
import { ContactForm } from "@/components/contact/ContactForm";

export default function LandingHomePage() {
  const { t, isRTL } = useTranslation();

  const featureCards = [
    {
      icon: Users,
      title: t("home.features.items.profiles.title", "Employee Profiles & Directory"),
      description: t(
        "home.features.items.profiles.description",
        "Maintain rich employee records, departments, designations, and direct reports with instant synchronization."
      ),
      badge: "Core Directory",
      color: "from-blue-600 to-cyan-500",
    },
    {
      icon: Lock,
      title: t("home.features.items.rbac.title", "Role-Based Access Control"),
      description: t(
        "home.features.items.rbac.description",
        "Enforce strict organizational boundaries with granular administrative roles and object-level permissions."
      ),
      badge: "Access Guard",
      color: "from-indigo-600 to-purple-600",
    },
    {
      icon: Briefcase,
      title: t("home.features.items.resources.title", "Resource Management"),
      description: t(
        "home.features.items.resources.description",
        "Track workplace equipment, software tools, team allocation, and company assets effortlessly."
      ),
      badge: "Workplace Assets",
      color: "from-purple-600 to-pink-600",
    },
    {
      icon: Search,
      title: t("home.features.items.search.title", "Real-Time Directory Search"),
      description: t(
        "home.features.items.search.description",
        "Find colleagues, skill sets, and organizational contacts across teams with millisecond query speeds."
      ),
      badge: "Instant Index",
      color: "from-cyan-600 to-blue-600",
    },
    {
      icon: Globe2,
      title: t("home.features.items.voice.title", "Bilingual & Voice Accessibility"),
      description: t(
        "home.features.items.voice.description",
        "Inclusive workforce accessibility with speech-to-text dictation and full English and Nastaliq Urdu support."
      ),
      badge: "Accessibility",
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: ShieldCheck,
      title: t("home.features.items.security.title", "Enterprise Security Audited"),
      description: t(
        "home.features.items.security.description",
        "Deterministic validation, strict session tokens, and verified database Row Level Security."
      ),
      badge: "Zero Trust",
      color: "from-indigo-600 to-blue-700",
    },
  ];

  return (
    <div className="flex flex-col w-full bg-[#f8fbff] dark:bg-slate-950 font-sans">
      {/* ── 1. Hero Section ── */}
      <Hero />

      {/* ── 2. Feature Highlights Section (#features) ── */}
      <section
        id="features"
        className="py-20 sm:py-28 relative overflow-hidden bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800 scroll-mt-24"
      >
        {/* Subtle ambient background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100/40 dark:bg-blue-950/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-100/40 dark:bg-purple-950/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="site-container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("nav.features", "Features")}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0a1128] dark:text-white leading-tight">
              {t("home.features.sectionTitle", "Intelligent Features for Enterprise Scale")}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              {t(
                "home.features.sectionSubtitle",
                "Complete workforce coordination, profile directories, role administration, and organizational resources in one unified hub."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {featureCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="group relative p-7 rounded-2xl bg-[#f8fbff]/80 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800/80 hover:border-blue-500/40 dark:hover:border-blue-500/40 shadow-xs hover:shadow-[0_12px_35px_rgba(59,130,246,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0a1128] dark:text-white tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:text-blue-700">
                    <span>Learn capability</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 ms-1.5 group-hover:translate-x-1 transition-transform ${
                        isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. How It Works Section (#about) ── */}
      <section
        id="about"
        className="py-20 sm:py-28 bg-[#f8fbff] dark:bg-slate-950 relative overflow-hidden scroll-mt-24"
      >
        <div className="site-container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-900/40 mb-3">
              <KeyRound className="w-3.5 h-3.5" />
              <span>{t("nav.about", "About")}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0a1128] dark:text-white leading-tight">
              {t("home.howItWorks.sectionTitle", "How Employee Hub Works")}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              {t(
                "home.howItWorks.sectionSubtitle",
                "Three seamless steps to unify your organizational operations and workforce data."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Step 1 */}
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow relative">
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 font-mono">
                01
              </span>
              <h3 className="text-lg font-bold text-[#0a1128] dark:text-white mt-4 mb-2">
                {t("home.howItWorks.step1.title", "1. Centralize Employee Records")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                {t(
                  "home.howItWorks.step1.description",
                  "Consolidate personnel data, profile records, and departmental structures into a single verified repository."
                )}
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow relative">
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 font-mono">
                02
              </span>
              <h3 className="text-lg font-bold text-[#0a1128] dark:text-white mt-4 mb-2">
                {t("home.howItWorks.step2.title", "2. Define Role Boundaries")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                {t(
                  "home.howItWorks.step2.description",
                  "Assign fine-grained access policies, manager roles, and administrative privileges across your company."
                )}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow relative">
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-mono">
                03
              </span>
              <h3 className="text-lg font-bold text-[#0a1128] dark:text-white mt-4 mb-2">
                {t("home.howItWorks.step3.title", "3. Streamline Workplace Operations")}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                {t(
                  "home.howItWorks.step3.description",
                  "Enable staff self-service, instant colleague lookup, resource allocation, and real-time announcements."
                )}
              </p>
            </div>
          </div>

          {/* ── Call To Action Banner Inspired by Neuron OS ── */}
          <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0a1128] via-[#0f1d40] to-[#1e1b4b] text-white relative overflow-hidden shadow-xl border border-slate-700/50">
            {/* Background glowing shape */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-start">
              <div className="space-y-3 max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                  <span>Next-Generation Workplace</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                  {t("home.cta.title", "Ready to Transform Your Workplace?")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {t(
                    "home.cta.subtitle",
                    "Join modern organizations using Employee Hub to simplify personnel administration and empower their teams."
                  )}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/register"
                  className="h-12 px-7 inline-flex items-center justify-center gap-2 text-sm font-bold text-[#0a1128] bg-white hover:bg-slate-100 rounded-full shadow-[0_4px_20px_rgba(255,255,255,0.25)] hover:shadow-[0_6px_25px_rgba(255,255,255,0.35)] transition-all group"
                >
                  <span>{t("home.cta.button", "Access Employee Portal")}</span>
                  <ArrowRight
                    className={`w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform ${
                      isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                    }`}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Contact & Support Section (#contact) ── */}
      <section
        id="contact"
        className="py-20 sm:py-28 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 scroll-mt-24"
      >
        <div className="site-container max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40 mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>{t("nav.contact", "Contact")}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0a1128] dark:text-white leading-tight">
              {t("contact.title", "Contact Us")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              {t(
                "contact.subtitle",
                "Have a question or looking to collaborate? Send us a message and our team will get back to you promptly."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="space-y-4 md:col-span-1 text-xs">
              <div className="p-5 bg-[#f8fbff] dark:bg-slate-950 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <span className="text-slate-500 font-medium">
                  {t("contact.info.addressLabel", "Office Address")}
                </span>
                <p className="text-[#0a1128] dark:text-white font-bold flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Islamabad, Pakistan</span>
                </p>
              </div>

              <div className="p-5 bg-[#f8fbff] dark:bg-slate-950 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <span className="text-slate-500 font-medium">
                  {t("contact.info.emailLabel", "Email")}
                </span>
                <p className="text-[#0a1128] dark:text-white font-bold flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>support@employeehub.dev</span>
                </p>
              </div>

              <div className="p-5 bg-[#f8fbff] dark:bg-slate-950 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <span className="text-slate-500 font-medium">
                  {t("contact.info.hoursLabel", "Business Hours")}
                </span>
                <p className="text-[#0a1128] dark:text-white font-bold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>24 / 7 Live Enterprise Support</span>
                </p>
              </div>
            </div>

            <div className="md:col-span-2 bg-[#f8fbff] dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
