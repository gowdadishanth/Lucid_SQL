import React, { useState } from 'react';
import { CheckCircle2, Columns2, Play, Repeat, ShieldCheck, Terminal } from 'lucide-react';
import {
  Badge,
  Button,
  CodeBlock,
  Input,
  RevealSection,
  Skeleton,
  useToast,
} from '../components/ui/Primitives';

export default function ComparePage() {
  const [question, setQuestion] = useState('');
  const [repeat3x, setRepeat3x] = useState(true);
  const [runKey, setRunKey] = useState(0);
  const [running, setRunning] = useState(false);
  const { pushToast } = useToast();

  const handleRunBoth = (e: React.FormEvent) => {
    e.preventDefault();
    setRunning(true);
    setRunKey((k) => k + 1);
    window.setTimeout(() => {
      setRunning(false);
      pushToast({
        variant: 'neutral',
        title: repeat3x ? 'Ready for 3× consistency run' : 'Ready for side-by-side run',
        description: 'Connect a semantic compiler and baseline model to populate comparison results.',
      });
    }, 800);
  };

  const consistencySlots = repeat3x ? ['Run 1', 'Run 2', 'Run 3'] : ['Single Run'];

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <header className="space-y-1.5">
        <h1
          className="text-[32px] font-semibold tracking-[-0.025em] leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Compare
        </h1>
        <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
          Evaluate governed semantic compilation side by side against a direct text-to-SQL baseline.
        </p>
      </header>

      {/* Shared Question Bar */}
      <form
        onSubmit={handleRunBoth}
        data-component="CompareInputBar"
        className="lucid-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-3.5"
      >
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          leftIcon={<Columns2 className="w-4 h-4" strokeWidth={1.75} />}
          placeholder="Enter a plain-English analytical question to run through both pipelines..."
          wrapperClassName="flex-1 h-11"
        />

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
          {/* Repeat 3x Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={repeat3x}
            onClick={() => setRepeat3x((v) => !v)}
            className="inline-flex items-center gap-2.5 h-11 px-3.5 rounded-[12px] cursor-pointer transition-all duration-200 select-none"
            style={{
              backgroundColor: repeat3x ? 'var(--accent-cyan-soft)' : 'var(--bg-elevated)',
              border: `1px solid ${
                repeat3x ? 'var(--accent-cyan-border)' : 'var(--border-default)'
              }`,
              color: repeat3x ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Repeat
              className="w-4 h-4"
              style={{ color: repeat3x ? 'var(--accent-cyan)' : 'var(--text-muted)' }}
            />
            <span className="text-[13px] font-medium">Repeat 3×</span>
            <span
              className="w-8 h-4.5 rounded-full p-0.5 flex items-center transition-colors duration-200"
              style={{
                backgroundColor: repeat3x ? 'var(--accent-cyan)' : 'var(--border-strong)',
              }}
            >
              <span
                className="w-3.5 h-3.5 rounded-full bg-[#0B1020] transition-transform duration-200"
                style={{
                  transform: repeat3x ? 'translateX(14px)' : 'translateX(0px)',
                }}
              />
            </span>
          </button>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            leftIcon={<Play className="w-4 h-4" />}
            disabled={running}
          >
            {running ? 'Running...' : 'Run both'}
          </Button>
        </div>
      </form>

      {/* Two Equal Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT COLUMN: Semantic Layer (Cyan header accent) */}
        <RevealSection index={0}>
          <section
            data-component="SemanticCompareColumn"
            className="lucid-card overflow-hidden flex flex-col h-full"
          >
            {/* Cyan-to-blue top hairline */}
            <div className="h-[3px] w-full lucid-gradient" />

            <div
              className="px-5 py-4 border-b flex items-center justify-between gap-3"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--accent-cyan-soft)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4.5 h-4.5" style={{ color: 'var(--accent-cyan)' }} />
                <h2
                  className="text-[16px] font-semibold tracking-[-0.015em]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Semantic Layer
                </h2>
              </div>
              <Badge variant="validated">Governed</Badge>
            </div>

            <div className="p-5 space-y-5 flex-1 flex flex-col justify-between">
              {/* Result Area */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium uppercase tracking-[0.06em]" style={{ color: 'var(--text-muted)' }}>
                    Result
                  </span>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Deterministic
                  </span>
                </div>
                <div
                  className="rounded-[12px] p-5 space-y-3"
                  style={{
                    border: '1px dashed var(--border-dashed)',
                    backgroundColor: 'var(--bg-subtle)',
                  }}
                >
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-2/3" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-3/5" />
                  </div>
                  <p className="text-[12px] pt-2" style={{ color: 'var(--text-muted)' }}>
                    Your results will appear here
                  </p>
                </div>
              </div>

              {/* SQL Block */}
              <div className="space-y-2.5">
                <span className="text-[12px] font-medium uppercase tracking-[0.06em]" style={{ color: 'var(--text-muted)' }}>
                  Compiled SQL
                </span>
                <CodeBlock
                  label="Semantic SQL"
                  badgeVariant="validated"
                  badgeText="Validated"
                  helperComment="-- Governed SQL will appear here"
                  lines={4}
                  revealKey={runKey}
                />
              </div>

              {/* Consistency Indicator Slot */}
              <div
                className="rounded-[12px] p-4 space-y-3"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-cyan)' }} />
                    Consistency
                  </span>
                  <span className="font-mono text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    —
                  </span>
                </div>
                <div
                  className={`grid gap-2 ${repeat3x ? 'grid-cols-3' : 'grid-cols-1'}`}
                >
                  {consistencySlots.map((slot) => (
                    <div
                      key={slot}
                      className="rounded-[9px] px-3 py-2 flex items-center justify-between"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        {slot}
                      </span>
                      <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        —
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </RevealSection>

        {/* RIGHT COLUMN: Direct Text-to-SQL Baseline (Muted grey header) */}
        <RevealSection index={1}>
          <section
            data-component="BaselineCompareColumn"
            className="lucid-card overflow-hidden flex flex-col h-full"
          >
            {/* Muted neutral top hairline */}
            <div
              className="h-[3px] w-full"
              style={{ backgroundColor: 'var(--border-strong)' }}
            />

            <div
              className="px-5 py-4 border-b flex items-center justify-between gap-3"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <Terminal className="w-4.5 h-4.5" style={{ color: 'var(--text-muted)' }} />
                <h2
                  className="text-[16px] font-semibold tracking-[-0.015em]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Direct Text-to-SQL Baseline
                </h2>
              </div>
              <Badge variant="neutral" showIcon={false}>
                Unconstrained
              </Badge>
            </div>

            <div className="p-5 space-y-5 flex-1 flex flex-col justify-between">
              {/* Result Area */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium uppercase tracking-[0.06em]" style={{ color: 'var(--text-muted)' }}>
                    Result
                  </span>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Direct prompt
                  </span>
                </div>
                <div
                  className="rounded-[12px] p-5 space-y-3"
                  style={{
                    border: '1px dashed var(--border-dashed)',
                    backgroundColor: 'var(--bg-subtle)',
                  }}
                >
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-3/5" />
                    <Skeleton className="h-3 w-2/5" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <p className="text-[12px] pt-2" style={{ color: 'var(--text-muted)' }}>
                    Your results will appear here
                  </p>
                </div>
              </div>

              {/* SQL Block */}
              <div className="space-y-2.5">
                <span className="text-[12px] font-medium uppercase tracking-[0.06em]" style={{ color: 'var(--text-muted)' }}>
                  Generated SQL
                </span>
                <CodeBlock
                  label="Baseline SQL"
                  badgeVariant="neutral"
                  badgeText="Unverified"
                  helperComment="-- Direct text-to-SQL output will appear here"
                  lines={4}
                  revealKey={runKey}
                />
              </div>

              {/* Consistency Indicator Slot */}
              <div
                className="rounded-[12px] p-4 space-y-3"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                    <Repeat className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                    Consistency
                  </span>
                  <span className="font-mono text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    —
                  </span>
                </div>
                <div
                  className={`grid gap-2 ${repeat3x ? 'grid-cols-3' : 'grid-cols-1'}`}
                >
                  {consistencySlots.map((slot) => (
                    <div
                      key={slot}
                      className="rounded-[9px] px-3 py-2 flex items-center justify-between"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        {slot}
                      </span>
                      <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        —
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </RevealSection>
      </div>
    </div>
  );
}
