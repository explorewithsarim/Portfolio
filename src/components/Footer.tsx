import { Link, useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { navLinks } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const handleNav = (id: string) => {
    if (isHomePage) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-[#060913]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              to="/"
              className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              SARIM<span className="text-[#F97316]">.DEV</span>
            </Link>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Designed and developed with passion by Muhammad Sarim.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="text-sm font-medium text-slate-600 transition hover:text-[#F97316] dark:text-slate-400 dark:hover:text-[#F97316]"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muhammad Sarim GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-[#F97316] hover:text-[#F97316] dark:border-slate-800 dark:text-slate-400"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            {siteConfig.LINKEDIN_URL ? (
              <a
                href={siteConfig.LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Sarim LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-[#F97316] hover:text-[#F97316] dark:border-slate-800 dark:text-slate-400"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            ) : (
              <span
                title="LinkedIn URL placeholder — configure VITE_LINKEDIN_URL"
                aria-label="LinkedIn URL not configured yet"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-dashed border-slate-300 text-slate-400 dark:border-slate-700 dark:text-slate-600"
              >
                <LinkedInIcon className="h-4 w-4" />
              </span>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.fullName}. All rights reserved.
          </p>
          <p>Karachi, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
