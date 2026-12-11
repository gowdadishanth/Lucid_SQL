import React from 'react';

interface LogoMarkProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

export function LogoMark({ size = 32, className = '', glow = false }: LogoMarkProps) {
  const id = React.useId();
  const gradId = `lucid-grad-${id}`;
  const nodeGradId = `lucid-node-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={glow ? { filter: 'drop-shadow(0 0 12px rgba(34, 211, 238, 0.35))' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={nodeGradId} x1="12" y1="8" x2="28" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>

      {/* Outer precision hexagon */}
      <path
        d="M20 3.5L34 11.5V28.5L20 36.5L6 28.5V11.5L20 3.5Z"
        stroke={`url(#${gradId})`}
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="rgba(34, 211, 238, 0.06)"
      />

      {/* Semantic lattice vectors */}
      <path
        d="M20 11L28.5 16V25L20 30L11.5 25V16L20 11Z"
        stroke={`url(#${gradId})`}
        strokeWidth="1.25"
        strokeOpacity="0.55"
        strokeLinejoin="round"
      />
      <path
        d="M20 11V20.5M20 20.5L28.5 25M20 20.5L11.5 25"
        stroke={`url(#${gradId})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Core verified center node */}
      <circle cx="20" cy="20.5" r="3" fill={`url(#${nodeGradId})`} />
      {/* Vertex nodes */}
      <circle cx="20" cy="11" r="2" fill="#22D3EE" />
      <circle cx="28.5" cy="25" r="2" fill="#3B82F6" />
      <circle cx="11.5" cy="25" r="2" fill="#22D3EE" />
    </svg>
  );
}

interface LogoWordmarkProps {
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  className?: string;
}

export default function Logo({ compact = false, size = 'md', glow = false, className = '' }: LogoWordmarkProps) {
  const markSize = size === 'sm' ? 26 : size === 'lg' ? 40 : 30;
  const textSize = size === 'sm' ? 'text-[15px]' : size === 'lg' ? 'text-[22px]' : 'text-[16px]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} data-component="Logo">
      <LogoMark size={markSize} glow={glow} className="shrink-0" />
      {!compact && (
        <span
          className={`${textSize} font-semibold tracking-[-0.025em] whitespace-nowrap`}
          style={{ color: 'var(--text-primary)' }}
        >
          Lucid <span className="lucid-gradient-text font-semibold">SQL</span>
        </span>
      )}
    </div>
  );
}
