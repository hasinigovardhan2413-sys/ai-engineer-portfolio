import {motion, useReducedMotion} from 'motion/react';
import {usePortfolio} from '../context/PortfolioContext';

export function AboutSection() {
  const {profile} = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              About Me
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              {profile.aboutHeading}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Editorial Numbered Interests Column */}
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-slate-100">
                Core Areas of Interest
              </h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                Domains guiding my academic coursework, internships, and technical builds.
              </p>

              <ol className="mt-6 divide-y divide-slate-200 dark:divide-slate-800/80">
                {profile.interests.map((interest, idx) => (
                  <li
                    key={`${interest}-${idx}`}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-sm sm:text-[15px] font-medium text-slate-800 dark:text-slate-200">
                      {interest}
                    </span>
                    <span className="font-mono text-xs text-violet-700 dark:text-cyan-400 tabular-nums">
                      0{idx + 1}.
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
