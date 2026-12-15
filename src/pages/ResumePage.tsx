import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import {
  credentialsData,
  currentlyExploringSkills,
  projectsData,
  skillCategories,
} from '../data/portfolioData';

export function ResumePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Action Bar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-[#F97316] hover:text-[#F97316] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print / Save as PDF
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <article className="print-container rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0C1322] sm:p-10">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {siteConfig.fullName}
          </h1>
          <p className="mt-1 text-base font-semibold text-[#F97316]">
            Full-Stack Web Developer &amp; SaaS Builder
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
            <span>{siteConfig.location}</span>
            <span>&bull;</span>
            <a href={siteConfig.portfolioUrl} className="underline decoration-[#F97316]/50">
              {siteConfig.portfolioUrl}
            </a>
            <span>&bull;</span>
            <a href={siteConfig.githubUrl} className="underline decoration-[#F97316]/50">
              github.com/explorewithsarim
            </a>
            {siteConfig.EMAIL_ADDRESS ? (
              <>
                <span>&bull;</span>
                <span>{siteConfig.EMAIL_ADDRESS}</span>
              </>
            ) : null}
          </div>
        </header>

        <section className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#F97316]">Profile</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            Computer Science undergraduate and full-stack MERN developer based in Karachi,
            Pakistan. Focused on building responsive web applications, business management systems,
            and multi-tenant SaaS platforms that solve real operational problems.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#F97316]">
            Technical Skills
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="text-sm">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {cat.title}:{' '}
                </span>
                <span className="text-slate-600 dark:text-slate-300">
                  {cat.items.map((item) => item.name).join(', ')}
                </span>
              </div>
            ))}
            <div className="text-sm sm:col-span-2">
              <span className="font-semibold text-slate-900 dark:text-white">
                Currently Exploring:{' '}
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                {currentlyExploringSkills.map((item) => item.name).join(', ')}
              </span>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#F97316]">Projects</h2>
          <div className="mt-3 space-y-4">
            {projectsData.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {project.title}{' '}
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      ({project.status})
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.techStack.join(' • ')}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary} Key features: {project.features.slice(0, 5).join(', ')}.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#F97316]">
            Education &amp; Training
          </h2>
          <div className="mt-3 space-y-2.5">
            {credentialsData.map((cred) => (
              <div key={cred.id} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {cred.title}
                  </span>{' '}
                  <span className="text-slate-600 dark:text-slate-300">— {cred.institution}</span>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">{cred.period}</span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
