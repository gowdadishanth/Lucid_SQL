import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, CornerDownLeft, Sparkles } from 'lucide-react';
import { LogoMark } from '../components/ui/Logo';
import { Button, Chip, RevealSection, useToast } from '../components/ui/Primitives';
import PipelineProgress, { PIPELINE_STEPS } from '../components/ask/PipelineProgress';
import ClarificationCard from '../components/ask/ClarificationCard';
import AnswerCard from '../components/ask/AnswerCard';
import type { ModelProvider } from '../components/Sidebar';

type PreviewFilter = 'all' | 'pipeline' | 'clarification' | 'answer';

interface AskPageProps {
  model: ModelProvider;
}

export default function AskPage({ model }: AskPageProps) {
  const [query, setQuery] = useState('');
  const [inputFocused, setInputFocused] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(2); // Default showcases mid-pipeline lit in cyan
  const [isRunning, setIsRunning] = useState(false);
  const [answerOpen, setAnswerOpen] = useState(true);
  const [previewFilter, setPreviewFilter] = useState<PreviewFilter>('all');
  const runTimersRef = useRef<number[]>([]);
  const surfacesRef = useRef<HTMLDivElement>(null);
  const { pushToast } = useToast();

  const clearRunTimers = () => {
    runTimersRef.current.forEach((id) => window.clearTimeout(id));
    runTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearRunTimers();
  }, []);

  const triggerPipelineRun = (sourceLabel?: string) => {
    clearRunTimers();
    setPreviewFilter('all');
    setIsRunning(true);
    setAnswerOpen(false);
    setActiveStep(0);

    surfacesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    PIPELINE_STEPS.forEach((_, idx) => {
      const timer = window.setTimeout(() => {
        setActiveStep(idx);
      }, idx * 480);
      runTimersRef.current.push(timer);
    });

    const doneTimer = window.setTimeout(() => {
      setActiveStep(PIPELINE_STEPS.length);
      setIsRunning(false);
      setAnswerOpen(true);
      pushToast({
        variant: 'validated',
        title: 'Compilation pipeline ready',
        description: sourceLabel
          ? `Compiled via governed definitions (${model}).`
          : `Validated empty result surface ready (${model}).`,
      });
    }, PIPELINE_STEPS.length * 480 + 180);
    runTimersRef.current.push(doneTimer);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setQuery('');
    triggerPipelineRun(trimmed || undefined);
  };

  const handleClarificationConfirm = (optionId: string, remember: boolean) => {
    setAnswerOpen(true);
    pushToast({
      variant: 'ambiguous',
      title: `Selected ${optionId.replace('-', ' ').toUpperCase()}`,
      description: remember
        ? 'Preference saved for future disambiguation.'
        : 'Applied to the current compilation.',
    });
    triggerPipelineRun();
  };

  const showPipeline = previewFilter === 'all' || previewFilter === 'pipeline';
  const showClarification = previewFilter === 'all' || previewFilter === 'clarification';
  const showAnswer = previewFilter === 'all' || previewFilter === 'answer';

  return (
    <div className="relative flex flex-col min-h-[calc(100vh-4rem)] lg:min-h-screen">
      {/* Subtle architectural background grid in hero area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] lucid-grid-bg opacity-65"
        style={{
          maskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
        }}
      />

      {/* Top subtle workspace bar */}
      <div className="relative z-10 w-full max-w-[960px] mx-auto px-4 sm:px-8 pt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text-muted)' }}>
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: 'var(--status-success)' }}
          />
          <span>Governed semantic compiler</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{model}</span>
        </div>

        {/* Clean state inspector filter */}
        <div
          className="inline-flex items-center p-0.5 rounded-[10px]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {(
            [
              { id: 'all', label: 'All States' },
              { id: 'pipeline', label: 'Pipeline' },
              { id: 'clarification', label: 'Clarification' },
              { id: 'answer', label: 'Answer' },
            ] as Array<{ id: PreviewFilter; label: string }>
          ).map((tab) => {
            const active = previewFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setPreviewFilter(tab.id);
                  if (tab.id === 'answer') setAnswerOpen(true);
                }}
                className="px-2.5 py-1 rounded-[8px] text-[12px] font-medium cursor-pointer transition-all duration-200"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main scrollable content */}
      <div className="relative z-10 flex-1 w-full max-w-[960px] mx-auto px-4 sm:px-8 pb-44">
        {/* Centered Welcome Hero (Empty State) */}
        <section className="pt-12 sm:pt-16 pb-12 text-center flex flex-col items-center">
          <div
            className="w-16 h-16 rounded-[20px] flex items-center justify-center mb-6 relative"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-default)',
              boxShadow: '0 0 42px -12px var(--accent-glow), var(--shadow-card)',
            }}
          >
            <LogoMark size={38} glow />
          </div>

          <h1
            className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] max-w-2xl"
            style={{ color: 'var(--text-primary)' }}
          >
            What would you like to know?
          </h1>

          <p
            className="mt-3.5 text-[15px] leading-relaxed max-w-xl"
            style={{ color: 'var(--text-secondary)' }}
          >
            Answers are built strictly from governed definitions in your semantic layer. Ambiguous
            terms trigger a clarification before deterministic SQL is compiled and validated.
          </p>

          {/* Empty suggestion-chip row — neutral placeholder chips only */}
          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
            aria-label="Suggested questions"
          >
            {[0, 1, 2, 3].map((idx) => (
              <Chip
                key={idx}
                variant="outlined"
                icon={<Sparkles className="w-3.5 h-3.5 opacity-70" style={{ color: 'var(--accent-cyan)' }} />}
                onClick={() => triggerPipelineRun()}
              >
                Suggested question
              </Chip>
            ))}
          </div>
        </section>

        {/* Designed Response Surfaces (Empty / Skeleton States) */}
        <div ref={surfacesRef} className="space-y-8 pt-2">
          {/* 1. Loading / Pipeline Progress State */}
          {showPipeline && (
            <RevealSection index={0}>
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[12px] font-medium uppercase tracking-[0.07em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Pipeline State
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => triggerPipelineRun()}
                  disabled={isRunning}
                >
                  {isRunning ? 'Running pipeline...' : 'Simulate pipeline'}
                </Button>
              </div>
              <PipelineProgress
                activeStep={activeStep}
                onSelectStep={(stepIdx) => {
                  clearRunTimers();
                  setIsRunning(false);
                  setActiveStep(stepIdx);
                }}
              />
            </RevealSection>
          )}

          {/* 2. Clarification Card Component */}
          {showClarification && (
            <RevealSection index={1}>
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[12px] font-medium uppercase tracking-[0.07em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Ambiguity Resolution
                </span>
                <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                  Select an option to preview focus
                </span>
              </div>
              <ClarificationCard onConfirm={handleClarificationConfirm} />
            </RevealSection>
          )}

          {/* 3. Answer Card Component (Empty / Skeleton Form) */}
          {showAnswer && (
            <RevealSection index={2}>
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[12px] font-medium uppercase tracking-[0.07em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Answer Surface
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAnswerOpen((o) => !o)}
                >
                  {answerOpen ? 'Collapse card' : 'Expand card'}
                </Button>
              </div>
              <AnswerCard open={answerOpen} />
            </RevealSection>
          )}
        </div>
      </div>

      {/* Pinned Bottom Glassmorphic Chat Input */}
      <div
        className="sticky bottom-0 z-20 px-4 sm:px-8 pb-5 pt-6 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, var(--bg-base) 58%, transparent 100%)',
        }}
      >
        <form
          onSubmit={handleSubmit}
          className="pointer-events-auto max-w-[820px] mx-auto"
        >
          <div
            data-component="ChatComposer"
            className="rounded-[16px] p-2.5 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              backgroundColor: 'var(--bg-glass)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              border: `1px solid ${
                inputFocused ? 'var(--accent-cyan-border)' : 'var(--border-default)'
              }`,
              boxShadow: inputFocused ? 'var(--shadow-focus)' : 'var(--shadow-composer)',
            }}
          >
            <div className="flex items-center gap-3 pl-2.5 pr-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setInputFocused(true)}
                onBlur={() => setInputFocused(false)}
                placeholder="Ask a question in plain English..."
                aria-label="Ask a question in plain English"
                className="flex-1 h-11 bg-transparent text-[15px] outline-none placeholder:text-[var(--text-muted)]"
                style={{ color: 'var(--text-primary)' }}
              />

              <div className="hidden sm:flex items-center gap-1.5 text-[12px] pr-1 select-none" style={{ color: 'var(--text-muted)' }}>
                <kbd
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] text-[11px]"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <CornerDownLeft className="w-3 h-3" />
                  Enter
                </kbd>
                <span>to send</span>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                className="h-10 px-4 rounded-[12px] shrink-0"
                aria-label="Send question"
              >
                <span className="hidden sm:inline">Ask</span>
                <ArrowUp className="w-4 h-4" strokeWidth={2.25} />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
