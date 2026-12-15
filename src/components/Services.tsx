import {
  Building2,
  Check,
  Globe,
  Layers,
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { servicesData, type ServiceItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-6 w-6 text-[#F97316]';
  switch (name) {
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'layout-dashboard':
      return <LayoutDashboard className={cls} aria-hidden="true" />;
    case 'shopping-bag':
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

export function Services() {
  return (
    <section
      id="services"
      className="border-b border-slate-200/70 bg-white py-20 dark:border-slate-800/70 dark:bg-[#070B14] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What I Do"
            title="Services Built Around Business Outcomes"
            description="From clean marketing websites to multi-tenant SaaS operations, every build focuses on usability, maintainability, and measurable value."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 60}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-[#F97316]/45 dark:border-slate-800 dark:bg-[#0C1322]">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F97316]/10">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
