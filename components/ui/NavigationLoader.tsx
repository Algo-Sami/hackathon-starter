"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export function NavigationLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  // When pathname or search params change, route transition is complete
  useEffect(() => {
    setIsLoading(false);
    setProgress(100);
    const timer = setTimeout(() => {
      setProgress(0);
    }, 250);
    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  // Listen to internal link clicks and custom loading events
  useEffect(() => {
    let progressInterval: NodeJS.Timeout;

    const startLoading = () => {
      setIsLoading(true);
      setProgress(15);
      progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 85) {
            clearInterval(progressInterval);
            return 85;
          }
          return prev + Math.floor(Math.random() * 12) + 6;
        });
      }, 120);
    };

    const stopLoading = () => {
      clearInterval(progressInterval);
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        setProgress(0);
      }, 200);
    };

    // Global click listener on internal links
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");

      if (!anchor) return;
      const href = anchor.getAttribute("href");

      // Skip external, empty, hash, download, or new tab links
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      ) {
        return;
      }

      // If clicking same path and no query change, ignore
      if (href === pathname && !href.includes("?")) {
        return;
      }

      startLoading();
    };

    const handleFormSubmit = () => {
      startLoading();
    };

    // Global custom events for button clicks / action triggers
    window.addEventListener("app:start-loading", startLoading);
    window.addEventListener("app:stop-loading", stopLoading);
    document.addEventListener("click", handleLinkClick);
    document.addEventListener("submit", handleFormSubmit);

    return () => {
      clearInterval(progressInterval);
      window.removeEventListener("app:start-loading", startLoading);
      window.removeEventListener("app:stop-loading", stopLoading);
      document.removeEventListener("click", handleLinkClick);
      document.removeEventListener("submit", handleFormSubmit);
    };
  }, [pathname]);

  if (!isLoading && progress === 0) return null;

  return (
    <>
      {/* ── Top Viewport Progress Bar ── */}
      <div className="fixed top-0 left-0 right-0 z-[99999] h-1 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 transition-all duration-200 ease-out shadow-[0_0_12px_rgba(37,99,235,0.8)]"
          style={{
            width: `${progress}%`,
            opacity: progress === 100 ? 0 : 1,
          }}
        />
      </div>

      {/* ── Floating Centered Loader Badge (when loading takes time) ── */}
      {isLoading && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[99998] pointer-events-none animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0a1128]/95 text-white shadow-[0_8px_25px_rgba(10,17,40,0.3)] backdrop-blur-md border border-slate-700/60 text-xs font-semibold select-none">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
            <span>Loading workspace...</span>
          </div>
        </div>
      )}
    </>
  );
}
