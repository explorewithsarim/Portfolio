import { processSteps } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Process() {
  return (
    <section
      id="approach"
      className="border-b border-slate-200/70 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-[#080D18] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Development Approach"
            title="A Clear Four-Step Build Process"
            description="Every reliable application starts with understanding the underlying business workflow before writing code."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 70}>
              <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#F97316]/45 dark:border-slate-800 dark:bg-[#0C1322]">
                <span className="font-mono text-3xl font-bold text-[#F97316]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
