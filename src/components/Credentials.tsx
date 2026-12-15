import { Award, CheckCircle2, GraduationCap } from 'lucide-react';
import { credentialsData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Credentials() {
  return (
    <section
      id="credentials"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education & Training"
            title="Academic Background & Certifications"
            description="Formal computer science education paired with hands-on software engineering and digital marketing training."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {credentialsData.map((item, idx) => {
            const isEducation = item.type === 'Education';
            const Icon = isEducation ? GraduationCap : Award;

            return (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-[#F97316]/45 dark:border-slate-800 dark:bg-[#0C1322]">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F97316]/10 px-3 py-1 text-xs font-semibold text-[#F97316]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.type}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {item.institution}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {item.certificateImage ? (
                      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                        <img
                          src={item.certificateImage}
                          alt={`${item.title} certificate from ${item.institution}`}
                          loading="lazy"
                          className="h-44 w-full object-cover"
                        />
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-5 border-t border-slate-200 pt-3.5 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Status: <span className="text-[#F97316]">{item.status}</span>
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
