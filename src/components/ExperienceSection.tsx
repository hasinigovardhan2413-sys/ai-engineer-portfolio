import {Briefcase} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';

export function ExperienceSection() {
  const {internships} = usePortfolio();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
            Internships
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
          >
            Practical industry training in machine learning and data analytics.
          </h2>
        </div>

        {internships.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-8 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No internships published yet. Add internships from /admin.
            </p>
          </div>
        ) : (
          <div className="relative mt-12 space-y-8 pl-8 sm:pl-10 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
            {internships.map((item) => (
              <article key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-10 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-violet-500/60 dark:border-cyan-400/60 bg-slate-50 dark:bg-[#060914]"
                >
                  <span className="h-2 w-2 rounded-full bg-violet-600 dark:bg-cyan-400" />
                </span>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 sm:p-8 transition-colors duration-150 hover:border-slate-300 dark:hover:border-slate-700">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-cyan-400">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.organization}</span>
                        <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-600 dark:text-slate-400">{item.type}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-950 dark:text-slate-50">
                        {item.role}
                      </h3>
                    </div>

                    <p className="font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums shrink-0">
                      {item.period}
                    </p>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-violet-700 dark:text-cyan-400 pt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.technologies.join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
