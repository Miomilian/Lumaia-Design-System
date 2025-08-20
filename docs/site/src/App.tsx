import React, { useEffect, useMemo, useState } from 'react';
import HomePage from './pages/Home.mdx';

// Dynamically import all MDX pages
const pages = import.meta.glob('./pages/**/*.mdx', { eager: true });

// Type for MDX modules
type MdxModule = { default: React.ComponentType<any>; meta?: { title?: string } };

// Normalize file paths to route keys like 'foundations/color'
function normalizeKey(key: string) {
  return key.replace('./pages/', '').replace(/\.mdx$/i, '').toLowerCase();
}

// Build a route map of normalized route -> MDX module
const ROUTES: Record<string, MdxModule> = Object.fromEntries(
  Object.entries(pages).map(([k, mod]) => [normalizeKey(k), mod as MdxModule])
);

// Derive a human-friendly title from the route or meta
const titleFor = (route: string) => {
  const metaTitle = ROUTES[route]?.meta?.title;
  if (metaTitle) return metaTitle;
  const slug = route.split('/').slice(-1)[0];
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

// Navigation structure
const NAV = [
  {
    label: 'Home',
    items: [{ route: '' }]
  },
  {
    label: 'Foundations',
    items: [
      { route: 'foundations/color' },
      { route: 'foundations/typography' },
      { route: 'foundations/motion' },
      { route: 'foundations/spacing' },
      { route: 'foundations/radius' },
      { route: 'foundations/elevation' },
      { route: 'foundations/contentstyle' }
    ]
  },
  {
    label: 'Components',
    items: [
      { route: 'components/button' },
      { route: 'components/textfield' },
      { route: 'components/card' },
      { route: 'components/dialog' },
      { route: 'components/snackbar' },
      { route: 'components/tabs' },
      { route: 'components/appbar' },
      { route: 'components/navigation' },
      { route: 'components/list' },
      { route: 'components/progress' }
    ]
  },
  {
    label: 'Patterns',
    items: [
      { route: 'patterns/navigation' },
      { route: 'patterns/forms' },
      { route: 'patterns/search' },
      { route: 'patterns/tables' },
      { route: 'patterns/feedback' },
      { route: 'patterns/emptystates' }
    ]
  },
  {
    label: 'Governance',
    items: [
      { route: 'governance/contributing' },
      { route: 'governance/qualitygates' },
      { route: 'governance/adrprocess' },
      { route: 'governance/changelog' }
    ]
  }
];

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [route, setRoute] = useState<string>(() => {
    const hash = window.location.hash.replace(/^#\//, '').toLowerCase();
    return hash || '';
  });

  // Apply dark mode class on html element
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') html.classList.add('dark');
    else html.classList.remove('dark');
  }, [theme]);

  // Listen to hash changes for routing
  useEffect(() => {
    const onHash = () => {
      const newHash = window.location.hash.replace(/^#\//, '').toLowerCase();
      setRoute(newHash || '');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Compute current page component
  const Page = useMemo(() => {
    if (!route) return HomePage;
    const mod = ROUTES[route];
    return (mod?.default ?? HomePage) as React.ComponentType<any>;
  }, [route]);

  const onNavigate = (next: string) => {
    window.location.hash = `/${next}`;
  };

  return (
    <div className="min-h-screen bg-[var(--color-surface)] text-gray-900 dark:text-gray-100">
      <header className="sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800 bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto flex items-center gap-4 p-3">
          <strong className="mr-auto">Lumaia Design System</strong>
          <button
            className="px-3 py-1 rounded border text-sm"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-[260px_1fr] gap-8 p-4">
        <aside className="space-y-6">
          {NAV.map((section) => (
            <div key={section.label}>
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">
                {section.label}
              </div>
              <ul className="space-y-1">
                {section.items.map((it) => {
                  const active =
                    (route === '' && it.route === '') ||
                    route === it.route ||
                    (!route && it.route === 'foundations/color');
                  return (
                    <li key={it.route}>
                      <button
                        onClick={() => onNavigate(it.route)}
                        className={`w-full text-left px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 ${
                          active ? 'bg-gray-100 dark:bg-gray-800 font-medium' : ''
                        }`}
                      >
                        {titleFor(it.route)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>

        <main className="prose dark:prose-invert max-w-none">
          <Page />
        </main>
      </div>
    </div>
  );
};

export default App;
