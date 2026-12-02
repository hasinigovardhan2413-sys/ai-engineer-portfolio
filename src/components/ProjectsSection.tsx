import {useEffect, useMemo, useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowUpRight, Cpu, ExternalLink, Github} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl} from '../lib/firebase';
import type {ProjectItem} from '../types/portfolio';
import {ProjectModal} from './ProjectModal';

export function ProjectsSection() {
  const {projects} = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  useEffect(() => {
    if (!categories.includes(selectedCategory)) {
      setSelectedCategory('All');
    }
  }, [categories, selectedCategory]);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              Selected Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Applied machine learning, computer vision, and NLP builds.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1120] p-1"
          >
            {categories.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selectedCategory === filter}
                onClick={() => setSelectedCategory(filter)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                  selectedCategory === filter
                    ? 'bg-white dark:bg-violet-600 text-slate-950 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-10 text-center">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              No projects in this category yet
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Add new projects anytime via the /admin dashboard.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const githubHref = sanitizeExternalUrl(project.githubUrl);
              const demoHref = sanitizeExternalUrl(project.liveDemoUrl);
              const imgHref = sanitizeExternalUrl(project.imageUrl);

              return (
                <motion.article
                  key={project.id}
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 16}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-60px'}}
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] transition-all duration-200 hover:-translate-y-1 hover:border-violet-400/70 dark:hover:border-cyan-500/50 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-cyan-950/20"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060914] border-b border-slate-200 dark:border-slate-800">
                    {imgHref && !failedImages[project.id] ? (
                      <img
                        src={imgHref}
                        alt={`${project.title} visualization`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#131C31] to-[#1E1B4B] p-6 text-center">
                        <Cpu className="h-10 w-10 text-cyan-400 mb-2" aria-hidden="true" />
                        <p className="font-display text-base font-semibold text-slate-100">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-violet-700 dark:text-cyan-400">
                          {project.category}
                        </span>
                        <span className="font-mono tabular-nums">
                          {project.completionDate}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-950 dark:text-slate-50">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        {project.description}
                      </p>

                      <div className="mt-5 space-y-3 border-t border-slate-200/80 dark:border-slate-800/80 pt-4 text-sm">
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            Problem Statement
                          </p>
                          <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {project.problemStatement}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            My Contribution
                          </p>
                          <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {project.contribution}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-slate-200/80 dark:border-slate-800/80 pt-3.5">
                        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {githubHref ? (
                          <a
                            href={githubHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors duration-150 hover:border-slate-400 dark:hover:border-slate-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors duration-150 hover:border-violet-400 dark:hover:border-cyan-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </button>
                        )}

                        {demoHref ? (
                          <a
                            href={demoHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-slate-700 dark:text-cyan-400 transition-colors hover:text-violet-700 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500 rounded-sm px-1"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
