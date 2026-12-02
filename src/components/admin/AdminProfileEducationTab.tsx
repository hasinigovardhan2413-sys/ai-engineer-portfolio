import {type FormEvent, useEffect, useState} from 'react';
import {Edit3, Loader2, Save, ShieldCheck, Trash2} from 'lucide-react';
import {usePortfolio} from '../../context/PortfolioContext';
import {
  ADMIN_EMAIL,
  FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET,
  FIRESTORE_DATABASE_ID,
} from '../../lib/firebase';
import {
  deleteEducation,
  savePortfolioProfile,
  upsertEducation,
} from '../../lib/portfolioService';
import type {EducationItem} from '../../types/portfolio';

export function AdminProfileEducationTab() {
  const {profile, education} = usePortfolio();

  const [fullName, setFullName] = useState(profile.fullName);
  const [primaryRole, setPrimaryRole] = useState(profile.primaryRole);
  const [animatedRolesText, setAnimatedRolesText] = useState(
    profile.animatedRoles.join(', '),
  );
  const [headlineBio, setHeadlineBio] = useState(profile.headlineBio);
  const [location, setLocation] = useState(profile.location);
  const [availabilityLabel, setAvailabilityLabel] = useState(
    profile.availabilityLabel,
  );
  const [emailAddress, setEmailAddress] = useState(profile.emailAddress);
  const [githubUrl, setGithubUrl] = useState(profile.githubUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedinUrl);
  const [resumeUrl, setResumeUrl] = useState(profile.resumeUrl);
  const [aboutHeading, setAboutHeading] = useState(profile.aboutHeading);
  const [aboutParagraphsText, setAboutParagraphsText] = useState(
    profile.aboutParagraphs.join('\n\n'),
  );
  const [interestsText, setInterestsText] = useState(profile.interests.join(', '));

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    setFullName(profile.fullName);
    setPrimaryRole(profile.primaryRole);
    setAnimatedRolesText(profile.animatedRoles.join(', '));
    setHeadlineBio(profile.headlineBio);
    setLocation(profile.location);
    setAvailabilityLabel(profile.availabilityLabel);
    setEmailAddress(profile.emailAddress);
    setGithubUrl(profile.githubUrl);
    setLinkedinUrl(profile.linkedinUrl);
    setResumeUrl(profile.resumeUrl);
    setAboutHeading(profile.aboutHeading);
    setAboutParagraphsText(profile.aboutParagraphs.join('\n\n'));
    setInterestsText(profile.interests.join(', '));
  }, [profile]);

  // Education form state
  const [eduId, setEduId] = useState<string | null>(null);
  const [degree, setDegree] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [institution, setInstitution] = useState('');
  const [eduLocation, setEduLocation] = useState('');
  const [expectedGraduation, setExpectedGraduation] = useState('');
  const [courseworkText, setCourseworkText] = useState('');
  const [savingEdu, setSavingEdu] = useState(false);
  const [eduMsg, setEduMsg] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);
    setSavingProfile(true);
    try {
      await savePortfolioProfile(
        {
          published: true,
          seeded: true,
          fullName,
          primaryRole,
          animatedRoles: animatedRolesText
            .split(',')
            .map((r) => r.trim())
            .filter(Boolean),
          headlineBio,
          location,
          availabilityLabel,
          emailAddress,
          githubUrl,
          linkedinUrl,
          resumeUrl,
          heroImageUrl: profile.heroImageUrl,
          aboutHeading,
          aboutParagraphs: aboutParagraphsText
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean),
          interests: interestsText
            .split(',')
            .map((i) => i.trim())
            .filter(Boolean),
        },
        profile,
      );
      setProfileMsg({
        type: 'success',
        message: 'Profile & About Me updated in Firestore.',
      });
    } catch (err) {
      setProfileMsg({
        type: 'error',
        message: err instanceof Error ? err.message : 'Save failed.',
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const editEducation = (edu: EducationItem) => {
    setEduId(edu.id);
    setDegree(edu.degree);
    setSpecialization(edu.specialization);
    setInstitution(edu.institution);
    setEduLocation(edu.location);
    setExpectedGraduation(edu.expectedGraduation);
    setCourseworkText(edu.coursework.join(', '));
    setEduMsg(null);
  };

  const resetEdu = () => {
    setEduId(null);
    setDegree('');
    setSpecialization('');
    setInstitution('');
    setEduLocation('');
    setExpectedGraduation('');
    setCourseworkText('');
  };

  const handleSaveEducation = async (e: FormEvent) => {
    e.preventDefault();
    setEduMsg(null);
    setSavingEdu(true);
    try {
      const existing = eduId ? education.find((ed) => ed.id === eduId) ?? null : null;
      await upsertEducation(
        eduId,
        {
          published: true,
          degree,
          specialization,
          institution,
          location: eduLocation,
          expectedGraduation,
          coursework: courseworkText
            .split(',')
            .map((c) => c.trim())
            .filter(Boolean),
        },
        existing,
      );
      setEduMsg({
        type: 'success',
        message: eduId ? 'Education updated.' : 'Education added.',
      });
      resetEdu();
    } catch (err) {
      setEduMsg({
        type: 'error',
        message: err instanceof Error ? err.message : 'Save failed.',
      });
    } finally {
      setSavingEdu(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Profile & About Form */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-slate-50 border-b border-slate-800 pb-4">
          Profile, Hero &amp; About Me
        </h2>

        <form onSubmit={handleSaveProfile} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-slate-300">
                Full Name *
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-role" className="block text-xs font-medium text-slate-300">
                Primary Role *
              </label>
              <input
                id="prof-role"
                type="text"
                required
                value={primaryRole}
                onChange={(e) => setPrimaryRole(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-slate-300">
                Contact Email *
              </label>
              <input
                id="prof-email"
                type="email"
                required
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-loc" className="block text-xs font-medium text-slate-300">
                Location *
              </label>
              <input
                id="prof-loc"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-github" className="block text-xs font-medium text-slate-300">
                GitHub URL
              </label>
              <input
                id="prof-github"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-linkedin" className="block text-xs font-medium text-slate-300">
                LinkedIn URL
              </label>
              <input
                id="prof-linkedin"
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="prof-roles" className="block text-xs font-medium text-slate-300">
                Animated Role Headlines (comma-separated) *
              </label>
              <input
                id="prof-roles"
                type="text"
                required
                value={animatedRolesText}
                onChange={(e) => setAnimatedRolesText(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-resume" className="block text-xs font-medium text-slate-300">
                Resume PDF Path / URL *
              </label>
              <input
                id="prof-resume"
                type="text"
                required
                value={resumeUrl}
                onChange={(e) => setResumeUrl(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-bio" className="block text-xs font-medium text-slate-300">
              Hero Introduction Bio *
            </label>
            <textarea
              id="prof-bio"
              rows={2}
              required
              value={headlineBio}
              onChange={(e) => setHeadlineBio(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-about-head" className="block text-xs font-medium text-slate-300">
              About Me Heading *
            </label>
            <input
              id="prof-about-head"
              type="text"
              required
              value={aboutHeading}
              onChange={(e) => setAboutHeading(e.target.value)}
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-about-body" className="block text-xs font-medium text-slate-300">
              About Me Paragraphs (separate paragraphs with a blank line) *
            </label>
            <textarea
              id="prof-about-body"
              rows={4}
              required
              value={aboutParagraphsText}
              onChange={(e) => setAboutParagraphsText(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-interests" className="block text-xs font-medium text-slate-300">
              Core Interests (comma-separated) *
            </label>
            <input
              id="prof-interests"
              type="text"
              required
              value={interestsText}
              onChange={(e) => setInterestsText(e.target.value)}
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white"
          >
            {savingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>Save Profile &amp; About</span>
          </button>

          {profileMsg && (
            <p
              role="status"
              className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
                profileMsg.type === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              {profileMsg.message}
            </p>
          )}
        </form>
      </div>

      {/* Education CRUD */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="font-display text-xl font-semibold text-slate-50">
            {eduId ? 'Edit Education Entry' : 'Manage Education'}
          </h2>
          {eduId && (
            <button
              type="button"
              onClick={resetEdu}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSaveEducation} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="edu-degree" className="block text-xs font-medium text-slate-300">
                Degree *
              </label>
              <input
                id="edu-degree"
                type="text"
                required
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                placeholder="Bachelor of Technology (B.Tech)"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edu-spec" className="block text-xs font-medium text-slate-300">
                Specialization *
              </label>
              <input
                id="edu-spec"
                type="text"
                required
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="Computer Science and Engineering (Artificial Intelligence)"
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edu-inst" className="block text-xs font-medium text-slate-300">
                University / College *
              </label>
              <input
                id="edu-inst"
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="edu-loc" className="block text-xs font-medium text-slate-300">
                  Location *
                </label>
                <input
                  id="edu-loc"
                  type="text"
                  required
                  value={eduLocation}
                  onChange={(e) => setEduLocation(e.target.value)}
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="edu-grad" className="block text-xs font-medium text-slate-300">
                  Expected Graduation *
                </label>
                <input
                  id="edu-grad"
                  type="text"
                  required
                  value={expectedGraduation}
                  onChange={(e) => setExpectedGraduation(e.target.value)}
                  placeholder="Expected Graduation: 2028"
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="edu-coursework" className="block text-xs font-medium text-slate-300">
              Relevant Coursework (comma-separated) *
            </label>
            <input
              id="edu-coursework"
              type="text"
              required
              value={courseworkText}
              onChange={(e) => setCourseworkText(e.target.value)}
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-700 bg-[#060914] px-3.5 py-2 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={savingEdu}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white"
          >
            {savingEdu ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>{eduId ? 'Save Education' : 'Add Education'}</span>
          </button>

          {eduMsg && (
            <p
              role="status"
              className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
                eduMsg.type === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              {eduMsg.message}
            </p>
          )}
        </form>

        <div className="mt-6 divide-y divide-slate-800 border-t border-slate-800 pt-4">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-display text-base font-semibold text-slate-100">
                  {edu.degree} — {edu.specialization}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {edu.institution} · {edu.expectedGraduation}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => editEducation(edu)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteEducation(edu.id)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminFirebaseSetupGuide() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 space-y-6">
      <div className="flex items-start gap-3 border-b border-slate-800 pb-4">
        <ShieldCheck className="h-6 w-6 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h2 className="font-display text-xl font-semibold text-slate-50">
            Firebase Configuration &amp; Security Rules Reference
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Your Firebase project and Firestore security rules are provisioned. Review the details below to enable Firebase Storage uploads if needed.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
        <div className="rounded-xl border border-slate-800 bg-[#060914] p-4">
          <p className="text-xs text-slate-400">Firebase Project ID</p>
          <p className="mt-1 font-mono text-slate-100">{FIREBASE_PROJECT_ID}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#060914] p-4">
          <p className="text-xs text-slate-400">Firestore Database ID</p>
          <p className="mt-1 font-mono text-xs text-slate-100 break-all">
            {FIRESTORE_DATABASE_ID}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#060914] p-4">
          <p className="text-xs text-slate-400">Storage Bucket</p>
          <p className="mt-1 font-mono text-xs text-slate-100 break-all">
            {FIREBASE_STORAGE_BUCKET}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#060914] p-4">
          <p className="text-xs text-slate-400">Authorized Admin Account</p>
          <p className="mt-1 font-mono text-slate-100">{ADMIN_EMAIL}</p>
        </div>
      </div>

      <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-100">
            1. Firebase Authentication &amp; Firestore Rules (Configured)
          </h3>
          <p className="mt-1 text-slate-400">
            Google Sign-In is enabled and <span className="font-mono text-slate-200">firestore.rules</span> is deployed. Only your verified Google email (<span className="font-mono text-slate-200">{ADMIN_EMAIL}</span>) can write or delete documents; public visitors can only read published records.
          </p>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-slate-100">
            2. Enable Firebase Storage for File Uploads
          </h3>
          <p className="mt-1 text-slate-400">
            To upload project images and certificate PDFs/images directly from your browser, open Firebase Console for project <span className="font-mono text-slate-200">{FIREBASE_PROJECT_ID}</span>, navigate to <strong>Build → Storage</strong>, click <strong>Get Started</strong>, and paste the rules from <span className="font-mono text-slate-200">storage.rules</span> in your project root into the Storage Rules tab.
          </p>
        </div>
      </div>
    </div>
  );
}
