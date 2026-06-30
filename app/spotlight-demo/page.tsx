import SpotlightBackground from "@/components/ui/spotlight-background";

export default function SpotlightDemo() {
  return (
      <div className="relative w-full h-screen bg-white dark:bg-slate-950 overflow-hidden flex items-center justify-center">
        <SpotlightBackground />
        
        <div className="relative z-10 max-w-2xl px-4 text-center">
          <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50/50 px-3 py-1 text-xs font-medium text-blue-600 dark:border-blue-900/30 dark:bg-blue-900/20 dark:text-blue-400 mb-6">
            Interactive Background
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-7xl mb-6">
            Focus on <span className="text-blue-500">Excellence</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 md:text-xl leading-relaxed mb-10">
            A smooth, interactive glowing light that follows your cursor, creating a premium and dynamic experience for your users.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-xl transition-all hover:bg-slate-800 hover:shadow-2xl dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
              Get Started
            </button>
            <button className="rounded-full border border-slate-200 bg-white/50 px-8 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-all hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50 dark:text-white dark:hover:bg-slate-900">
              View Documentation
            </button>
          </div>
        </div>
      </div>
  );
}
