import {Award, ExternalLink, FileText, GraduationCap} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl} from '../lib/firebase';

export function CredentialsSection() {
  const {certifications, education} = usePortfolio();

  return (
    <>
      {/* Certifications Section */}
      <section
        id="certifications"
        aria-labelledby="certifications-heading"
        className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              Certifications
            </p>
            <h2
              id="certifications-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Verified assessments, cloud credentials, and job simulations.
            </h2>
          </div>

          {certifications.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-8 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No certifications published yet. Add certifications from /admin.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {certifications.map((cert) => {
                const verifyHref = sanitizeExternalUrl(cert.verificationUrl);
                const assetHref = sanitizeExternalUrl(cert.assetUrl);

                return (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] transition-colors duration-150 hover:border-violet-400/70 dark:hover:border-cyan-500/40"
                  >
                    {assetHref && cert.assetType === 'image' && (
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-[#060914]">
                        <img
                          src={assetHref}
                          alt={`${cert.name} certificate`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span>{cert.issuer}</span>
                            <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
                              ·
                            </span>
                            <span className="font-mono tabular-nums">{cert.completionDate}</span>
                          </p>
                          <Award
                            className="h-5 w-5 shrink-0 text-violet-600 dark:text-cyan-400"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-950 dark:text-slate-100">
                          {cert.name}
                        </h3>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
                        <div className="flex items-center gap-4">
                          {assetHref && (
                            <a
                              href={assetHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:text-violet-700 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
                            >
                              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                {cert.assetType === 'pdf'
                                  ? 'View Certificate PDF'
                                  : 'View Certificate'}
                              </span>
                            </a>
                          )}
                        </div>

                        {verifyHref ? (
                          <a
                            href={verifyHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-cyan-400 transition-colors hover:text-violet-600 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500 rounded-sm px-1"
                          >
                            <span>Verify Credential</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                            Verified record
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              Education
            </p>
            <h2
              id="education-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Academic foundation in computer science and artificial intelligence.
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            {education.map((edu) => (
              <article
                key={edu.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A] text-violet-600 dark:text-cyan-400">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-slate-50">
                        {edu.degree} — {edu.specialization}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                        <span>{edu.institution}</span>
                        <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">{edu.location}</span>
                      </p>
                    </div>
                  </div>

                  <p className="font-mono text-xs sm:text-sm font-medium text-violet-700 dark:text-cyan-400 tabular-nums shrink-0">
                    {edu.expectedGraduation}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Relevant Coursework
                  </p>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {edu.coursework.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
