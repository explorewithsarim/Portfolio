import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { navLinks } from '../data/portfolioData';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const handleSectionNav = (sectionId: string) => {
    setMobileOpen(false);
    if (isHomePage) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const renderResumeButton = (isMobile = false) => {
    const baseClass = isMobile
      ? 'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]'
      : 'inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#F97316]/25 transition hover:bg-[#EA580C]';

    if (siteConfig.RESUME_URL) {
      return (
        <a
          href={siteConfig.RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          download
          className={baseClass}
        >
          <FileDown className="h-4 w-4" aria-hidden="true" />
          Resume
        </a>
      );
    }

    return (
      <Link to="/resume" onClick={() => setMobileOpen(false)} className={baseClass}>
        <FileDown className="h-4 w-4" aria-hidden="true" />
        Resume
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070B14]/90">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            if (isHomePage) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          SARIM<span className="text-[#F97316]">.DEV</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeSection === link.id;
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleSectionNav(link.id)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#F97316]/10 text-[#F97316]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
            )}
          </button>
          {renderResumeButton(false)}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 dark:border-slate-800 dark:bg-[#070B14] md:hidden">
          <ul className="space-y-1">
            {navLinks.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleSectionNav(link.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#F97316]/10 text-[#F97316]'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
            {renderResumeButton(true)}
          </div>
        </div>
      ) : null}
    </header>
  );
}
