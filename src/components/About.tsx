import { BookOpen, Code2, Compass, GraduationCap, Lightbulb } from 'lucide-react';
import { aboutContent } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const highlightIcons = [GraduationCap, BookOpen, Code2, Lightbulb] as const;

export function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#080D18] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title={aboutContent.heading}
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0C1322] sm:p-8">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'text-base font-medium leading-relaxed text-slate-800 dark:text-slate-200 sm:text-lg'
                      : 'text-base leading-relaxed text-slate-600 dark:text-slate-400'
                  }
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <span className="inline-flex items-center gap-2 rounded-lg bg-[#F97316]/10 px-3 py-1.5 text-xs font-semibold text-[#F97316]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Continuous Learning &amp; Business-First Engineering
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Based in Karachi, Pakistan • Available for Web &amp; SaaS Projects
                </span>
              </div>
            </div>
          </Reveal>

          {/* Structured Highlights */}
          <Reveal className="lg:col-span-5" delayMs={160}>
            <div className="grid gap-4">
              {aboutContent.highlights.map((item, idx) => {
                const Icon = highlightIcons[idx] ?? Lightbulb;
                return (
                  <div
                    key={item.label}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#F97316]/40 dark:border-slate-800 dark:bg-[#0C1322]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F97316]/10 text-[#F97316]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.label}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
