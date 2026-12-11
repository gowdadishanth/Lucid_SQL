import React, { useEffect, useMemo, useState } from 'react';
import { LogoMark } from './ui/Logo';

interface IntroSplashProps {
  /** Called when the transition into the app starts (at ~3.0s) so the app scales 0.98 -> 1.0 */
  onRevealApp: () => void;
  /** Called when the splash overlay finishes completely (at ~3.5s) or is skipped */
  onComplete: () => void;
}

type Phase = 'nodes' | 'connect' | 'morph' | 'glide';

// Scattered raw table nodes -> organized semantic graph positions (in 480x300 viewBox)
const NODES = [
  { id: 0, sx: 88, sy: 66, gx: 240, gy: 72 },
  { id: 1, sx: 382, sy: 54, gx: 318, gy: 116 },
  { id: 2, sx: 410, sy: 222, gx: 318, gy: 196 },
  { id: 3, sx: 266, sy: 256, gx: 240, gy: 238 },
  { id: 4, sx: 76, sy: 234, gx: 162, gy: 196 },
  { id: 5, sx: 146, sy: 138, gx: 162, gy: 116 },
  { id: 6, sx: 298, sy: 134, gx: 240, gy: 155 }, // center hub
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [0, 6],
  [2, 6],
  [4, 6],
];

const WORDMARK = 'Lucid SQL';

export default function IntroSplash({ onRevealApp, onComplete }: IntroSplashProps) {
  const [phase, setPhase] = useState<Phase>('nodes');
  const [gridVisible, setGridVisible] = useState(false);
  const [nodesVisible, setNodesVisible] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [showTagline, setShowTagline] = useState(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      onRevealApp();
      onComplete();
      return;
    }

    const timers: number[] = [];

    // 0.0 - 1.0s: Fine grid lines fade in & scattered nodes appear
    timers.push(window.setTimeout(() => setGridVisible(true), 40));
    timers.push(window.setTimeout(() => setNodesVisible(true), 220));

    // 1.0 - 2.2s: Nodes align & thin cyan lines draw between them
    timers.push(window.setTimeout(() => setPhase('connect'), 1000));

    // 2.2 - 3.0s: Graph collapses into center and morphs into Lucid SQL logo mark; wordmark types in
    timers.push(
      window.setTimeout(() => {
        setPhase('morph');
        for (let i = 1; i <= WORDMARK.length; i++) {
          timers.push(window.setTimeout(() => setTypedCount(i), 100 + i * 52));
        }
        timers.push(window.setTimeout(() => setShowTagline(true), 520));
      }, 2200)
    );

    // 3.0 - 3.5s: Logo glides to top-left sidebar position while app fades & scales 0.98 -> 1.0
    timers.push(
      window.setTimeout(() => {
        setPhase('glide');
        onRevealApp();
      }, 3000)
    );

    timers.push(window.setTimeout(() => onComplete(), 3550));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onRevealApp();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReducedMotion, onRevealApp, onComplete]);

  const handleSkip = () => {
    onRevealApp();
    onComplete();
  };

  const isConnected = phase === 'connect';
  const isMorph = phase === 'morph';
  const isGlide = phase === 'glide';

  return (
    <div
      data-component="IntroSplash"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
      style={{
        backgroundColor: '#0B1020',
        opacity: isGlide ? 0 : 1,
        transition: 'opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: isGlide ? 'none' : 'auto',
      }}
    >
      {/* Fine grid lines fading in (0.0 - 1.0s) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(38, 50, 79, 0.36) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 50, 79, 0.36) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 78%)',
          opacity: gridVisible ? 1 : 0,
          transition: 'opacity 850ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Subtle radial cyan ambience */}
      <div
        aria-hidden="true"
        className="absolute w-[520px] h-[520px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, rgba(59, 130, 246, 0.06) 45%, transparent 72%)',
          opacity: isConnected || isMorph ? 1 : 0.35,
          transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Semantic graph SVG (0.0 - 2.4s) */}
      <svg
        viewBox="0 0 480 300"
        className="relative w-[min(90vw,520px)] h-auto overflow-visible"
        style={{
          opacity: isMorph || isGlide ? 0 : 1,
          transform: isMorph || isGlide ? 'scale(0.32)' : 'scale(1)',
          transition:
            'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="splash-edge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Thin cyan connecting lines drawing between nodes (1.0 - 2.2s) */}
        {EDGES.map(([fromIdx, toIdx], edgeIdx) => {
          const from = NODES[fromIdx];
          const to = NODES[toIdx];
          const dx = to.gx - from.gx;
          const dy = to.gy - from.gy;
          const length = Math.hypot(dx, dy);

          return (
            <line
              key={`${fromIdx}-${toIdx}`}
              x1={from.gx}
              y1={from.gy}
              x2={to.gx}
              y2={to.gy}
              stroke="url(#splash-edge-grad)"
              strokeWidth="1.5"
              strokeOpacity="0.85"
              strokeDasharray={length}
              strokeDashoffset={isConnected || isMorph ? 0 : length}
              style={{
                transition: `stroke-dashoffset 780ms cubic-bezier(0.22, 1, 0.36, 1) ${edgeIdx * 55}ms`,
              }}
            />
          );
        })}

        {/* Raw table nodes organizing into semantic lattice */}
        {NODES.map((node, idx) => {
          const x = isConnected || isMorph ? node.gx : node.sx;
          const y = isConnected || isMorph ? node.gy : node.sy;
          const isHub = idx === 6;

          return (
            <g
              key={node.id}
              style={{
                transform: `translate(${x}px, ${y}px)`,
                opacity: nodesVisible ? 1 : 0,
                transition: `transform 760ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 35}ms, opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 65}ms`,
              }}
            >
              <circle
                r={isHub ? 11 : 8}
                fill={isConnected ? 'rgba(34, 211, 238, 0.14)' : 'rgba(148, 163, 184, 0.08)'}
                stroke={isConnected ? '#22D3EE' : '#384A73'}
                strokeWidth="1.25"
                style={{ transition: 'stroke 500ms ease, fill 500ms ease' }}
              />
              <circle
                r={isHub ? 4 : 3}
                fill={isConnected ? '#22D3EE' : '#64748B'}
                style={{ transition: 'fill 500ms ease' }}
              />
            </g>
          );
        })}
      </svg>

      {/* Center Logo Morph + Letter-by-letter Wordmark + Tagline (2.2 - 3.5s) */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6"
        style={{
          opacity: isMorph || isGlide ? 1 : 0,
          transition: 'opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Gliding logo container */}
        <div
          className="flex items-center gap-3.5"
          style={{
            transform: isGlide
              ? 'translate(calc(-50vw + 94px), calc(-50vh + 34px)) scale(0.68)'
              : isMorph
                ? 'translate(0, 0) scale(1)'
                : 'translate(0, 0) scale(0.84)',
            transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <LogoMark size={48} glow />
          <div
            className="text-[32px] sm:text-[38px] font-semibold tracking-[-0.03em] text-[#E6EAF2] flex items-center"
            style={{
              textShadow: '0 0 28px rgba(34, 211, 238, 0.28)',
            }}
          >
            {WORDMARK.slice(0, typedCount)
              .split('')
              .map((char, idx) => (
                <span
                  key={idx}
                  className={idx >= 6 ? 'lucid-gradient-text' : ''}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            {isMorph && typedCount < WORDMARK.length && (
              <span
                className="inline-block w-[2px] h-8 ml-0.5 bg-[#22D3EE]"
                aria-hidden="true"
              />
            )}
          </div>
        </div>

        {/* Tagline */}
        <p
          className="mt-4 text-[15px] text-[#94A3B8] text-center tracking-[-0.01em]"
          style={{
            opacity: showTagline && !isGlide ? 1 : 0,
            transform: showTagline && !isGlide ? 'translateY(0)' : 'translateY(6px)',
            transition:
              'opacity 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          Ask in plain English. Get answers you can trust.
        </p>
      </div>

      {/* Subtle Skip text button bottom-right */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed bottom-6 right-7 text-[12px] font-medium tracking-[0.02em] text-[#64748B] hover:text-[#E6EAF2] transition-colors duration-200 cursor-pointer px-2.5 py-1.5 rounded-lg"
      >
        Skip
      </button>
    </div>
  );
}
