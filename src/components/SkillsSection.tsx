import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Wrench,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import type {SkillCategoryName} from '../types/portfolio';

const CATEGORY_ICONS: Record<SkillCategoryName, typeof Code2> = {
  Programming: Code2,
  'AI/ML': BrainCircuit,
  'Data Science': BarChart3,
  Tools: Wrench,
  Databases: Database,
};

export function SkillsSection() {
  const {skills} = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<'all' | string>('all');

  const visibleGroups =
    activeCategory === 'all'
      ? skills
      : skills.filter((group) => group.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Core competencies across programming, AI/ML, data science, tools, and databases.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1120] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                activeCategory === 'all'
                  ? 'bg-white dark:bg-violet-600 text-slate-950 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              All
            </button>
            {skills.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === group.id}
                onClick={() => setActiveCategory(group.id)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                  activeCategory === group.id
                    ? 'bg-white dark:bg-violet-600 text-slate-950 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1
              ? 'max-w-2xl'
              : 'md:grid-cols-2 lg:grid-cols-6'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.category] ?? Code2;
            const colSpanClass =
              visibleGroups.length === 5
                ? idx < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3'
                : visibleGroups.length === 1
                  ? ''
                  : 'lg:col-span-3';

            return (
              <motion.article
                key={group.id}
                initial={shouldReduceMotion ? false : {opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.28,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpanClass} rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 sm:p-7 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-400/60 dark:hover:border-cyan-500/40`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-slate-100">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {group.summary}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A] text-violet-600 dark:text-cyan-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-cyan-400 shrink-0"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
