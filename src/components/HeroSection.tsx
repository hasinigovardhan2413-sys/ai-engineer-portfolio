import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  ArrowRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl, sanitizeMailtoAddress} from '../lib/firebase';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function HeroSection({theme, onToggleTheme}: HeroSectionProps) {
  const {profile, projects, internships, certifications} = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const roles =
    profile.animatedRoles.length > 0
      ? profile.animatedRoles
      : [profile.primaryRole];

  useEffect(() => {
    if (shouldReduceMotion || roles.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [roles.length, shouldReduceMotion]);

  const currentRole = roles[roleIndex % roles.length] ?? profile.primaryRole;
  const resumeHref = sanitizeExternalUrl(profile.resumeUrl) || '/resume.pdf';
  const isLocalResume = resumeHref.startsWith('/');
  const heroImgSrc =
    sanitizeExternalUrl(profile.heroImageUrl) ||
    '/images/hero_neural_architecture_1796227451926.jpg';
  const githubHref = sanitizeExternalUrl(profile.githubUrl);
  const linkedinHref = sanitizeExternalUrl(profile.linkedinUrl);
  const safeEmail = sanitizeMailtoAddress(profile.emailAddress);

  const quickFacts = [
    {label: 'Degree', value: 'B.Tech CSE (AI)'},
    {label: 'Expected Graduation', value: '2028'},
    {
      label: 'Published Projects',
      value: `${projects.length} Builds`,
    },
    {
      label: 'Industry & Credentials',
      value: `${internships.length} Internships · ${certifications.length} Certs`,
    },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80"
    >
      {/* Animated Architectural & Ambient Navy/Violet/Cyan Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-6%] h-[440px] w-[440px] rounded-full bg-violet-500/15 dark:bg-violet-600/20 blur-3xl animate-ambient-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-[-6%] h-[380px] w-[380px] rounded-full bg-cyan-500/15 dark:bg-cyan-500/15 blur-3xl animate-ambient-drift-reverse"
      />

      {/* Subtle SVG Neural Coordinate Overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] dark:opacity-[0.22]"
        viewBox="0 0 1200 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient
            id="hero-vector-grad"
            x1="0"
            y1="0"
            x2="1200"
            y2="640"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M640 80 L840 180 L1060 120 M840 180 L920 340 L1140 280 M760 440 L920 340 L1040 500"
          stroke="url(#hero-vector-grad)"
          strokeWidth="1"
        />
        <circle cx="840" cy="180" r="3" fill="#22D3EE" />
        <circle cx="920" cy="340" r="3" fill="#8B5CF6" />
        <circle cx="1060" cy="120" r="2.5" fill="#22D3EE" />
        <circle cx="1040" cy="500" r="2.5" fill="#8B5CF6" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Two-column equal-height hero split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Recruiter-Friendly Introduction & Primary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Clean utility metadata + Theme Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800/80">
                <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-violet-700 dark:text-cyan-400">
                    {profile.primaryRole}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
                    ·
                  </span>
                  <span>{profile.availabilityLabel}</span>
                </p>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={
                    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                  }
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0F172A]/90 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors duration-150 hover:border-cyan-500/60 hover:text-slate-950 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      <span>Light Theme</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
                      <span>Dark Theme</span>
                    </>
                  )}
                </button>
              </div>

              {/* Name Headline */}
              <h1
                id="hero-heading"
                className="mt-7 font-display text-[clamp(2.1rem,3.9vw,3.45rem)] font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-slate-50 text-balance"
              >
                {profile.fullName}
              </h1>

              {/* Clear Animated AI/ML Engineer Role Headline */}
              <div className="mt-3 min-h-[2.25rem] flex items-center" aria-live="polite">
                {shouldReduceMotion ? (
                  <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-violet-700 dark:text-cyan-400">
                    {currentRole}
                  </p>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentRole}
                      initial={{opacity: 0, y: 8}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -8}}
                      transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                      className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-violet-700 dark:text-cyan-400"
                    >
                      {currentRole}
                    </motion.p>
                  </AnimatePresence>
                )}
              </div>

              {/* Professional Introduction */}
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {profile.headlineBio}
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={resumeHref}
                  download={isLocalResume ? 'Bhagya_Sri_Ganugula_Resume.pdf' : undefined}
                  target={isLocalResume ? undefined : '_blank'}
                  rel={isLocalResume ? undefined : 'noopener noreferrer'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-600/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-500 dark:hover:border-cyan-400/70 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Recruiter Quick Links: GitHub, LinkedIn, Email */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 text-sm">
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 font-medium text-slate-700 dark:text-slate-300 transition-colors duration-150 hover:text-violet-700 dark:hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 rounded-sm"
                >
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              {linkedinHref && (
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 font-medium text-slate-700 dark:text-slate-300 transition-colors duration-150 hover:text-violet-700 dark:hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 rounded-sm"
                >
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}

              <a
                href={`mailto:${safeEmail}`}
                className="inline-flex min-h-[40px] items-center gap-2 font-medium text-slate-700 dark:text-slate-300 transition-colors duration-150 hover:text-violet-700 dark:hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 rounded-sm"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{profile.emailAddress}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Equal-Height Luminous Scientific Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="relative lg:col-span-5 flex"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-cyan-500/15 to-transparent blur-2xl"
            />

            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-[#0B1120] shadow-lg shadow-slate-900/10 dark:shadow-cyan-950/30 min-h-[280px] sm:min-h-[340px] lg:h-full">
              {!imageError ? (
                <img
                  src={heroImgSrc}
                  alt="Abstract 3D neural network manifold and geometric lattice visualization"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#131C31] to-[#1E1B4B] p-8 text-center">
                  <Cpu className="h-12 w-12 text-cyan-400 mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-slate-100">
                    Artificial Intelligence &amp; Machine Learning
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Neural Architectures · Applied Modeling · NLP
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060914]/80 via-[#060914]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-slate-200">
                  {profile.availabilityLabel}
                </p>
                <span className="font-mono text-xs text-cyan-300">
                  {profile.location}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Academic & Focus Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white/85 dark:bg-[#0B1120]/90 p-5 sm:grid-cols-4 sm:gap-6">
          {quickFacts.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {fact.label}
              </p>
              <p className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-slate-200 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#090E1D] py-3"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium text-slate-500 dark:text-slate-400">
          {[...profile.interests, ...profile.interests].map((interest, idx) => (
            <span key={`${interest}-${idx}`} className="inline-flex items-center gap-8">
              <span>{interest}</span>
              <span className="text-cyan-600 dark:text-cyan-400">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
