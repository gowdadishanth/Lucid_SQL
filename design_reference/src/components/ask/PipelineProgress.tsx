import React from 'react';
import { Check, Cpu, GitMerge, Play, ShieldCheck, Sparkles } from 'lucide-react';

export const PIPELINE_STEPS = [
  { id: 'understanding', label: 'Understanding', icon: Sparkles },
  { id: 'mapping', label: 'Mapping', icon: GitMerge },
  { id: 'compiling', label: 'Compiling', icon: Cpu },
  { id: 'validating', label: 'Validating', icon: ShieldCheck },
  { id: 'running', label: 'Running', icon: Play },
] as const;

interface PipelineProgressProps {
  /** 0-4 active step index; 5 means all completed; -1 means idle */
  activeStep: number;
  onSelectStep?: (stepIndex: number) => void;
  className?: string;
}

export default function PipelineProgress({
  activeStep,
  onSelectStep,
  className = '',
}: PipelineProgressProps) {
  return (
    <div
      data-component="PipelineProgress"
      className={`lucid-card p-5 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: activeStep >= 5 ? 'var(--status-success)' : 'var(--accent-cyan)',
              boxShadow:
                activeStep >= 0 && activeStep < 5
                  ? '0 0 10px var(--accent-cyan)'
                  : 'none',
            }}
          />
          <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
            Deterministic compilation pipeline
          </span>
        </div>
        <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
          {activeStep < 0
            ? 'Idle'
            : activeStep >= PIPELINE_STEPS.length
              ? '5 / 5 complete'
              : `Step ${activeStep + 1} of ${PIPELINE_STEPS.length}`}
        </span>
      </div>

      {/* Step rail */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0">
        {PIPELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = activeStep > idx;
          const isActive = activeStep === idx;
          const isLit = isCompleted || isActive;

          return (
            <React.Fragment key={step.id}>
              <button
                type="button"
                onClick={() => onSelectStep?.(idx)}
                className={`group flex items-center gap-2.5 text-left transition-all duration-300 ${
                  onSelectStep ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isActive ? 'lucid-pulse-ring' : ''
                  }`}
                  style={{
                    backgroundColor: isLit ? 'var(--accent-cyan-soft)' : 'var(--bg-elevated)',
                    border: `1px solid ${isLit ? 'var(--accent-cyan-border)' : 'var(--border-subtle)'}`,
                    color: isLit ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  }}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" strokeWidth={2.25} />
                  ) : (
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  )}
                </span>
                <div className="min-w-0">
                  <div
                    className="text-[13px] font-medium whitespace-nowrap transition-colors duration-300"
                    style={{
                      color: isLit ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {step.label}
                  </div>
                  <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {isCompleted ? 'Verified' : isActive ? 'In progress' : 'Pending'}
                  </div>
                </div>
              </button>

              {idx < PIPELINE_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:block flex-1 h-[2px] mx-3 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--border-subtle)' }}
                >
                  <div
                    className="h-full lucid-gradient transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      width: activeStep > idx ? '100%' : activeStep === idx ? '45%' : '0%',
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
