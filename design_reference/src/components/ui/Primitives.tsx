import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Search,
  X,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*  BUTTON                                                                    */
/* -------------------------------------------------------------------------- */

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  const sizeClasses: Record<ButtonSize, string> = {
    sm: variant === 'icon' ? 'h-8 w-8 p-0 rounded-[10px]' : 'h-8 px-3 text-[13px] rounded-[10px] gap-1.5',
    md: variant === 'icon' ? 'h-9 w-9 p-0 rounded-[12px]' : 'h-10 px-4 text-[14px] rounded-[12px] gap-2',
    lg: variant === 'icon' ? 'h-11 w-11 p-0 rounded-[12px]' : 'h-11 px-5 text-[15px] rounded-[12px] gap-2',
  };

  const base =
    'inline-flex items-center justify-center font-medium select-none cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none disabled:opacity-45 disabled:pointer-events-none active:scale-[0.99]';

  if (variant === 'primary') {
    return (
      <button
        data-component="Button"
        data-variant="primary"
        disabled={disabled}
        className={`${base} ${sizeClasses[size]} lucid-gradient text-[#06111F] font-semibold shadow-[0_6px_20px_-6px_rgba(34,211,238,0.45)] hover:scale-[1.02] hover:shadow-[0_10px_28px_-6px_rgba(34,211,238,0.6)] ${className}`}
        {...props}
      >
        {leftIcon}
        {children}
        {rightIcon}
      </button>
    );
  }

  if (variant === 'secondary') {
    return (
      <button
        data-component="Button"
        data-variant="secondary"
        disabled={disabled}
        className={`${base} ${sizeClasses[size]} hover:scale-[1.02] ${className}`}
        style={{
          backgroundColor: 'var(--bg-elevated)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-default)',
        }}
        {...props}
      >
        {leftIcon}
        {children}
        {rightIcon}
      </button>
    );
  }

  if (variant === 'icon') {
    return (
      <button
        data-component="Button"
        data-variant="icon"
        disabled={disabled}
        className={`${base} ${sizeClasses[size]} hover:scale-[1.02] hover:bg-[var(--bg-elevated)] ${className}`}
        style={{
          color: 'var(--text-secondary)',
          border: '1px solid transparent',
        }}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      data-component="Button"
      data-variant="ghost"
      disabled={disabled}
      className={`${base} ${sizeClasses[size]} hover:scale-[1.02] hover:bg-[var(--bg-elevated)] ${className}`}
      style={{ color: 'var(--text-secondary)' }}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  INPUT & SEARCH INPUT                                                      */
/* -------------------------------------------------------------------------- */

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  wrapperClassName?: string;
}

export function Input({
  leftIcon,
  rightSlot,
  wrapperClassName = '',
  className = '',
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      data-component="Input"
      className={`flex items-center gap-2.5 h-10 px-3.5 rounded-[12px] transition-all duration-200 ${wrapperClassName}`}
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: `1px solid ${focused ? 'var(--accent-cyan-border)' : 'var(--border-default)'}`,
        boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      }}
    >
      {leftIcon && (
        <span className="shrink-0" style={{ color: focused ? 'var(--accent-cyan)' : 'var(--text-muted)' }}>
          {leftIcon}
        </span>
      )}
      <input
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={`w-full bg-transparent text-[14px] outline-none placeholder:text-[var(--text-muted)] ${className}`}
        style={{ color: 'var(--text-primary)' }}
      />
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}

export function SearchInput(props: Omit<InputProps, 'leftIcon'>) {
  return <Input leftIcon={<Search className="w-4 h-4" strokeWidth={1.75} />} {...props} />;
}

/* -------------------------------------------------------------------------- */
/*  CHIP                                                                      */
/* -------------------------------------------------------------------------- */

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  variant?: 'outlined' | 'tag';
  icon?: React.ReactNode;
}

export function Chip({
  active = false,
  variant = 'outlined',
  icon,
  children,
  className = '',
  ...props
}: ChipProps) {
  return (
    <button
      type="button"
      data-component="Chip"
      data-variant={variant}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer select-none hover:scale-[1.02] ${className}`}
      style={{
        backgroundColor: active
          ? 'var(--accent-cyan-soft)'
          : variant === 'tag'
            ? 'var(--bg-elevated)'
            : 'transparent',
        color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
        border: `1px solid ${active ? 'var(--accent-cyan-border)' : 'var(--border-default)'}`,
      }}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  BADGE (Validated, Ambiguous, Error, Neutral)                              */
/* -------------------------------------------------------------------------- */

export type BadgeVariant = 'validated' | 'ambiguous' | 'error' | 'neutral';

export interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
}

export function Badge({
  variant = 'neutral',
  children,
  className = '',
  showIcon = true,
}: BadgeProps) {
  const styles: Record<BadgeVariant, { bg: string; color: string; border: string; icon: React.ReactNode }> = {
    validated: {
      bg: 'var(--status-success-bg)',
      color: 'var(--status-success)',
      border: 'var(--status-success-border)',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />,
    },
    ambiguous: {
      bg: 'var(--status-amber-bg)',
      color: 'var(--status-amber)',
      border: 'var(--status-amber-border)',
      icon: <AlertTriangle className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />,
    },
    error: {
      bg: 'var(--status-error-bg)',
      color: 'var(--status-error)',
      border: 'var(--status-error-border)',
      icon: <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />,
    },
    neutral: {
      bg: 'var(--bg-elevated)',
      color: 'var(--text-secondary)',
      border: 'var(--border-default)',
      icon: <Info className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />,
    },
  };

  const current = styles[variant];

  return (
    <span
      data-component="Badge"
      data-variant={variant}
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-medium tracking-[0.01em] whitespace-nowrap ${className}`}
      style={{
        backgroundColor: current.bg,
        color: current.color,
        border: `1px solid ${current.border}`,
      }}
    >
      {showIcon && current.icon}
      <span>{children}</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  TABS (Sliding Underline Indicator)                                        */
/* -------------------------------------------------------------------------- */

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  count?: string;
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ items, value, onChange, className = '' }: TabsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const updateIndicator = useCallback(() => {
    const activeBtn = buttonRefs.current[value];
    const container = containerRef.current;
    if (!activeBtn || !container) return;
    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    setIndicator({
      left: btnRect.left - containerRect.left + container.scrollLeft,
      width: btnRect.width,
      ready: true,
    });
  }, [value]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator, items]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      data-component="Tabs"
      className={`relative flex items-center gap-1 overflow-x-auto border-b ${className}`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {items.map((item) => {
        const isActive = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              buttonRefs.current[item.id] = el;
            }}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className="relative inline-flex items-center gap-2 px-3.5 py-2.5 text-[14px] font-medium whitespace-nowrap cursor-pointer transition-colors duration-200 select-none"
            style={{
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            {item.icon && (
              <span style={{ color: isActive ? 'var(--accent-cyan)' : 'var(--text-muted)' }}>
                {item.icon}
              </span>
            )}
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className="text-[11px] font-mono px-1.5 py-0.2 rounded-md"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-muted)',
                }}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
      {/* Sliding underline indicator */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-[2px] rounded-full lucid-gradient transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          left: indicator.left,
          width: indicator.width,
          opacity: indicator.ready ? 1 : 0,
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SKELETON                                                                  */
/* -------------------------------------------------------------------------- */

export function Skeleton({
  className = '',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return <div aria-hidden="true" className={`lucid-skeleton rounded-md ${className}`} style={style} />;
}

/* -------------------------------------------------------------------------- */
/*  KPI CARD (Empty state strictly "—")                                       */
/* -------------------------------------------------------------------------- */

export interface KpiCardProps {
  label: string;
  caption?: string;
  icon?: React.ReactNode;
  value?: string;
  delayMs?: number;
}

export function KpiCard({
  label,
  caption = 'Awaiting evaluation',
  icon,
  value = '—',
  delayMs = 0,
}: KpiCardProps) {
  return (
    <div
      data-component="KpiCard"
      className="lucid-card lucid-card-interactive lucid-reveal p-5 flex flex-col justify-between gap-4"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </span>
        {icon && (
          <span
            className="w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {icon}
          </span>
        )}
      </div>
      <div>
        <div
          className="text-[32px] font-semibold tracking-[-0.03em] leading-none font-mono"
          style={{ color: 'var(--text-primary)' }}
        >
          {value}
        </div>
        <p className="text-[12px] mt-2" style={{ color: 'var(--text-muted)' }}>
          {caption}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  EMPTY STATE BLOCK                                                         */
/* -------------------------------------------------------------------------- */

export interface EmptyStateBlockProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  dashed?: boolean;
  className?: string;
}

export function EmptyStateBlock({
  icon,
  title,
  description,
  action,
  dashed = true,
  className = '',
}: EmptyStateBlockProps) {
  return (
    <div
      data-component="EmptyStateBlock"
      className={`rounded-[16px] px-6 py-10 flex flex-col items-center justify-center text-center gap-3 ${className}`}
      style={{
        border: dashed ? '1px dashed var(--border-dashed)' : '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-subtle)',
      }}
    >
      {icon && (
        <div
          className="w-10 h-10 rounded-[12px] flex items-center justify-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          {icon}
        </div>
      )}
      <div className="space-y-1 max-w-sm">
        <p className="text-[14px] font-medium" style={{ color: 'var(--text-secondary)' }}>
          {title}
        </p>
        {description && (
          <p className="text-[12px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CODE BLOCK (JetBrains Mono, line-by-line skeleton reveal, Copy & Badge)   */
/* -------------------------------------------------------------------------- */

export interface CodeBlockProps {
  label?: string;
  badgeVariant?: BadgeVariant;
  badgeText?: string;
  helperComment?: string;
  lines?: number;
  revealKey?: string | number;
  className?: string;
}

const SKELETON_LINE_PATTERNS: Array<Array<{ width: string; accent?: 'cyan' | 'muted' | 'default' }>> = [
  [
    { width: '56px', accent: 'cyan' },
    { width: '110px', accent: 'default' },
    { width: '80px', accent: 'muted' },
  ],
  [
    { width: '24px', accent: 'muted' },
    { width: '132px', accent: 'default' },
    { width: '64px', accent: 'cyan' },
  ],
  [
    { width: '48px', accent: 'cyan' },
    { width: '148px', accent: 'default' },
  ],
  [
    { width: '64px', accent: 'cyan' },
    { width: '116px', accent: 'default' },
    { width: '92px', accent: 'muted' },
  ],
  [
    { width: '52px', accent: 'cyan' },
    { width: '124px', accent: 'default' },
  ],
  [
    { width: '74px', accent: 'cyan' },
    { width: '88px', accent: 'default' },
  ],
];

export function CodeBlock({
  label = 'SQL',
  badgeVariant = 'validated',
  badgeText = 'Validated',
  helperComment = '-- Compiled SQL will appear here',
  lines = 6,
  revealKey = 0,
  className = '',
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(helperComment).catch(() => {});
    }
    setCopied(true);
    pushToast({
      variant: 'validated',
      title: 'SQL template copied',
      description: 'Ready to inspect or paste into your warehouse client.',
    });
    window.setTimeout(() => setCopied(false), 1800);
  };

  const displayLines = SKELETON_LINE_PATTERNS.slice(0, lines);

  return (
    <div
      data-component="CodeBlock"
      className={`rounded-[14px] overflow-hidden ${className}`}
      style={{
        backgroundColor: 'var(--bg-base)',
        border: '1px solid var(--border-default)',
      }}
    >
      {/* Header bar */}
      <div
        className="flex items-center justify-between gap-3 px-4 py-2.5 border-b"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-subtle)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="font-mono text-[12px] font-medium tracking-[0.02em]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {label}
          </span>
          {badgeText && <Badge variant={badgeVariant}>{badgeText}</Badge>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] text-[12px] font-medium cursor-pointer transition-all duration-150 hover:scale-[1.02]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            color: copied ? 'var(--status-success)' : 'var(--text-secondary)',
          }}
          aria-label="Copy SQL"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Code body with line-by-line animated reveal */}
      <div key={revealKey} className="p-4 font-mono text-[13px] leading-6 overflow-x-auto">
        <div
          className="flex items-center gap-4 lucid-sql-line mb-2"
          style={{ animationDelay: '0ms' }}
        >
          <span className="w-5 text-right select-none text-[12px]" style={{ color: 'var(--text-muted)' }}>
            1
          </span>
          <span style={{ color: 'var(--text-muted)' }}>{helperComment}</span>
        </div>

        {displayLines.map((segments, index) => (
          <div
            key={index}
            className="flex items-center gap-4 py-0.5 lucid-sql-line"
            style={{ animationDelay: `${(index + 1) * 70}ms` }}
          >
            <span
              className="w-5 text-right select-none text-[12px] shrink-0"
              style={{ color: 'var(--text-muted)' }}
            >
              {index + 2}
            </span>
            <div className="flex items-center gap-2.5">
              {segments.map((seg, segIdx) => (
                <span
                  key={segIdx}
                  className="lucid-skeleton h-3 rounded-[4px] inline-block"
                  style={{
                    width: seg.width,
                    backgroundColor:
                      seg.accent === 'cyan'
                        ? 'var(--accent-cyan-soft)'
                        : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MODAL                                                                     */
/* -------------------------------------------------------------------------- */

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Modal({ open, onClose, title, description, children, footer }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      data-component="Modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lucid-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div
        className="relative w-full max-w-lg rounded-[16px] overflow-hidden lucid-page-enter"
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-default)',
          boxShadow: '0 24px 64px -16px rgba(0, 0, 0, 0.65)',
        }}
      >
        <div
          className="flex items-start justify-between gap-4 px-6 py-5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <h3
              id="lucid-modal-title"
              className="text-[18px] font-semibold tracking-[-0.015em]"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </h3>
            {description && (
              <p className="text-[13px] mt-1" style={{ color: 'var(--text-secondary)' }}>
                {description}
              </p>
            )}
          </div>
          <Button variant="icon" size="sm" onClick={onClose} aria-label="Close modal">
            <X className="w-4 h-4" />
          </Button>
        </div>
        <div className="px-6 py-5">{children}</div>
        {footer && (
          <div
            className="flex items-center justify-end gap-2.5 px-6 py-4 border-t"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  TOAST NOTIFICATION SYSTEM                                                 */
/* -------------------------------------------------------------------------- */

export interface ToastPayload {
  variant?: BadgeVariant;
  title: string;
  description?: string;
}

interface ToastItem extends ToastPayload {
  id: number;
}

interface ToastContextValue {
  pushToast: (toast: ToastPayload) => void;
}

const ToastContext = createContext<ToastContextValue>({ pushToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (payload: ToastPayload) => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev.slice(-3), { ...payload, id }]);
      window.setTimeout(() => dismiss(id), 3600);
    },
    [dismiss]
  );

  const iconMap: Record<BadgeVariant, React.ReactNode> = {
    validated: <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--status-success)' }} />,
    ambiguous: <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--status-amber)' }} />,
    error: <AlertCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--status-error)' }} />,
    neutral: <Info className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-cyan)' }} />,
  };

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div
        data-component="ToastContainer"
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      >
        {toasts.map((toast) => {
          const variant = toast.variant ?? 'neutral';
          return (
            <div
              key={toast.id}
              data-component="Toast"
              className="pointer-events-auto lucid-page-enter rounded-[14px] px-4 py-3 flex items-start gap-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-default)',
                boxShadow: '0 14px 36px -12px rgba(0, 0, 0, 0.55)',
              }}
            >
              <div className="mt-0.5">{iconMap[variant]}</div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                className="p-1 rounded-md cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/*  REVEAL SECTION (Staggered fade-up on viewport entry, 60ms stagger)        */
/* -------------------------------------------------------------------------- */

export function RevealSection({
  children,
  index = 0,
  className = '',
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        transition: `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 60}ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 60}ms`,
      }}
    >
      {children}
    </div>
  );
}
