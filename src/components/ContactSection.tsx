import {type FormEvent, useState} from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {sanitizeExternalUrl, sanitizeMailtoAddress} from '../lib/firebase';

export function ContactSection() {
  const {profile} = usePortfolio();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const githubHref = sanitizeExternalUrl(profile.githubUrl);
  const linkedinHref = sanitizeExternalUrl(profile.linkedinUrl);
  const resumeHref = sanitizeExternalUrl(profile.resumeUrl) || '/resume.pdf';
  const isLocalResume = resumeHref.startsWith('/');
  const safeEmail = sanitizeMailtoAddress(profile.emailAddress);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setFormError(null);
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-400">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Open to AI/ML internships, research collaborations, and engineering conversations.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Reach out directly via email, connect on GitHub or LinkedIn, or compose a message below.
            </p>
            <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
              Available for remote and on-site AI/ML &amp; Data Analytics internships · {profile.location}
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-4">
                <a
                  href={`mailto:${safeEmail}`}
                  className="flex items-center gap-3 min-w-0 text-slate-800 dark:text-slate-200 transition-colors hover:text-violet-700 dark:hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-500 rounded-sm"
                >
                  <Mail
                    className="h-5 w-5 shrink-0 text-violet-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <span className="truncate font-mono text-xs sm:text-sm underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4">
                    {profile.emailAddress}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-cyan-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-500"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {githubHref && (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-violet-400 dark:hover:border-cyan-500/60"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                {linkedinHref && (
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-violet-400 dark:hover:border-cyan-500/60"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>

              <a
                href={resumeHref}
                download={isLocalResume ? 'Bhagya_Sri_Ganugula_Resume.pdf' : undefined}
                target={isLocalResume ? undefined : '_blank'}
                rel={isLocalResume ? undefined : 'noopener noreferrer'}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors hover:border-cyan-500"
              >
                <Download className="h-4 w-4 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-4 py-6" role="status" aria-live="polite">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-slate-50">
                    Message prepared
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-lg">
                    Thank you, {name}. Click below to open your pre-filled email draft directly in your mail client.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${safeEmail}?subject=${encodeURIComponent(
                        `Portfolio Inquiry from ${name}`,
                      )}&body=${encodeURIComponent(
                        `${message}\n\nReply to: ${email}`,
                      )}`}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-4 py-2 text-sm font-medium text-white transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-slate-400"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060914] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 dark:focus:border-cyan-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@example.com"
                        className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060914] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 dark:focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about an internship opportunity, project collaboration, or inquiry."
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#060914] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-violet-500 dark:focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:text-rose-300"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
