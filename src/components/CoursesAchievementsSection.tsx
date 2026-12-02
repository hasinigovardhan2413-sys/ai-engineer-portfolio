import {BookOpen, ExternalLink, Trophy} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl} from '../lib/firebase';

export function CoursesAchievementsSection() {
  const {courses, achievements} = usePortfolio();

  return (
    <>
      {/* Courses Section */}
      <section
        id="courses"
        aria-labelledby="courses-heading"
        className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              Courses
            </p>
            <h2
              id="courses-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Structured coursework and specialized technical tracks.
            </h2>
          </div>

          {courses.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/60 dark:bg-[#0B1120]/60 p-8 text-center">
              <BookOpen
                className="mx-auto h-7 w-7 text-slate-400 dark:text-slate-500 mb-2"
                aria-hidden="true"
              />
              <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                No courses published yet
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Completed courses added in the /admin dashboard will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => {
                const certHref = sanitizeExternalUrl(course.certificateUrl);
                return (
                  <article
                    key={course.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 transition-colors duration-150 hover:border-violet-400/70 dark:hover:border-cyan-500/40"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          <span>{course.provider}</span>
                          <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{course.completionDate}</span>
                        </p>
                        <BookOpen
                          className="h-4 w-4 shrink-0 text-violet-600 dark:text-cyan-400"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-950 dark:text-slate-100">
                        {course.name}
                      </h3>
                    </div>

                    {certHref && (
                      <div className="mt-5 border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
                        <a
                          href={certHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-cyan-400 transition-colors hover:text-violet-600 dark:hover:text-cyan-300"
                        >
                          <span>View Course Certificate</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Achievements Section */}
      <section
        id="achievements"
        aria-labelledby="achievements-heading"
        className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              Achievements
            </p>
            <h2
              id="achievements-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Recognitions, milestones, and technical honors.
            </h2>
          </div>

          {achievements.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/60 dark:bg-[#0B1120]/60 p-8 text-center">
              <Trophy
                className="mx-auto h-7 w-7 text-slate-400 dark:text-slate-500 mb-2"
                aria-hidden="true"
              />
              <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                No achievements published yet
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Milestones and awards added in the /admin dashboard will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {achievements.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span>{item.issuer}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{item.date}</span>
                    </p>
                    <Trophy
                      className="h-5 w-5 shrink-0 text-violet-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
