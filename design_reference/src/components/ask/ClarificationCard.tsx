import React, { useState } from 'react';
import { Check, HelpCircle } from 'lucide-react';
import { Badge, Button, Skeleton } from '../ui/Primitives';

export interface ClarificationOption {
  id: string;
  label: string;
  kind: string;
}

const DEFAULT_OPTIONS: ClarificationOption[] = [
  { id: 'option-a', label: 'Option A', kind: 'Metric' },
  { id: 'option-b', label: 'Option B', kind: 'Metric' },
  { id: 'option-c', label: 'Option C', kind: 'Dimension' },
];

interface ClarificationCardProps {
  options?: ClarificationOption[];
  onConfirm?: (optionId: string, remember: boolean) => void;
  className?: string;
}

export default function ClarificationCard({
  options = DEFAULT_OPTIONS,
  onConfirm,
  className = '',
}: ClarificationCardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [remember, setRemember] = useState(false);

  return (
    <div
      data-component="ClarificationCard"
      className={`lucid-card relative overflow-hidden p-5 sm:p-6 ${className}`}
      style={{
        borderLeft: '3px solid var(--status-amber)',
      }}
    >
      {/* Subtle calm amber ambient highlight along left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-32 opacity-40"
        style={{
          background:
            'linear-gradient(90deg, var(--status-amber-bg) 0%, transparent 100%)',
        }}
      />

      <div className="relative space-y-5">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0 mt-0.5"
              style={{
                backgroundColor: 'var(--status-amber-bg)',
                border: '1px solid var(--status-amber-border)',
                color: 'var(--status-amber)',
              }}
            >
              <HelpCircle className="w-[18px] h-[18px]" strokeWidth={1.85} />
            </div>
            <div>
              <h3
                className="text-[18px] font-semibold tracking-[-0.015em]"
                style={{ color: 'var(--text-primary)' }}
              >
                This could mean a few things
              </h3>
              <p className="text-[14px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                Choose the governed definition you intend so compilation stays exact.
              </p>
            </div>
          </div>
          <Badge variant="ambiguous">Clarification needed</Badge>
        </div>

        {/* Selectable pill cards */}
        <div
          role="radiogroup"
          aria-label="Disambiguation options"
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {options.map((opt) => {
            const isSelected = selectedId === opt.id;
            const hasSelection = selectedId !== null;
            const dimmed = hasSelection && !isSelected;

            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedId(isSelected ? null : opt.id)}
                className="text-left rounded-[14px] p-4 cursor-pointer transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-none"
                style={{
                  backgroundColor: isSelected ? 'var(--status-amber-bg)' : 'var(--bg-elevated)',
                  border: `1px solid ${
                    isSelected ? 'var(--status-amber-border)' : 'var(--border-default)'
                  }`,
                  opacity: dimmed ? 0.45 : 1,
                  boxShadow: isSelected
                    ? '0 0 0 1px var(--status-amber-border), 0 8px 20px -12px rgba(245, 158, 11, 0.35)'
                    : 'none',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className="text-[14px] font-semibold"
                    style={{
                      color: isSelected ? 'var(--status-amber)' : 'var(--text-primary)',
                    }}
                  >
                    {opt.label}
                  </span>
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{
                      backgroundColor: isSelected ? 'var(--status-amber)' : 'transparent',
                      border: `1.5px solid ${
                        isSelected ? 'var(--status-amber)' : 'var(--border-strong)'
                      }`,
                    }}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 text-[#0B1020]" strokeWidth={3} />}
                  </span>
                </div>

                <span
                  className="inline-block text-[11px] font-mono px-2 py-0.5 rounded-md mb-2.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {opt.kind}
                </span>

                <div className="space-y-1.5">
                  <Skeleton className="h-2.5 w-4/5" />
                  <Skeleton className="h-2.5 w-3/5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer: Remember my choice + Confirm */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
            <button
              type="button"
              role="checkbox"
              aria-checked={remember}
              onClick={() => setRemember((r) => !r)}
              className="w-4 h-4 rounded-[5px] flex items-center justify-center transition-colors duration-150 cursor-pointer"
              style={{
                backgroundColor: remember ? 'var(--status-amber)' : 'var(--bg-elevated)',
                border: `1px solid ${remember ? 'var(--status-amber)' : 'var(--border-strong)'}`,
              }}
            >
              {remember && <Check className="w-3 h-3 text-[#0B1020]" strokeWidth={3} />}
            </button>
            <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
              Remember my choice
            </span>
          </label>

          <div className="flex items-center gap-2">
            {selectedId && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedId(null)}
              >
                Clear
              </Button>
            )}
            <Button
              variant={selectedId ? 'primary' : 'secondary'}
              size="sm"
              disabled={!selectedId}
              onClick={() => {
                if (selectedId) onConfirm?.(selectedId, remember);
              }}
            >
              Continue with selection
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
