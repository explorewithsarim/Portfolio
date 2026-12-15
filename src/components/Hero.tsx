import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { heroTitles } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const architectureModules = [
  {
    id: 'multi-tenant',
    label: 'Multi-Tenant SaaS',
    file: 'tenant.middleware.ts',
    lines: [
      'export async function resolveTenant(req, res, next) {',
      '  const orgId = req.user.organizationId;',
      '  if (!orgId) return res.status(403).json({ error: "Tenant required" });',
      '  req.tenantScope = { organizationId: orgId };',
      '  next();',
      '}',
    ],
    highlights: ['Role-based dashboards', 'Isolated tenant records', 'Secure JWT sessions'],
  },
  {
    id: 'booking-ledger',
    label: 'Booking & Ledgers',
    file: 'booking.service.ts',
    lines: [
      'const conflict = await Booking.findOne({',
      '  hallId, date, slot, status: { $ne: "cancelled" }',
      '});',
      'if (conflict) throw new ConflictError("Slot already reserved");',
      'return await Booking.create({ ...payload, balanceDue });',
    ],
    highlights: ['Double-booking prevention', 'Advance & udhaar tracking', 'Shift reconciliation'],
  },
  {
    id: 'reporting',
    label: 'Financial Reports',
    file: 'reports.controller.ts',
    lines: [
      'const summary = await Ledger.aggregate([',
      '  { $match: { organizationId, month } },',
      '  { $group: { _id: "$type", total: { $sum: "$amount" } } }',
      ']);',
      'return exportReport(summary, format); // PDF | CSV',
    ],
    highlights: ['Daily & monthly P&L', 'PDF & CSV generation', 'Expense categorization'],
  },
] as const;

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(heroTitles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<(typeof architectureModules)[number]['id']>('multi-tenant');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedText(heroTitles[0]);
      return;
    }

    const currentFull = heroTitles[titleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentFull.length) {
          setDisplayedText(currentFull.slice(0, displayedText.length + 1));
        } else {
          window.setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentFull.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % heroTitles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex]);

  const whatsAppHref = getWhatsAppUrl(
    'Assalam-o-Alaikum Sarim, I visited your portfolio and would like to discuss a project.'
  );
  const currentModule =
    architectureModules.find((mod) => mod.id === activeTab) ?? architectureModules[0];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-grid-pattern dark:border-slate-800/70"
    >
      {/* Subtle radial accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#F97316]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" aria-hidden="true" />
              HELLO, I&apos;M MUHAMMAD SARIM
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Building Digital Experiences That{' '}
              <span className="text-[#F97316]">Solve Real Problems.</span>
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-lg font-semibold text-slate-800 dark:text-slate-200 sm:text-xl">
              <span className="font-mono text-[#F97316]">&gt;</span>
              <span aria-live="polite" className="min-h-[1.75rem]">
                {displayedText}
                <span className="animate-cursor ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-[#F97316]" />
              </span>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              I&apos;m a Karachi-based developer passionate about building modern web applications,
              scalable SaaS solutions, and digital experiences that help businesses grow.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#F97316]/25 transition hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-[#F97316]/60 hover:text-[#F97316] dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-[#F97316]/60 dark:hover:text-[#F97316]"
              >
                Let&apos;s Work Together
              </button>
            </div>

            {/* Social & Location Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-[#F97316]" />
                GitHub
              </a>

              {siteConfig.LINKEDIN_URL ? (
                <a
                  href={siteConfig.LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#F97316]" />
                  LinkedIn
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  title="LinkedIn URL placeholder — configure VITE_LINKEDIN_URL"
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-slate-500 transition hover:border-[#F97316]/50 hover:text-slate-700 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn (Setup Pending)
                </button>
              )}

              {whatsAppHref ? (
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  WhatsApp Contact
                </button>
              )}

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:ml-auto">
                <MapPin className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </div>
          </div>

          {/* Right Interactive Code / SaaS Architecture Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0B1120] dark:shadow-black/40">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between rounded-t-xl border-b border-slate-200 bg-slate-100/80 px-4 py-3 dark:border-slate-800 dark:bg-[#0F172A]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" aria-hidden="true" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  <span>{currentModule.file}</span>
                </div>
              </div>

              {/* Module Tabs */}
              <div className="flex gap-1 border-b border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-[#090F1D]">
                {architectureModules.map((mod) => {
                  const selected = mod.id === activeTab;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveTab(mod.id)}
                      className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                        selected
                          ? 'bg-[#F97316] text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-200'
                      }`}
                    >
                      {mod.label}
                    </button>
                  );
                })}
              </div>

              {/* Code Snippet Area */}
              <div className="bg-[#090E1A] p-4 font-mono text-xs leading-relaxed text-slate-300 sm:p-5">
                {currentModule.lines.map((line, idx) => (
                  <div key={line} className="flex gap-3">
                    <span className="w-4 select-none text-right text-slate-600">{idx + 1}</span>
                    <span className="break-all text-slate-200">{line}</span>
                  </div>
                ))}
              </div>

              {/* Module Capabilities */}
              <div className="space-y-2.5 rounded-b-xl bg-slate-50 p-4 dark:bg-[#0D1526]">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    Core SaaS Capabilities
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Database className="h-3 w-3" aria-hidden="true" />
                    MERN
                  </span>
                </div>

                <ul className="space-y-1.5">
                  {currentModule.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                  <span>Designed around real Pakistani &amp; global business workflows.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
