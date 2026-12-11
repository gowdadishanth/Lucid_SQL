import React, { useState } from 'react';
import {
  Database,
  GitBranch,
  Layers,
  Maximize2,
  Plus,
  SlidersHorizontal,
  Tag,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  Button,
  EmptyStateBlock,
  Input,
  Modal,
  RevealSection,
  SearchInput,
  Skeleton,
  Tabs,
  useToast,
  type TabItem,
} from '../components/ui/Primitives';

type SemanticTab = 'metrics' | 'dimensions' | 'joins' | 'synonyms';

const SEMANTIC_TABS: TabItem[] = [
  { id: 'metrics', label: 'Metrics', icon: <Layers className="w-4 h-4" strokeWidth={1.75} />, count: '—' },
  { id: 'dimensions', label: 'Dimensions', icon: <SlidersHorizontal className="w-4 h-4" strokeWidth={1.75} />, count: '—' },
  { id: 'joins', label: 'Joins', icon: <GitBranch className="w-4 h-4" strokeWidth={1.75} />, count: '—' },
  { id: 'synonyms', label: 'Synonyms', icon: <Tag className="w-4 h-4" strokeWidth={1.75} />, count: '—' },
];

const EMPTY_LABEL_BY_TAB: Record<SemanticTab, { title: string; subtitle: string; cardKind: string }> = {
  metrics: {
    title: 'No metrics defined yet',
    subtitle: 'Governed metrics with canonical formulas and synonyms will appear here.',
    cardKind: 'Metric',
  },
  dimensions: {
    title: 'No dimensions defined yet',
    subtitle: 'Reusable grouping attributes and hierarchies will appear here.',
    cardKind: 'Dimension',
  },
  joins: {
    title: 'No joins defined yet',
    subtitle: 'Verified entity relationships and cardinality rules will appear here.',
    cardKind: 'Join',
  },
  synonyms: {
    title: 'No synonyms defined yet',
    subtitle: 'Business vocabulary mappings to governed fields will appear here.',
    cardKind: 'Synonym',
  },
};

export default function SemanticLayerPage() {
  const [activeTab, setActiveTab] = useState<SemanticTab>('metrics');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const { pushToast } = useToast();

  const tabMeta = EMPTY_LABEL_BY_TAB[activeTab];

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1
            className="text-[32px] font-semibold tracking-[-0.025em] leading-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Semantic Layer
          </h1>
          <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
            Inspect governed metrics, dimensions, verified joins, and vocabulary synonyms.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search definitions..."
            wrapperClassName="w-full sm:w-64"
          />
          <Button
            variant="primary"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setModalOpen(true)}
          >
            New Definition
          </Button>
        </div>
      </header>

      {/* Filter Tabs */}
      <Tabs
        items={SEMANTIC_TABS}
        value={activeTab}
        onChange={(id) => setActiveTab(id as SemanticTab)}
      />

      {/* Definition Cards Grid (Skeleton Form + Empty Status) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2
            className="text-[18px] font-semibold tracking-[-0.015em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {tabMeta.title}
          </h2>
          <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            {tabMeta.subtitle}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[0, 1, 2, 3, 4, 5].map((cardIdx) => (
            <RevealSection key={`${activeTab}-${cardIdx}`} index={cardIdx}>
              <div
                data-component="DefinitionCardSkeleton"
                className="lucid-card lucid-card-interactive p-5 space-y-4 h-full flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  {/* Name + Type Pill */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="space-y-1.5 flex-1">
                      <span
                        className="text-[11px] font-medium uppercase tracking-[0.06em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {tabMeta.cardKind}
                      </span>
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                    <span
                      className="w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Layers className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  </div>

                  {/* Description slot */}
                  <div className="space-y-1.5">
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Description
                    </span>
                    <Skeleton className="h-2.5 w-full" />
                    <Skeleton className="h-2.5 w-4/5" />
                  </div>

                  {/* Formula monospace frame */}
                  <div className="space-y-1.5">
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Formula
                    </span>
                    <div
                      className="rounded-[10px] px-3 py-2.5 flex items-center gap-2"
                      style={{
                        backgroundColor: 'var(--bg-base)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <Skeleton className="h-2.5 w-10" style={{ backgroundColor: 'var(--accent-cyan-soft)' }} />
                      <Skeleton className="h-2.5 w-24" />
                    </div>
                  </div>
                </div>

                {/* Synonyms tags slot */}
                <div
                  className="pt-3 border-t flex items-center justify-between gap-2"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Synonyms
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Skeleton className="h-5 w-14 rounded-full" />
                    <Skeleton className="h-5 w-12 rounded-full" />
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* Large Entity Join Graph Canvas (Empty State) */}
      <RevealSection index={2}>
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ color: 'var(--text-primary)' }}
              >
                Entity Join Graph
              </h2>
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                Visual topology of verified tables and join keys in your semantic layer.
              </p>
            </div>

            {/* Subtle canvas toolbar */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-[10px]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Button variant="icon" size="sm" disabled aria-label="Zoom out">
                <ZoomOut className="w-3.5 h-3.5" />
              </Button>
              <span className="px-2 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                —
              </span>
              <Button variant="icon" size="sm" disabled aria-label="Zoom in">
                <ZoomIn className="w-3.5 h-3.5" />
              </Button>
              <Button variant="icon" size="sm" disabled aria-label="Fit canvas">
                <Maximize2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          <div
            data-component="EntityJoinGraphCanvas"
            className="relative rounded-[16px] min-h-[340px] lucid-dot-grid flex items-center justify-center p-8 overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px dashed var(--border-dashed)',
            }}
          >
            {/* Faint ghost node wireframes suggesting graph structure without fake data */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 300"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
              fill="none"
            >
              <path
                d="M210 110 C 310 110, 310 190, 410 190 M 410 190 C 500 190, 500 115, 590 115"
                stroke="var(--border-strong)"
                strokeWidth="1.25"
                strokeDasharray="4 5"
              />
              <rect
                x="90"
                y="78"
                width="120"
                height="64"
                rx="12"
                stroke="var(--border-strong)"
                strokeDasharray="4 4"
              />
              <rect
                x="350"
                y="158"
                width="120"
                height="64"
                rx="12"
                stroke="var(--border-strong)"
                strokeDasharray="4 4"
              />
              <rect
                x="590"
                y="83"
                width="120"
                height="64"
                rx="12"
                stroke="var(--border-strong)"
                strokeDasharray="4 4"
              />
            </svg>

            <EmptyStateBlock
              dashed={false}
              icon={<Database className="w-5 h-5" strokeWidth={1.6} />}
              title="Entity relationships will appear here"
              description="Connect a warehouse schema and register join paths to inspect the semantic graph."
              className="relative z-10 max-w-md backdrop-blur-xs"
            />
          </div>
        </section>
      </RevealSection>

      {/* New Definition Modal (Empty Form) */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Register semantic definition"
        description="Define a governed metric, dimension, join, or synonym for deterministic compilation."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setModalOpen(false);
                pushToast({
                  variant: 'neutral',
                  title: 'No backend connected',
                  description: 'Connect your semantic registry to save definitions.',
                });
              }}
            >
              Save definition
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Name
            </label>
            <Input placeholder="Metric or dimension identifier" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Formula
            </label>
            <Input placeholder="Canonical SQL expression" className="font-mono text-[13px]" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Synonyms
            </label>
            <Input placeholder="Comma-separated business terms" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
