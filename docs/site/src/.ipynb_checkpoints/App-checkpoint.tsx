import React from 'react';

// Home page
import HomePage from './pages/Home.mdx';

// Foundation pages
import ColourPage from './pages/foundations/Color.mdx';
import TypographyPage from './pages/foundations/Typography.mdx';
import MotionPage from './pages/foundations/Motion.mdx';
import SpacingPage from './pages/foundations/Spacing.mdx';
import RadiusPage from './pages/foundations/Radius.mdx';
import ElevationPage from './pages/foundations/Elevation.mdx';
import ContentStylePage from './pages/foundations/ContentStyle.mdx';

// Component pages
import ButtonPage from './pages/components/Button.mdx';
import TextFieldPage from './pages/components/TextField.mdx';
import CardPage from './pages/components/Card.mdx';
import DialogPage from './pages/components/Dialog.mdx';
import SnackbarPage from './pages/components/Snackbar.mdx';
import TabsPage from './pages/components/Tabs.mdx';
import AppBarPage from './pages/components/AppBar.mdx';
import NavigationPage from './pages/components/Navigation.mdx';
import ListPage from './pages/components/List.mdx';
import ProgressPage from './pages/components/Progress.mdx';

// Map page keys to components for rendering
const pageMap: Record<string, React.ComponentType> = {
  home: HomePage,
  'foundations-colour': ColourPage,
  'foundations-typography': TypographyPage,
  'foundations-motion': MotionPage,
  'foundations-spacing': SpacingPage,
  'foundations-radius': RadiusPage,
  'foundations-elevation': ElevationPage,
  'foundations-content-style': ContentStylePage,
  'components-button': ButtonPage,
  'components-text-field': TextFieldPage,
  'components-card': CardPage,
  'components-dialog': DialogPage,
  'components-snackbar': SnackbarPage,
  'components-tabs': TabsPage,
  'components-app-bar': AppBarPage,
  'components-navigation': NavigationPage,
  'components-list': ListPage,
  'components-progress': ProgressPage
};

// Navigation structure
const navItems = [
  { label: 'Home', key: 'home' },
  {
    label: 'Foundations',
    key: 'foundations',
    children: [
      { label: 'Colour', key: 'foundations-colour' },
      { label: 'Typography', key: 'foundations-typography' },
      { label: 'Motion', key: 'foundations-motion' },
      { label: 'Spacing', key: 'foundations-spacing' },
      { label: 'Radius', key: 'foundations-radius' },
      { label: 'Elevation', key: 'foundations-elevation' },
      { label: 'Content Style', key: 'foundations-content-style' }
    ]
  },
  {
    label: 'Components',
    key: 'components',
    children: [
      { label: 'Button', key: 'components-button' },
      { label: 'Text Field', key: 'components-text-field' },
      { label: 'Card', key: 'components-card' },
      { label: 'Dialog', key: 'components-dialog' },
      { label: 'Snackbar', key: 'components-snackbar' },
      { label: 'Tabs', key: 'components-tabs' },
      { label: 'App Bar', key: 'components-app-bar' },
      { label: 'Navigation', key: 'components-navigation' },
      { label: 'List', key: 'components-list' },
      { label: 'Progress', key: 'components-progress' }
    ]
  }
];

const App: React.FC = () => {
  const [pageKey, setPageKey] = React.useState<string>('home');
  const [dark, setDark] = React.useState<boolean>(false);

  // Handle theme toggle
  React.useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  const renderNav = (items: any[], level = 0) => {
    return items.map((item) => {
      if (item.children) {
        return (
          <div key={item.key} className="mt-4">
            <h4 className="text-sm font-semibold text-gray-600 uppercase mb-1 pl-2">
              {item.label}
            </h4>
            {renderNav(item.children, level + 1)}
          </div>
        );
      }
      return (
        <button
          key={item.key}
          onClick={() => setPageKey(item.key)}
          className={`block w-full text-left px-2 py-1 rounded hover:bg-gray-100 ${
            pageKey === item.key ? 'font-semibold' : ''
          }`}
          style={{ paddingLeft: `${level * 12}px` }}
        >
          {item.label}
        </button>
      );
    });
  };

  const PageComponent = pageMap[pageKey] || HomePage;

  return (
    <div className="flex h-screen text-base bg-surface text-on-primary">
      <aside className="w-64 border-r border-gray-200 p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Lumaia</h1>
          <button
            onClick={() => setDark((prev) => !prev)}
            className="p-1 rounded hover:bg-gray-100"
            aria-label="Toggle theme"
          >
            {dark ? '🌙' : '🌞'}
          </button>
        </div>
        <nav className="space-y-1">
          {renderNav(navItems)}
        </nav>
      </aside>
      <main className="flex-1 overflow-y-auto p-8">
        <PageComponent />
      </main>
    </div>
  );
};

export default App;