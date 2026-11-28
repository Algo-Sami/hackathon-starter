import { Loader2 } from "lucide-react";

export default function GlobalLoading() {
  return (
    <div className="min-h-[60vh] flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0a1128] via-indigo-900 to-blue-600 flex items-center justify-center text-white font-extrabold text-base shadow-md">
          <span>E</span>
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center shadow-xs">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
        </div>
      </div>
      <h3 className="text-sm font-bold text-[#0a1128] dark:text-white">
        Loading Employee Hub...
      </h3>
      <p className="text-xs text-slate-400 mt-0.5">
        Fetching workforce records & security context
      </p>
    </div>
  );
}
