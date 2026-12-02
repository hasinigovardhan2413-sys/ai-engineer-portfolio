import {type MouseEvent} from 'react';
import {ArrowUp, Github, Linkedin, Lock, Moon, Sun} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl} from '../lib/firebase';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'Internships', href: '#experience'},
  {label: 'Certifications', href: '#certifications'},
  {label: 'Courses', href: '#courses'},
  {label: 'Achievements', href: '#achievements'},
  {label: 'Education', href: '#education'},
  {label: 'Contact', href: '#contact'},
];

export function Footer({theme, onToggleTheme, onNavigate}: FooterProps) {
  const {profile} = usePortfolio();
  const currentYear = new Date().getFullYear();

  const githubHref = sanitizeExternalUrl(profile.githubUrl);
  const linkedinHref = sanitizeExternalUrl(profile.linkedinUrl);

  const handleAdminClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/admin');
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#050812]">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-slate-100"
            >
              {profile.fullName}
            </a>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {profile.primaryRole} · B.Tech CSE (Artificial Intelligence)
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-slate-950 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 dark:border-slate-800/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            © {currentYear} {profile.fullName}. Powered by React, TypeScript &amp; Firebase.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-slate-700 dark:text-slate-300 transition-colors hover:border-cyan-500 hover:text-slate-950 dark:hover:text-cyan-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {linkedinHref && (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-slate-700 dark:text-slate-300 transition-colors hover:border-cyan-500 hover:text-slate-950 dark:hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <a
              href="/admin"
              onClick={handleAdminClick}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-3 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-violet-500 hover:text-slate-950 dark:hover:text-cyan-300"
            >
              <Lock className="h-3.5 w-3.5 text-violet-500 dark:text-cyan-400" aria-hidden="true" />
              <span>Admin</span>
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-3 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-cyan-500"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-slate-700 dark:text-slate-300 transition-colors hover:border-cyan-500 hover:text-slate-950 dark:hover:text-cyan-300"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
