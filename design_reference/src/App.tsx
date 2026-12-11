import React, { useCallback, useEffect, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import IntroSplash from './components/IntroSplash';
import Sidebar, { type ModelProvider, type PageId, type ThemeMode } from './components/Sidebar';
import Logo from './components/ui/Logo';
import { ToastProvider } from './components/ui/Primitives';
import AskPage from './pages/AskPage';
import SemanticLayerPage from './pages/SemanticLayerPage';
import ComparePage from './pages/ComparePage';
import EvaluationPage from './pages/EvaluationPage';
import ComponentsPage from './pages/ComponentsPage';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activePage, setActivePage] = useState<PageId>('ask');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [model, setModel] = useState<ModelProvider>('OpenAI');

  // Intro splash state: plays once on load (3.5s), then scales app from 0.98 -> 1.0
  const [showIntro, setShowIntro] = useState(true);
  const [appRevealed, setAppRevealed] = useState(false);
  const [introRunId, setIntroRunId] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleRevealApp = useCallback(() => {
    setAppRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setAppRevealed(true);
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setAppRevealed(false);
    setIntroRunId((n) => n + 1);
    setShowIntro(true);
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <ToastProvider>
      {showIntro && (
        <IntroSplash
          key={introRunId}
          onRevealApp={handleRevealApp}
          onComplete={handleIntroComplete}
        />
      )}

      <div
        className="lucid-app-shell min-h-screen flex flex-col lg:flex-row"
        style={{
          backgroundColor: 'var(--bg-base)',
          color: 'var(--text-primary)',
          opacity: appRevealed ? 1 : 0,
          transform: appRevealed ? 'scale(1)' : 'scale(0.98)',
        }}
      >
        {/* Mobile / Tablet Sticky Header (< 1024px) */}
        <header
          className="lg:hidden sticky top-0 z-30 h-16 px-4 flex items-center justify-between border-b backdrop-blur-md"
          style={{
            backgroundColor: 'var(--bg-glass)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="w-9 h-9 rounded-[10px] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
              style={{
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label="Open navigation menu"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>
            <Logo size="sm" />
          </div>

          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-mono px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {model}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-[10px] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
              style={{
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Collapsible Left Sidebar + Tablet/Mobile Drawer */}
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          model={model}
          onChangeModel={setModel}
          onReplayIntro={handleReplayIntro}
        />

        {/* Main Content Viewport with 350ms fade + 12px upward slide page transition */}
        <main className="flex-1 min-w-0">
          <div key={activePage} className="lucid-page-enter">
            {activePage === 'ask' && <AskPage model={model} />}
            {activePage === 'semantic-layer' && <SemanticLayerPage />}
            {activePage === 'compare' && <ComparePage />}
            {activePage === 'evaluation' && <EvaluationPage />}
            {activePage === 'components' && <ComponentsPage />}
          </div>
        </main>
      </div>
    </ToastProvider>
  );
}
