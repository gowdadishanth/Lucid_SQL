import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  HelpCircle,
  Play,
  Repeat,
} from 'lucide-react';
import {
  Button,
  KpiCard,
  RevealSection,
  Skeleton,
  useToast,
} from '../components/ui/Primitives';

export default function EvaluationPage() {
  const [evaluating, setEvaluating] = useState(false);
  const { pushToast } = useToast();

  const handleRunEvaluation = () => {
    setEvaluating(true);
    window.setTimeout(() => {
      setEvaluating(false);
      pushToast({
        variant: 'neutral',
        title: 'Evaluation suite not connected',
        description: 'Connect your benchmark dataset and semantic engine to run evaluations.',
      });
    }, 900);
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1
            className="text-[32px] font-semibold tracking-[-0.025em] leading-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Evaluation
          </h1>
          <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
            Measure execution accuracy, determinism, SQL validity, and ambiguity handling across test suites.
          </p>
        </div>

        <Button
          variant="primary"
          size="lg"
          leftIcon={<Play className="w-4 h-4" />}
          onClick={handleRunEvaluation}
          disabled={evaluating}
        >
          {evaluating ? 'Running Evaluation...' : 'Run Evaluation'}
        </Button>
      </header>

      {/* KPI Card Row — strictly empty values "—" */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Execution Accuracy"
          value="—"
          caption="Run an evaluation to see results"
          icon={<CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />}
          delayMs={0}
        />
        <KpiCard
          label="Consistency"
          value="—"
          caption="Repeated-run stability"
          icon={<Repeat className="w-4 h-4" strokeWidth={1.75} />}
          delayMs={60}
        />
        <KpiCard
          label="Invalid SQL Rate"
          value="—"
          caption="Compiler rejection ratio"
          icon={<AlertCircle className="w-4 h-4" strokeWidth={1.75} />}
          delayMs={120}
        />
        <KpiCard
          label="Ambiguity Handling"
          value="—"
          caption="Clarification precision"
          icon={<HelpCircle className="w-4 h-4" strokeWidth={1.75} />}
          delayMs={180}
        />
      </section>

      {/* Empty Chart Frames */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Grouped Bar Chart Frame */}
        <RevealSection index={0}>
          <div data-component="EmptyChartCard" className="lucid-card p-6 space-y-5 h-full flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  className="text-[18px] font-semibold tracking-[-0.015em]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Accuracy by difficulty
                </h2>
                <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Grouped comparison across complexity tiers
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-cyan)' }} />
                  Semantic Layer
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--border-strong)' }} />
                  Baseline
                </span>
              </div>
            </div>

            <div
              className="relative flex-1 min-h-[250px] rounded-[14px] p-5 flex flex-col justify-between"
              style={{
                border: '1px dashed var(--border-dashed)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              {/* Horizontal reference rails */}
              <div className="flex-1 flex flex-col justify-between py-2">
                {[0, 1, 2, 3].map((row) => (
                  <div key={row} className="flex items-center gap-3">
                    <span className="w-6 text-right font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      —
                    </span>
                    <div
                      className="flex-1 border-b border-dashed"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    />
                  </div>
                ))}
              </div>

              {/* Faint outlined bar slot silhouettes (purely structural, equal neutral height) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-14 bottom-11 flex items-end justify-around gap-4 opacity-45"
              >
                {[0, 1, 2].map((group) => (
                  <div key={group} className="flex items-end gap-2">
                    <div
                      className="w-6 h-16 rounded-t-[6px]"
                      style={{ border: '1px dashed var(--accent-cyan-border)' }}
                    />
                    <div
                      className="w-6 h-16 rounded-t-[6px]"
                      style={{ border: '1px dashed var(--border-strong)' }}
                    />
                  </div>
                ))}
              </div>

              {/* Centered helper text */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <div
                  className="w-9 h-9 rounded-[11px] flex items-center justify-center mb-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <BarChart3 className="w-4.5 h-4.5" strokeWidth={1.6} />
                </div>
                <p className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                  Run an evaluation to see results
                </p>
              </div>

              {/* X-axis category placeholders */}
              <div
                className="flex items-center justify-around pl-9 pt-3 text-[11px] font-mono"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>Tier 1</span>
                <span>Tier 2</span>
                <span>Tier 3</span>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Chart 2: Comparison Chart Area */}
        <RevealSection index={1}>
          <div data-component="EmptyComparisonChart" className="lucid-card p-6 space-y-5 h-full flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  className="text-[18px] font-semibold tracking-[-0.015em]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Semantic vs Baseline Comparison
                </h2>
                <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  Validation rate and multi-run consistency profile
                </p>
              </div>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                —
              </span>
            </div>

            <div
              className="relative flex-1 min-h-[250px] rounded-[14px] p-5 flex flex-col justify-between"
              style={{
                border: '1px dashed var(--border-dashed)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              <div className="flex-1 flex flex-col justify-between py-2">
                {[0, 1, 2, 3].map((row) => (
                  <div key={row} className="flex items-center gap-3">
                    <span className="w-6 text-right font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      —
                    </span>
                    <div
                      className="flex-1 border-b border-dashed"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    />
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <div
                  className="w-9 h-9 rounded-[11px] flex items-center justify-center mb-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <Activity className="w-4.5 h-4.5" strokeWidth={1.6} />
                </div>
                <p className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                  Run an evaluation to see results
                </p>
              </div>

              <div
                className="flex items-center justify-between pl-9 pt-3 text-[11px] font-mono"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>Dimension</span>
                <span>Metric</span>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* Empty Table of Test Cases */}
      <RevealSection index={2}>
        <section data-component="TestCasesTable" className="lucid-card overflow-hidden">
          <div
            className="px-6 py-4 border-b flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <h2
                className="text-[18px] font-semibold tracking-[-0.015em]"
                style={{ color: 'var(--text-primary)' }}
              >
                Test Cases
              </h2>
              <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Case-by-case comparison between governed compilation and baseline output
              </p>
            </div>
            <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
              — cases
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr
                  className="border-b text-[12px] font-medium uppercase tracking-[0.04em]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <th className="py-3.5 px-6 font-medium">Question</th>
                  <th className="py-3.5 px-4 font-medium">Difficulty</th>
                  <th className="py-3.5 px-4 font-medium">Semantic Result</th>
                  <th className="py-3.5 px-4 font-medium">Baseline Result</th>
                  <th className="py-3.5 px-6 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3].map((row) => (
                  <tr
                    key={row}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <td className="py-4 px-6">
                      <Skeleton className="h-3 w-56" />
                    </td>
                    <td className="py-4 px-4">
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </td>
                    <td className="py-4 px-4">
                      <Skeleton className="h-3 w-24" />
                    </td>
                    <td className="py-4 px-4">
                      <Skeleton className="h-3 w-24" />
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-end">
                        <Skeleton className="h-5 w-20 rounded-full" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="px-6 py-5 border-t text-center"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
              Run an evaluation to see results
            </p>
          </div>
        </section>
      </RevealSection>
    </div>
  );
}
