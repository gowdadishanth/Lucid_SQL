import React, { useState } from 'react';
import { Bell, Database, Layers, Plus, Sparkles } from 'lucide-react';
import {
  Badge,
  Button,
  Chip,
  CodeBlock,
  EmptyStateBlock,
  Input,
  KpiCard,
  Modal,
  RevealSection,
  SearchInput,
  Tabs,
  useToast,
} from '../components/ui/Primitives';
import { SidebarNavItem } from '../components/Sidebar';
import ClarificationCard from '../components/ask/ClarificationCard';
import AnswerCard from '../components/ask/AnswerCard';

export default function ComponentsPage() {
  const [sampleTab, setSampleTab] = useState('tab-1');
  const [modalOpen, setModalOpen] = useState(false);
  const { pushToast } = useToast();

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      <header className="space-y-1.5">
        <h1
          className="text-[32px] font-semibold tracking-[-0.025em] leading-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Component Library
        </h1>
        <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
          Reusable Lucid SQL interface primitives with consistent radii, spacing, and semantic status tokens.
        </p>
      </header>

      {/* Row 1: Buttons & Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevealSection index={0}>
          <section className="lucid-card p-6 space-y-5 h-full">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                Buttons
              </h2>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Button
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Gradient</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="icon" aria-label="Add item">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </section>
        </RevealSection>

        <RevealSection index={1}>
          <section className="lucid-card p-6 space-y-5 h-full">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                Status Badges & Chips
              </h2>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Badge / Chip
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="validated">Validated</Badge>
              <Badge variant="ambiguous">Ambiguous</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="neutral">Neutral</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Chip variant="outlined" icon={<Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-cyan)' }} />}>
                Suggested question
              </Chip>
              <Chip variant="outlined" active>
                Active Chip
              </Chip>
              <Chip variant="tag">Synonym Tag</Chip>
            </div>
          </section>
        </RevealSection>
      </div>

      {/* Row 2: Inputs, Tabs, Sidebar Nav Item */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevealSection index={2}>
          <section className="lucid-card p-6 space-y-5 h-full">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                Inputs & Tabs
              </h2>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Input / Tabs
              </span>
            </div>
            <div className="space-y-3">
              <Input placeholder="Standard text input (12px radius)" />
              <SearchInput placeholder="Search input with cyan focus glow..." />
            </div>
            <Tabs
              items={[
                { id: 'tab-1', label: 'Metric' },
                { id: 'tab-2', label: 'Dimension' },
                { id: 'tab-3', label: 'Result' },
              ]}
              value={sampleTab}
              onChange={setSampleTab}
            />
          </section>
        </RevealSection>

        <RevealSection index={3}>
          <section className="lucid-card p-6 space-y-5 h-full">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                Navigation, Toast & Modal
              </h2>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                SidebarNavItem / Toast / Modal
              </span>
            </div>
            <div className="space-y-1.5 max-w-xs">
              <SidebarNavItem
                icon={<Layers className="w-4 h-4" />}
                label="Active Navigation Item"
                active
              />
              <SidebarNavItem
                icon={<Database className="w-4 h-4" />}
                label="Default Navigation Item"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Bell className="w-3.5 h-3.5" />}
                onClick={() =>
                  pushToast({
                    variant: 'validated',
                    title: 'SQL Validated',
                    description: 'Query passed deterministic schema and join checks.',
                  })
                }
              >
                Validated Toast
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  pushToast({
                    variant: 'ambiguous',
                    title: 'Clarification Required',
                    description: 'Multiple governed definitions match this term.',
                  })
                }
              >
                Ambiguous Toast
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  pushToast({
                    variant: 'error',
                    title: 'Validation Failed',
                    description: 'Invalid column reference detected before execution.',
                  })
                }
              >
                Error Toast
              </Button>
              <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
                Open Modal
              </Button>
            </div>
          </section>
        </RevealSection>
      </div>

      {/* Row 3: KPI Card, Empty State Block, Code Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <KpiCard
          label="Metric"
          value="—"
          caption="Empty KPI card component"
          icon={<Layers className="w-4 h-4" />}
        />
        <EmptyStateBlock
          icon={<Database className="w-5 h-5" />}
          title="Your results will appear here"
          description="Reusable dashed empty-state container."
        />
        <CodeBlock
          label="CodeBlock"
          badgeVariant="validated"
          badgeText="Validated"
          helperComment="-- Monospace SQL frame"
          lines={3}
        />
      </div>

      {/* Row 4: Clarification Card & Answer Card */}
      <div className="space-y-6">
        <ClarificationCard />
        <AnswerCard open initialTab="sql" />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Reusable Modal"
        description="Accessible dialog surface with Escape key and backdrop dismissal."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              Confirm
            </Button>
          </>
        }
      >
        <EmptyStateBlock
          title="Modal content area"
          description="Structured empty form or inspection layout."
        />
      </Modal>
    </div>
  );
}
