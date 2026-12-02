import {type MouseEvent, useEffect, useState} from 'react';
import {Download, Lock, Menu, Moon, Sun, X} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl} from '../lib/firebase';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

const PRIMARY_NAV = [
  {label: 'About', href: '#about'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'Internships', href: '#experience'},
  {label: 'Contact', href: '#contact'},
];

const SECONDARY_MOBILE_NAV = [
  {label: 'Certifications', href: '#certifications'},
  {label: 'Courses', href: '#courses'},
  {label: 'Achievements', href: '#achievements'},
  {label: 'Education', href: '#education'},
];

export function Navbar({theme, onToggleTheme, onNavigate}: NavbarProps) {
  const {profile} = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const resumeHref = sanitizeExternalUrl(profile.resumeUrl) || '/resume.pdf';
  const isLocalResume = resumeHref.startsWith('/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleAdminLink = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate('/admin');
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-slate-50/90 dark:bg-[#060914]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80'
          : 'bg-slate-50/75 dark:bg-[#060914]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 rounded-sm"
        >
          {profile.fullName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-950 dark:hover:text-cyan-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-cyan-500 after:transition-transform after:duration-150 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center shrink-0">
          <a
            href={resumeHref}
            download={isLocalResume ? 'Bhagya_Sri_Ganugula_Resume.pdf' : undefined}
            target={isLocalResume ? undefined : '_blank'}
            rel={isLocalResume ? undefined : 'noopener noreferrer'}
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 transition-colors duration-150 hover:border-slate-300 dark:hover:border-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="md:hidden border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B1120] px-4 py-5"
        >
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1">
            {[...PRIMARY_NAV, ...SECONDARY_MOBILE_NAV].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors duration-150 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-950 dark:hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-cyan-500/50"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-violet-600" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <a
              href="/admin"
              onClick={handleAdminLink}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-violet-500"
            >
              <Lock className="h-4 w-4 text-violet-500 dark:text-cyan-400" aria-hidden="true" />
              <span>Admin</span>
            </a>

            <a
              href={resumeHref}
              download={isLocalResume ? 'Bhagya_Sri_Ganugula_Resume.pdf' : undefined}
              target={isLocalResume ? undefined : '_blank'}
              rel={isLocalResume ? undefined : 'noopener noreferrer'}
              onClick={handleNavClick}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
