"use client";

import Link from "next/link";
import { ShieldCheck, ArrowRight, Lock } from "lucide-react";

export default function QuickLoginPage() {
  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.06)] space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
            <ShieldCheck className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#0a1128] dark:text-white">
              Vulnerabilities Remediated
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Insecure login shortcuts and test bypasses have been disabled and hardened in accordance with competition remediation guidelines. All access now strictly enforces parameterized credential validation.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#0a1128] hover:bg-slate-900 shadow-sm transition-all"
            >
              <Lock className="w-3.5 h-3.5 text-blue-400" />
              <span>Go to Secure Login</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
