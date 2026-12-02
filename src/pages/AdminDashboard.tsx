import {type MouseEvent, useState} from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Cpu,
  Database,
  FolderKanban,
  LayoutDashboard,
  Loader2,
  LogIn,
  LogOut,
  Menu,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  UserCog,
  X,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {ADMIN_EMAIL} from '../lib/firebase';
import {AdminCertificationsTab} from '../components/admin/AdminCertificationsTab';
import {
  AdminAchievementsTab,
  AdminCoursesTab,
} from '../components/admin/AdminCoursesAchievementsTab';
import {
  AdminInternshipsTab,
  AdminSkillsTab,
} from '../components/admin/AdminExperienceSkillsTab';
import {
  AdminFirebaseSetupGuide,
  AdminProfileEducationTab,
} from '../components/admin/AdminProfileEducationTab';
import {AdminProjectsTab} from '../components/admin/AdminProjectsTab';

type AdminTab =
  | 'overview'
  | 'projects'
  | 'certifications'
  | 'courses'
  | 'internships'
  | 'achievements'
  | 'skills'
  | 'profile'
  | 'setup';

interface AdminDashboardProps {
  onNavigate: (path: string) => void;
}

const SIDEBAR_ITEMS: {id: AdminTab; label: string; icon: typeof LayoutDashboard}[] = [
  {id: 'overview', label: 'Overview', icon: LayoutDashboard},
  {id: 'projects', label: 'Projects', icon: FolderKanban},
  {id: 'certifications', label: 'Certifications', icon: Award},
  {id: 'courses', label: 'Courses', icon: BookOpen},
  {id: 'internships', label: 'Internships', icon: Briefcase},
  {id: 'achievements', label: 'Achievements', icon: Trophy},
  {id: 'skills', label: 'Technical Skills', icon: Cpu},
  {id: 'profile', label: 'Profile & Education', icon: UserCog},
  {id: 'setup', label: 'Firebase Setup', icon: ShieldCheck},
];

export function AdminDashboard({onNavigate}: AdminDashboardProps) {
  const {
    authReady,
    user,
    isAdmin,
    authError,
    signInAsAdmin,
    signOutAdmin,
    firestoreConnected,
    isSeeded,
    seeding,
    triggerSeed,
    projects,
    certifications,
    courses,
    internships,
    achievements,
    skills,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBackToPublic = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('/');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#060914] text-slate-100 flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <Loader2 className="h-5 w-5 animate-spin text-cyan-400" aria-hidden="true" />
          <span>Verifying Firebase Authentication...</span>
        </div>
      </div>
    );
  }

  // Unauthenticated Login Gate
  if (!user) {
    return (
      <div className="min-h-screen bg-[#060914] text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0B1120] p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-cyan-400">
              Private Portfolio CMS
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-50">
              Administrator Sign In
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Sign in with your authorized Google account (<span className="font-mono text-slate-200">{ADMIN_EMAIL}</span>) to manage projects, certifications, courses, internships, achievements, and skills.
            </p>
          </div>

          {authError && (
            <p
              role="alert"
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
            >
              {authError}
            </p>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={signInAsAdmin}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Sign in with Google</span>
            </button>

            <a
              href="/"
              onClick={handleBackToPublic}
              className="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
            >
              Return to Public Portfolio
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Signed-in Non-Admin Rejection Gate
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#060914] text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-[#0B1120] p-8 space-y-5">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-xl font-bold text-slate-50">
              Access Restricted
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Signed in as <span className="font-mono text-slate-100">{user.email}</span>. Only the authorized administrator account (<span className="font-mono text-slate-100">{ADMIN_EMAIL}</span>) can access the portfolio CMS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={signOutAdmin}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 px-4 py-2 text-sm font-semibold text-white"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
            <a
              href="/"
              onClick={handleBackToPublic}
              className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </div>
    );
  }

  const currentItem = SIDEBAR_ITEMS.find((i) => i.id === activeTab)!;

  return (
    <div className="min-h-screen bg-[#060914] text-slate-100 flex">
      {/* Desktop Sidebar (260px) */}
      <aside className="hidden lg:flex w-[260px] shrink-0 flex-col border-r border-slate-800 bg-[#090E1D]">
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-5">
          <span className="font-display text-sm font-bold tracking-tight text-slate-100 truncate">
            Portfolio CMS
          </span>
        </div>

        <nav aria-label="Admin Navigation" className="flex-1 space-y-1 p-3">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full min-h-[40px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800 p-4 space-y-3">
          <p className="truncate font-mono text-xs text-slate-400">{user.email}</p>
          <button
            type="button"
            onClick={signOutAdmin}
            className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-rose-400 hover:text-rose-300 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar Contract: Breadcrumb on left, 1-2 actions on right */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-800 bg-[#060914]/90 backdrop-blur-md px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin sidebar"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <p className="text-sm font-medium text-slate-400 truncate">
              <span>Admin</span>
              <span className="mx-2 text-slate-600">/</span>
              <span className="text-slate-100">{currentItem.label}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/"
              onClick={handleBackToPublic}
              className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-700 bg-[#0B1120] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400 whitespace-nowrap shrink-0"
            >
              View Public Site
            </a>
          </div>
        </header>

        {/* Mobile Sidebar Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-800 bg-[#090E1D] p-4 space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex w-full min-h-[42px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? 'bg-violet-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={signOutAdmin}
              className="mt-2 flex w-full min-h-[42px] items-center gap-3 rounded-lg border border-slate-700 px-3 py-2 text-sm text-rose-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="font-display text-2xl font-bold text-slate-50">
                      Portfolio CMS Overview
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                      Changes saved here write directly to Firestore and update your live portfolio immediately.
                    </p>
                  </div>

                  {!isSeeded && (
                    <button
                      type="button"
                      onClick={triggerSeed}
                      disabled={seeding}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2 text-sm font-semibold text-white shrink-0"
                    >
                      {seeding ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Database className="h-4 w-4" />
                      )}
                      <span>{seeding ? 'Seeding...' : 'Seed Initial Content'}</span>
                    </button>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="rounded-xl border border-slate-800 bg-[#060914] p-4 text-left hover:border-cyan-500/50 transition-colors"
                  >
                    <p className="text-xs text-slate-400">Projects</p>
                    <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                      {projects.length}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('certifications')}
                    className="rounded-xl border border-slate-800 bg-[#060914] p-4 text-left hover:border-cyan-500/50 transition-colors"
                  >
                    <p className="text-xs text-slate-400">Certifications</p>
                    <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                      {certifications.length}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('courses')}
                    className="rounded-xl border border-slate-800 bg-[#060914] p-4 text-left hover:border-cyan-500/50 transition-colors"
                  >
                    <p className="text-xs text-slate-400">Courses</p>
                    <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                      {courses.length}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('internships')}
                    className="rounded-xl border border-slate-800 bg-[#060914] p-4 text-left hover:border-cyan-500/50 transition-colors"
                  >
                    <p className="text-xs text-slate-400">Internships</p>
                    <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                      {internships.length}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('achievements')}
                    className="rounded-xl border border-slate-800 bg-[#060914] p-4 text-left hover:border-cyan-500/50 transition-colors"
                  >
                    <p className="text-xs text-slate-400">Achievements</p>
                    <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                      {achievements.length}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('skills')}
                    className="rounded-xl border border-slate-800 bg-[#060914] p-4 text-left hover:border-cyan-500/50 transition-colors"
                  >
                    <p className="text-xs text-slate-400">Skill Categories</p>
                    <p className="mt-1 font-display text-2xl font-bold text-slate-50 tabular-nums">
                      {skills.length}
                    </p>
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4 text-xs text-slate-400">
                  <span>
                    Firestore connection:{' '}
                    <strong className="text-slate-200">
                      {firestoreConnected ? 'Connected' : 'Offline'}
                    </strong>
                  </span>
                  <span>
                    Initial dataset:{' '}
                    <strong className="text-slate-200">
                      {isSeeded ? 'Synced to Firestore' : 'Pending first seed'}
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && <AdminProjectsTab />}
          {activeTab === 'certifications' && <AdminCertificationsTab />}
          {activeTab === 'courses' && <AdminCoursesTab />}
          {activeTab === 'internships' && <AdminInternshipsTab />}
          {activeTab === 'achievements' && <AdminAchievementsTab />}
          {activeTab === 'skills' && <AdminSkillsTab />}
          {activeTab === 'profile' && <AdminProfileEducationTab />}
          {activeTab === 'setup' && <AdminFirebaseSetupGuide />}
        </main>
      </div>
    </div>
  );
}
