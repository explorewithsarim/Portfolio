import { ArrowLeft, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="flex min-h-[72vh] items-center justify-center px-4 py-20 sm:px-6">
      <div className="max-w-lg text-center">
        <span className="inline-flex items-center rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#F97316]">
          ERROR 404
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          The page you are looking for doesn&apos;t exist or may have been moved. You can head back
          to the main portfolio or explore featured projects.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#F97316] hover:text-[#F97316] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
