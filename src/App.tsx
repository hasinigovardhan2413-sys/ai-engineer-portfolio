import {Suspense, lazy, useCallback, useEffect, useState} from 'react';
import {ArrowLeft, Loader2} from 'lucide-react';
import {ErrorBoundary} from './components/ErrorBoundary';
import {PortfolioProvider} from './context/PortfolioContext';
import {PublicPortfolio} from './pages/PublicPortfolio';

const AdminDashboard = lazy(() =>
  import('./pages/AdminDashboard').then((m) => ({default: m.AdminDashboard})),
);

function normalizePathname(raw: string): string {
  if (!raw || raw === '/index.html') return '/';
  if (raw.length > 1 && raw.endsWith('/')) {
    return raw.slice(0, -1);
  }
  return raw;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/',
  );

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const isPublicRoute = pathname === '/';
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  useEffect(() => {
    if (isAdminRoute) {
      document.title = 'Portfolio CMS · BHAGYA SRI GANUGULA';
    } else if (isPublicRoute) {
      document.title = 'BHAGYA SRI GANUGULA · AI & ML Engineer Portfolio';
    } else {
      document.title = 'Page Not Found · BHAGYA SRI GANUGULA';
    }
  }, [isAdminRoute, isPublicRoute]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navigate = useCallback((nextPath: string) => {
    const normalized = normalizePathname(nextPath);
    if (normalizePathname(window.location.pathname) !== normalized) {
      window.history.pushState({}, '', normalized);
      setPathname(normalized);
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, []);

  return (
    <ErrorBoundary>
      <PortfolioProvider>
        {isAdminRoute ? (
          <Suspense
            fallback={
              <div className="min-h-screen bg-[#060914] text-slate-100 flex items-center justify-center p-6">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <Loader2 className="h-5 w-5 animate-spin text-cyan-400" aria-hidden="true" />
                  <span>Loading Portfolio CMS...</span>
                </div>
              </div>
            }
          >
            <AdminDashboard onNavigate={navigate} />
          </Suspense>
        ) : isPublicRoute ? (
          <PublicPortfolio
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onNavigate={navigate}
          />
        ) : (
          <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060914] dark:text-slate-100 flex items-center justify-center p-6">
            <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-8 text-center space-y-5">
              <p className="font-mono text-xs font-semibold text-violet-700 dark:text-cyan-400">
                404 · ROUTE NOT FOUND
              </p>
              <h1 className="font-display text-2xl font-bold text-slate-950 dark:text-slate-50">
                This page does not exist
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                The requested path could not be found on this portfolio.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 px-5 py-2 text-sm font-semibold text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Return to Portfolio</span>
                </a>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/admin');
                  }}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-colors"
                >
                  Open Admin
                </a>
              </div>
            </div>
          </main>
        )}
      </PortfolioProvider>
    </ErrorBoundary>
  );
}
