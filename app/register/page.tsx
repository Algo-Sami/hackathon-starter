import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { AuthCardHeader } from "@/components/auth/AuthCardHeader";
import { BackToHomeLink } from "@/components/auth/BackToHomeLink";
import { getServerTranslation } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export async function generateMetadata() {
  const { t } = await getServerTranslation();
  return {
    title: t("auth.register.title", "Create an account"),
  };
}

export default async function RegisterPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex-1 flex flex-col items-center justify-center py-10 sm:py-14 px-4 bg-gradient-to-b from-[#f8fbff] via-[#eef6ff]/50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 relative overflow-hidden">
      {/* ── Ambient Background Accents matching Employee Hub Landing Page ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-300/20 via-blue-400/20 to-purple-400/15 rounded-full blur-[90px]" />
        <div className="absolute bottom-10 -right-20 w-80 h-80 bg-purple-300/15 rounded-full blur-[80px]" />
        <div className="absolute top-1/3 -left-20 w-80 h-80 bg-cyan-200/20 rounded-full blur-[80px]" />
      </div>

      {/* Top right language switcher on auth page */}
      <div className="absolute top-5 end-5 z-20">
        <LanguageSwitcher size="sm" />
      </div>

      <div className="w-full max-w-[450px] relative z-10">
        {/* Header: Logo + Title + Subtitle above card */}
        <AuthCardHeader
          titleKey="auth.register.title"
          subtitleKey="auth.register.subtitle"
        />

        {/* Form Card with Modern SaaS Rounded Corners & Subtle Shadow */}
        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-[0_12px_35px_rgba(0,0,0,0.06)]">
          <RegisterForm />
        </div>

        {/* Back to Home */}
        <BackToHomeLink textKey="auth.register.backHome" />
      </div>
    </div>
  );
}
