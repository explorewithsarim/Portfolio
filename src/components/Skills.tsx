import { Sparkles } from 'lucide-react';
import { currentlyExploringSkills, skillCategories } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { SkillIcon } from './SkillIcon';

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools & Technologies I Build With"
            description="A practical full-stack toolkit focused on the MERN ecosystem, clean UI engineering, and digital product foundations."
          />
        </Reveal>

        {/* Categorized Skill Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delayMs={idx * 60}
              className={idx === skillCategories.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-[#F97316]/40 dark:border-slate-800 dark:bg-[#0C1322]">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 shadow-2xs transition hover:border-[#F97316]/40 dark:border-slate-800 dark:bg-[#111A2E] dark:text-slate-200 sm:text-sm"
                    >
                      <SkillIcon id={skill.icon} className="h-4 w-4 shrink-0" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Currently Exploring — Honestly distinguished from core stack */}
        <Reveal delayMs={140} className="mt-8">
          <div className="rounded-2xl border border-dashed border-[#F97316]/40 bg-[#F97316]/[0.04] p-6 dark:bg-[#F97316]/[0.05]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Currently Exploring
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Technologies I am actively learning and experimenting with to expand into SSR,
                  cross-platform mobile apps, and relational databases.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {currentlyExploringSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#0D1526] dark:text-slate-200 sm:text-sm"
                  >
                    <SkillIcon id={skill.icon} className="h-4 w-4 shrink-0" />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
