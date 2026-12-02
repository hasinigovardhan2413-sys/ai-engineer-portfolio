import {useEffect} from 'react';
import {Cpu, ExternalLink, Github, Mail, X} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl, sanitizeMailtoAddress} from '../lib/firebase';
import type {ProjectItem} from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const {profile} = usePortfolio();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const githubHref = sanitizeExternalUrl(project.githubUrl);
  const demoHref = sanitizeExternalUrl(project.liveDemoUrl);
  const imgHref = sanitizeExternalUrl(project.imageUrl);
  const safeEmail = sanitizeMailtoAddress(profile.emailAddress);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060914]">
          {imgHref ? (
            <img
              src={imgHref}
              alt={`${project.title} preview`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#131C31] to-[#1E1B4B] p-6 text-center">
              <Cpu className="h-10 w-10 text-cyan-400 mb-2" aria-hidden="true" />
              <p className="font-display text-base font-semibold text-slate-100">
                {project.title}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-slate-950/80 text-white transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="font-medium text-violet-700 dark:text-cyan-400">
              {project.category}
            </span>
            <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {project.completionDate}
            </span>
          </div>
          <h3
            id="project-modal-title"
            className="mt-1.5 font-display text-2xl font-bold text-slate-950 dark:text-slate-50"
          >
            {project.title}
          </h3>

          <div className="mt-4 space-y-4">
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                Project Overview
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                Problem Statement
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.problemStatement}
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                My Contribution
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.contribution}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Technologies Used
            </p>
            <p className="mt-1.5 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {(!githubHref || !demoHref) && (
            <p className="mt-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#060914] px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              GitHub or Live Demo URL can be added anytime from the{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">/admin</span>{' '}
              dashboard. No placeholder 404 links are shown.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0F172A] px-4 py-2 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors hover:border-cyan-500 whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}

            {demoHref && (
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}

            {(!githubHref || !demoHref) && (
              <a
                href={`mailto:${safeEmail}?subject=${encodeURIComponent(
                  `Project Walkthrough Request: ${project.title}`,
                )}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Request Code / Walkthrough</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
