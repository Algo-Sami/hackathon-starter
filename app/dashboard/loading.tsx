export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-slate-950 flex flex-col md:flex-row font-sans">
      {/* Sidebar skeleton */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 space-y-6 hidden md:block">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="space-y-1.5">
            <div className="w-24 h-3 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
            <div className="w-16 h-2 bg-slate-100 dark:bg-slate-850 rounded animate-pulse" />
          </div>
        </div>
        <div className="space-y-2 pt-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-9 rounded-xl bg-slate-100 dark:bg-slate-800/60 animate-pulse"
            />
          ))}
        </div>
      </aside>

      {/* Main content skeleton */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 px-6 sm:px-8 flex items-center justify-between">
          <div className="w-32 h-6 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
            <div className="w-24 h-4 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />
          </div>
        </header>

        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-8 max-w-7xl w-full mx-auto">
          {/* Welcome banner skeleton */}
          <div className="h-44 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-8 space-y-4 animate-pulse">
            <div className="w-36 h-5 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="w-64 h-8 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="w-96 h-4 bg-slate-100 dark:bg-slate-800/60 rounded" />
          </div>

          {/* Stats cards skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-32 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-3 animate-pulse"
              >
                <div className="w-20 h-3 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="w-16 h-7 bg-slate-200 dark:bg-slate-800 rounded" />
              </div>
            ))}
          </div>

          {/* Table skeleton */}
          <div className="h-80 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 animate-pulse" />
        </main>
      </div>
    </div>
  );
}
