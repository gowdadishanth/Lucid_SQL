import React, { useState } from 'react';
import { BarChart3, BookOpen, Code2, GitBranch, Layers, Table2 } from 'lucide-react';
import { Badge, CodeBlock, Skeleton, Tabs, type TabItem } from '../ui/Primitives';

interface AnswerCardProps {
  open?: boolean;
  initialTab?: 'table' | 'chart' | 'sql' | 'definition';
  className?: string;
}

const ANSWER_TABS: TabItem[] = [
  { id: 'table', label: 'Result Table', icon: <Table2 className="w-4 h-4" strokeWidth={1.75} /> },
  { id: 'chart', label: 'Chart', icon: <BarChart3 className="w-4 h-4" strokeWidth={1.75} /> },
  { id: 'sql', label: 'SQL', icon: <Code2 className="w-4 h-4" strokeWidth={1.75} /> },
  { id: 'definition', label: 'Definition', icon: <BookOpen className="w-4 h-4" strokeWidth={1.75} /> },
];

export default function AnswerCard({
  open = true,
  initialTab = 'table',
  className = '',
}: AnswerCardProps) {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [sqlRevealCount, setSqlRevealCount] = useState(1);

  const handleTabChange = (nextTab: string) => {
    setActiveTab(nextTab);
    if (nextTab === 'sql') {
      setSqlRevealCount((c) => c + 1);
    }
  };

  return (
    <div className={`lucid-expand ${className}`} data-open={open ? 'true' : 'false'}>
      <div>
        <div
          data-component="AnswerCard"
          className="lucid-card overflow-hidden"
        >
          {/* Card header */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 pt-5 pb-3"
          >
            <div className="flex items-center gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="text-[15px] font-semibold tracking-[-0.01em]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Result
                  </span>
                  <Badge variant="validated">Validated</Badge>
                </div>
                <Skeleton className="h-2.5 w-48" />
              </div>
            </div>

            <div className="flex items-center gap-2 text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
              <span>Semantic Layer</span>
              <span aria-hidden="true">·</span>
              <span>Deterministic</span>
            </div>
          </div>

          {/* Sliding underline tabs */}
          <div className="px-5 sm:px-6">
            <Tabs items={ANSWER_TABS} value={activeTab} onChange={handleTabChange} />
          </div>

          {/* Tab panels */}
          <div className="p-5 sm:p-6">
            {activeTab === 'table' && (
              <div className="space-y-4 lucid-page-enter">
                <div
                  className="rounded-[12px] overflow-hidden"
                  style={{
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-base)',
                  }}
                >
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr
                          className="border-b text-[12px] font-medium uppercase tracking-[0.04em]"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          <th className="py-3 px-4 font-medium">Dimension</th>
                          <th className="py-3 px-4 font-medium">Metric</th>
                          <th className="py-3 px-4 font-medium text-right">Result</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3].map((row) => (
                          <tr
                            key={row}
                            className="border-b last:border-b-0"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          >
                            <td className="py-3.5 px-4">
                              <Skeleton
                                className="h-3"
                                style={{ width: `${55 + ((row * 17) % 30)}%`, maxWidth: '150px' }}
                              />
                            </td>
                            <td className="py-3.5 px-4">
                              <Skeleton
                                className="h-3"
                                style={{ width: `${45 + ((row * 13) % 35)}%`, maxWidth: '120px' }}
                              />
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex justify-end">
                                <Skeleton className="h-3 w-16" />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="text-center text-[12px]" style={{ color: 'var(--text-muted)' }}>
                  Your results will appear here
                </p>
              </div>
            )}

            {activeTab === 'chart' && (
              <div className="space-y-4 lucid-page-enter">
                <div
                  className="relative rounded-[14px] p-5 sm:p-6 min-h-[240px] flex flex-col justify-between"
                  style={{
                    border: '1px dashed var(--border-dashed)',
                    backgroundColor: 'var(--bg-subtle)',
                  }}
                >
                  {/* Subtle horizontal reference lines */}
                  <div className="flex-1 flex flex-col justify-between py-2">
                    {[0, 1, 2, 3].map((line) => (
                      <div key={line} className="flex items-center gap-3">
                        <span className="w-10 text-right font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          —
                        </span>
                        <div
                          className="flex-1 border-b border-dashed"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Centered empty helper overlay */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <div
                      className="w-10 h-10 rounded-[12px] flex items-center justify-center mb-2.5"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-default)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <BarChart3 className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <p className="text-[14px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                      Your results will appear here
                    </p>
                    <p className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>
                      Visualizations render automatically from returned dimensions and metrics
                    </p>
                  </div>

                  {/* Axis footer labels */}
                  <div
                    className="flex items-center justify-between pl-13 pt-3 text-[11px] font-mono"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span>Dimension</span>
                    <span>Metric</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sql' && (
              <div className="lucid-page-enter">
                <CodeBlock
                  label="Generated SQL"
                  badgeVariant="validated"
                  badgeText="Validated"
                  helperComment="-- Validated SQL compiled from governed semantic definitions will appear here"
                  lines={6}
                  revealKey={sqlRevealCount}
                />
              </div>
            )}

            {activeTab === 'definition' && (
              <div className="space-y-4 lucid-page-enter">
                <div className="flex items-center justify-between gap-2">
                  <h4
                    className="text-[14px] font-semibold tracking-[-0.01em]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    How this was calculated
                  </h4>
                  <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    Governed lineage
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: 'Metric', icon: Layers, note: 'Formula and aggregation rules' },
                    { title: 'Dimension', icon: Table2, note: 'Grouping and granularity' },
                    { title: 'Join Path', icon: GitBranch, note: 'Verified entity relationships' },
                    { title: 'Filters', icon: BookOpen, note: 'Applied governance constraints' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-[12px] p-4 space-y-2.5"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} strokeWidth={1.75} />
                          <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                            {item.title}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <Skeleton className="h-2.5 w-3/4" />
                          <Skeleton className="h-2.5 w-1/2" />
                        </div>
                        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {item.note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
