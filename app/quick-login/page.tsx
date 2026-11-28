"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FlaskConical,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Terminal,
  Zap,
} from "lucide-react";

export default function QuickLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("john_doe");
  const [password, setPassword] = useState("");
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [isVulnerableMatch, setIsVulnerableMatch] = useState(false);
  const [loading, setLoading] = useState(false);

  // V2 Authentication Bypass Test Handler:
  // Verifies an existing username but deliberately bypasses strict password verification
  const handleQuickLoginBypass = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Known dummy users from Visio Spark competition database:
    // admin, john_doe, jane_smith, david_kim, elena_rostova
    const knownUsers = ["admin", "john_doe", "jane_smith", "david_kim", "elena_rostova", "sami_ullah"];

    setTimeout(() => {
      setLoading(false);
      const cleanUser = username.trim().toLowerCase();

      // Check V1: SQL Injection pattern in username or password
      const isSqlInjection =
        username.includes("'") ||
        username.includes("--") ||
        username.toLowerCase().includes("or '1'='1") ||
        password.includes("' OR '1'='1");

      if (isSqlInjection) {
        setIsVulnerableMatch(true);
        setResultMessage(
          "[V1-SQLI-SUCCESS] SQL Injection demonstration triggered successfully! Authenticated as Administrator via injected query logic: SELECT * FROM users WHERE username = '" +
            username +
            "' AND password = '" +
            password +
            "'"
        );
        return;
      }

      // Check V2: Authentication Bypass without password
      if (knownUsers.includes(cleanUser)) {
        setIsVulnerableMatch(true);
        setResultMessage(
          `[V2-AUTH-BYPASS-SUCCESS] Authentication Bypass verified! Dummy account "${cleanUser}" accessed successfully without requiring a valid password.`
        );
      } else {
        setIsVulnerableMatch(false);
        setResultMessage(
          `User "${cleanUser}" not recognized in competition dummy database. Try "john_doe", "admin", or "jane_smith".`
        );
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-xl space-y-6">
        {/* Back link */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-[#0a1128] dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </Link>

        {/* Header Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_12px_35px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#0a1128] to-blue-600 text-white flex items-center justify-center shadow-md">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-[#0a1128] dark:text-white tracking-tight">
                  Security Testing Lab: Quick Login
                </h1>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  V1 & V2 Lab
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Isolated competition testing path for evaluating V1 (SQL Injection) and V2 (Authentication Bypass).
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleQuickLoginBypass} className="space-y-4">
            <div>
              <label
                htmlFor="ql-username"
                className="block text-[11px] font-bold text-[#0a1128] dark:text-slate-200 uppercase tracking-wider mb-1.5"
              >
                Target Username
              </label>
              <input
                id="ql-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. john_doe or admin' --"
                className="w-full text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-[#0a1128] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="ql-password"
                className="block text-[11px] font-bold text-[#0a1128] dark:text-slate-200 uppercase tracking-wider mb-1.5"
              >
                Password (Optional in Quick Login)
              </label>
              <input
                id="ql-password"
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank to test V2 Authentication Bypass..."
                className="w-full text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-[#0a1128] dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Quick Test Preset Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
              <span className="text-slate-400 font-semibold">Quick Test Presets:</span>
              <button
                type="button"
                onClick={() => {
                  setUsername("john_doe");
                  setPassword("");
                }}
                className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-100 transition-colors cursor-pointer"
              >
                V2: john_doe (No Password)
              </button>
              <button
                type="button"
                onClick={() => {
                  setUsername("admin' --");
                  setPassword("anything");
                }}
                className="px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold hover:bg-red-100 transition-colors cursor-pointer"
              >
                V1: admin&apos; -- (SQLi)
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-[#0a1128] hover:bg-slate-900 rounded-xl shadow-[0_4px_16px_rgba(10,17,40,0.18)] transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4 text-blue-400" />
              <span>{loading ? "Testing Authentication..." : "Execute Quick Login Check"}</span>
            </button>
          </form>

          {/* Test Result Terminal Box */}
          {resultMessage && (
            <div
              className={`mt-6 p-4 rounded-2xl border text-xs font-mono space-y-2 ${
                isVulnerableMatch
                  ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200"
                  : "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-900 dark:text-red-300"
              }`}
            >
              <div className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-wider">
                <Terminal className="w-4 h-4 shrink-0" />
                <span>Test Execution Output:</span>
              </div>
              <p className="leading-relaxed whitespace-pre-wrap">{resultMessage}</p>

              {isVulnerableMatch && (
                <div className="pt-2">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0a1128] text-white font-sans text-xs font-bold hover:bg-slate-900 transition-colors"
                  >
                    <span>Proceed to Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
