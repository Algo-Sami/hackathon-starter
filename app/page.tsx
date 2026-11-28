"use client";

import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Cpu,
  Globe2,
  CheckCircle2,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { ContactForm } from "@/components/contact/ContactForm";

export default function LandingHomePage() {
  const { t, isRTL } = useTranslation();

  return (
    <div className="flex flex-col w-full">
      {/* ── 1. Hero Section (#home) ─────────────────────────────────────────── */}
      <section
        id="home"
        className="py-16 sm:py-24 lg:py-28 border-b border-border bg-background scroll-mt-16"
      >
        <div className="site-container text-center max-w-[860px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary-light text-primary border border-primary-accent/30 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t("home.hero.badge")}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.25] mb-6">
            {t("home.hero.title")}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-muted max-w-[680px] mx-auto leading-relaxed mb-8">
            {t("home.hero.subtitle")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="w-full sm:w-auto h-11 px-7 inline-flex items-center justify-center text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded transition-colors shadow-xs group"
            >
              <span>{t("home.hero.getStarted")}</span>
              <ArrowRight
                className={`w-4 h-4 ms-2 group-hover:translate-x-0.5 transition-transform ${
                  isRTL ? "rotate-180 group-hover:-translate-x-0.5" : ""
                }`}
              />
            </Link>

            <Link
              href="#features"
              className="w-full sm:w-auto h-11 px-6 inline-flex items-center justify-center text-sm font-medium text-foreground bg-surface hover:bg-surface/80 border border-border rounded transition-colors"
            >
              {t("home.hero.learnMore")}
            </Link>

            <Link
              href="/login"
              className="w-full sm:w-auto h-11 px-6 inline-flex items-center justify-center text-sm font-medium text-muted hover:text-foreground border border-transparent hover:border-border rounded transition-colors"
            >
              {t("home.hero.signIn")}
            </Link>
          </div>

          {/* Trust points */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-6 border-t border-border/60 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
              {t("home.hero.bilingualSupport")}
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              {t("home.hero.securityValidation")}
            </span>
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-primary" />
              {t("home.hero.voiceIntegration")}
            </span>
          </div>
        </div>
      </section>

      {/* ── 2. Feature Highlights Section (#features) ─────────────────────────── */}
      <section
        id="features"
        className="py-16 sm:py-20 bg-surface/30 border-b border-border scroll-mt-16"
      >
        <div className="site-container">
          <div className="text-center max-w-[680px] mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-bold">
              {t("nav.features")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1.5 mb-2">
              {t("home.features.sectionTitle")}
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {t("home.features.sectionSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Fast & Lightweight */}
            <div className="p-6 bg-background border border-border rounded-xl space-y-3 hover:border-primary/40 transition-colors shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">
                {t("home.features.items.fast.title")}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {t("home.features.items.fast.description")}
              </p>
            </div>

            {/* 2. Modular Architecture */}
            <div className="p-6 bg-background border border-border rounded-xl space-y-3 hover:border-primary/40 transition-colors shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">
                {t("home.features.items.modular.title")}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {t("home.features.items.modular.description")}
              </p>
            </div>

            {/* 3. Accessible & Clean */}
            <div className="p-6 bg-background border border-border rounded-xl space-y-3 hover:border-primary/40 transition-colors shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">
                {t("home.features.items.accessible.title")}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {t("home.features.items.accessible.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. How It Works Section (#about) ─────────────────────────────────── */}
      <section
        id="about"
        className="py-16 sm:py-20 bg-background border-b border-border scroll-mt-16"
      >
        <div className="site-container">
          <div className="text-center max-w-[680px] mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-bold">
              {t("nav.about")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1.5 mb-2">
              {t("home.howItWorks.sectionTitle")}
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {t("home.howItWorks.sectionSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="p-6 bg-surface/50 border border-border rounded-xl space-y-3">
              <span className="text-2xl font-bold text-primary font-mono">01</span>
              <h3 className="text-base font-bold text-foreground">
                {t("home.howItWorks.step1.title")}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {t("home.howItWorks.step1.description")}
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 bg-surface/50 border border-border rounded-xl space-y-3">
              <span className="text-2xl font-bold text-primary font-mono">02</span>
              <h3 className="text-base font-bold text-foreground">
                {t("home.howItWorks.step2.title")}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {t("home.howItWorks.step2.description")}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 bg-surface/50 border border-border rounded-xl space-y-3">
              <span className="text-2xl font-bold text-primary font-mono">03</span>
              <h3 className="text-base font-bold text-foreground">
                {t("home.howItWorks.step3.title")}
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                {t("home.howItWorks.step3.description")}
              </p>
            </div>
          </div>

          {/* CTA Box */}
          <div className="mt-14 p-8 rounded-xl bg-gradient-to-r from-primary/10 via-primary-light/40 to-surface border border-primary/20 text-center space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              {t("home.cta.title")}
            </h3>
            <p className="text-xs sm:text-sm text-muted max-w-[540px] mx-auto leading-relaxed">
              {t("home.cta.subtitle")}
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="h-10 px-6 inline-flex items-center justify-center text-xs sm:text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded transition-colors shadow-xs"
              >
                <span>{t("home.cta.button")}</span>
                <ArrowRight
                  className={`w-4 h-4 ms-2 ${
                    isRTL ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Contact & Support Section (#contact) ─────────────────────────── */}
      <section id="contact" className="py-16 sm:py-20 bg-surface/30 scroll-mt-16">
        <div className="site-container max-w-[840px]">
          <div className="text-center mb-10">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-bold">
              {t("nav.contact")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1.5 mb-2">
              {t("contact.title")}
            </h2>
            <p className="text-xs sm:text-sm text-muted">
              {t("contact.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4 md:col-span-1 text-xs">
              <div className="p-4 bg-background rounded-lg border border-border space-y-1">
                <span className="text-muted block font-medium">
                  {t("contact.info.addressLabel")}
                </span>
                <p className="text-foreground font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Islamabad, Pakistan</span>
                </p>
              </div>

              <div className="p-4 bg-background rounded-lg border border-border space-y-1">
                <span className="text-muted block font-medium">
                  {t("contact.info.emailLabel")}
                </span>
                <p className="text-foreground font-semibold flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>support@competition.dev</span>
                </p>
              </div>

              <div className="p-4 bg-background rounded-lg border border-border space-y-1">
                <span className="text-muted block font-medium">
                  {t("contact.info.hoursLabel")}
                </span>
                <p className="text-foreground font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>24 / 7 Live Support</span>
                </p>
              </div>
            </div>

            <div className="md:col-span-2 bg-background p-6 rounded-xl border border-border shadow-xs">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
