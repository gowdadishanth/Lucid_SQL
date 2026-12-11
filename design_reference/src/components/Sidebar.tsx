import React from 'react';
import {
  BarChart3,
  Columns2,
  Component,
  Cpu,
  Layers,
  MessageSquare,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import Logo from './ui/Logo';

export type PageId = 'ask' | 'semantic-layer' | 'compare' | 'evaluation' | 'components';
export type ModelProvider = 'OpenAI' | 'Gemini';
export type ThemeMode = 'dark' | 'light';

export interface NavItemConfig {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'ask', label: 'Ask', icon: MessageSquare },
  { id: 'semantic-layer', label: 'Semantic Layer', icon: Layers },
  { id: 'compare', label: 'Compare', icon: Columns2 },
  { id: 'evaluation', label: 'Evaluation', icon: BarChart3 },
  { id: 'components', label: 'Components', icon: Component },
];

export interface SidebarNavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}

export function SidebarNavItem({
  icon,
  label,
  active = false,
  collapsed = false,
  onClick,
}: SidebarNavItemProps) {
  return (
    <button
      type="button"
      data-component="SidebarNavItem"
      data-active={active ? 'true' : 'false'}
      onClick={onClick}
      title={collapsed ? label : undefined}
      className="group relative w-full h-10 rounded-[12px] flex items-center cursor-pointer transition-all duration-200 select-none overflow-hidden"
      style={{
        backgroundColor: active ? 'var(--accent-cyan-soft)' : 'transparent',
        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
        border: `1px solid ${active ? 'var(--accent-cyan-border)' : 'transparent'}`,
      }}
    >
      {/* Active left gradient indicator */}
      {active && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full lucid-gradient"
        />
      )}

      {/* Fixed-width icon slot so icons stay strictly aligned during collapse */}
      <span
        className="w-[46px] h-full flex items-center justify-center shrink-0 transition-colors duration-200"
        style={{ color: active ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
      >
        {icon}
      </span>

      <span
        className="text-[14px] font-medium whitespace-nowrap transition-opacity duration-200 pr-3"
        style={{
          opacity: collapsed ? 0 : 1,
          pointerEvents: collapsed ? 'none' : 'auto',
        }}
      >
        {label}
      </span>
    </button>
  );
}

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  model: ModelProvider;
  onChangeModel: (model: ModelProvider) => void;
  onReplayIntro: () => void;
}

export default function Sidebar({
  activePage,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  theme,
  onToggleTheme,
  model,
  onChangeModel,
  onReplayIntro,
}: SidebarProps) {
  const renderContent = (isCollapsed: boolean, isMobileDrawer: boolean) => (
    <div className="flex flex-col h-full">
      {/* Header: Logo + collapse/close */}
      <div
        className="h-16 px-3 flex items-center justify-between border-b shrink-0"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="pl-1.5 overflow-hidden">
          <Logo compact={isCollapsed} size="md" />
        </div>
        {isMobileDrawer ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="w-8 h-8 rounded-[10px] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          !isCollapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="w-8 h-8 rounded-[10px] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <PanelLeftClose className="w-4 h-4" strokeWidth={1.75} />
            </button>
          )
        )}
      </div>

      {/* Navigation links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main navigation">
        {!isCollapsed && (
          <div
            className="px-3 pb-2 text-[11px] font-medium uppercase tracking-[0.08em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Workspace
          </div>
        )}
        {NAV_ITEMS.slice(0, 4).map((item) => {
          const Icon = item.icon;
          return (
            <SidebarNavItem
              key={item.id}
              icon={<Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />}
              label={item.label}
              active={activePage === item.id}
              collapsed={isCollapsed}
              onClick={() => {
                onNavigate(item.id);
                if (isMobileDrawer) onCloseMobile();
              }}
            />
          );
        })}

        <div className="pt-4">
          {!isCollapsed && (
            <div
              className="px-3 pb-2 text-[11px] font-medium uppercase tracking-[0.08em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Design System
            </div>
          )}
          {NAV_ITEMS.slice(4).map((item) => {
            const Icon = item.icon;
            return (
              <SidebarNavItem
                key={item.id}
                icon={<Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />}
                label={item.label}
                active={activePage === item.id}
                collapsed={isCollapsed}
                onClick={() => {
                  onNavigate(item.id);
                  if (isMobileDrawer) onCloseMobile();
                }}
              />
            );
          })}
        </div>
      </nav>

      {/* Bottom utility panel: Model selector + Theme toggle + Expand */}
      <div
        className="p-3 border-t space-y-2.5 shrink-0"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {/* Model selector placeholder (OpenAI / Gemini) */}
        {isCollapsed ? (
          <button
            type="button"
            onClick={() => onChangeModel(model === 'OpenAI' ? 'Gemini' : 'OpenAI')}
            title={`Model provider: ${model} (click to switch)`}
            className="w-full h-10 rounded-[12px] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent-cyan)',
            }}
          >
            <Cpu className="w-4 h-4" strokeWidth={1.75} />
          </button>
        ) : (
          <div
            data-component="ModelSelector"
            className="rounded-[12px] p-2.5 space-y-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between px-0.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.06em]" style={{ color: 'var(--text-muted)' }}>
                <Cpu className="w-3.5 h-3.5" style={{ color: 'var(--accent-cyan)' }} />
                Model
              </span>
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                Placeholder
              </span>
            </div>
            <div
              className="grid grid-cols-2 gap-1 p-1 rounded-[9px]"
              style={{ backgroundColor: 'var(--bg-base)' }}
            >
              {(['OpenAI', 'Gemini'] as ModelProvider[]).map((provider) => {
                const selected = model === provider;
                return (
                  <button
                    key={provider}
                    type="button"
                    onClick={() => onChangeModel(provider)}
                    className="h-7 rounded-[7px] text-[12px] font-medium transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor: selected ? 'var(--bg-elevated)' : 'transparent',
                      color: selected ? 'var(--text-primary)' : 'var(--text-muted)',
                      border: `1px solid ${selected ? 'var(--accent-cyan-border)' : 'transparent'}`,
                    }}
                  >
                    {provider}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Theme toggle + Replay intro / Expand */}
        <div className={`flex ${isCollapsed ? 'flex-col gap-1.5' : 'items-center gap-1.5'}`}>
          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`h-9 rounded-[10px] flex items-center cursor-pointer transition-colors hover:bg-[var(--bg-elevated)] ${
              isCollapsed ? 'w-full justify-center' : 'flex-1 px-2.5 gap-2.5'
            }`}
            style={{
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            ) : (
              <Moon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            )}
            {!isCollapsed && (
              <span className="text-[13px] font-medium whitespace-nowrap">
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </span>
            )}
          </button>

          {!isCollapsed && (
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay intro animation"
              aria-label="Replay intro animation"
              className="h-9 w-9 rounded-[10px] flex items-center justify-center shrink-0 cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
              style={{
                color: 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          )}

          {!isMobileDrawer && isCollapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Expand sidebar"
              aria-label="Expand sidebar"
              className="h-9 w-full rounded-[10px] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
              style={{
                color: 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <PanelLeftOpen className="w-4 h-4" strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        data-component="Sidebar"
        className="hidden lg:flex flex-col shrink-0 h-screen sticky top-0 border-r z-30 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          width: collapsed ? '72px' : '252px',
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {renderContent(collapsed, false)}
      </aside>

      {/* Tablet / Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside
            className="relative w-[272px] max-w-[82vw] h-full border-r shadow-2xl z-10"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)',
            }}
          >
            {renderContent(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
