'use client';

import React from 'react';
import { useProductContext } from '@/context/ProductContext';
import { DashboardMetricsService } from '@/lib/dashboard/metrics-service';
import { PageHeader } from '@/components/ui/PageHeader';
import { MetricTile } from '@/components/ui/MetricTile';
import { Card } from '@/components/ui/Card';
import { 
  BarChart3, 
  Box, 
  CheckCircle2, 
  AlertTriangle, 
  UserCheck, 
  UploadCloud, 
  Layers, 
  Bot, 
  Network, 
  Workflow, 
  ArrowRight,
  Sparkles,
  FileCode,
  Download
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { products, auditLogs, setActiveView } = useProductContext();
  const metrics = DashboardMetricsService.computeMetrics(products, auditLogs || []);

  return (
    <div className="space-y-6 font-sans">
      {/* Page Header */}
      <PageHeader
        category="EXECUTIVE INTELLIGENCE DASHBOARD"
        title="Catalog Extraction & Quality Overview"
        subtitle="Real-time multi-agent processing metrics, e-commerce readiness scores, human review queues, and catalog health statistics."
        icon={BarChart3}
        actions={
          <button
            onClick={() => setActiveView('rag-assistant')}
            className="neo-brutal-btn-primary px-4 py-2 text-xs flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4 text-black fill-black" />
            <span>Launch RAG Assistant</span>
          </button>
        }
      />

      {/* Top 4 Primary KPI Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricTile
          label="Total Catalog Products"
          value={metrics.totalProducts}
          subValue="Active Records"
          icon={Box}
          accentColor="amber"
          onClick={() => setActiveView('catalog')}
          actionText="View Catalog Grid"
        />

        <MetricTile
          label="Commerce Ready"
          value={metrics.commerceReadyCount}
          subValue={`${metrics.healthDistribution.readyPercentage}%`}
          icon={CheckCircle2}
          accentColor="emerald"
          onClick={() => setActiveView('catalog')}
          actionText="Approved Catalog Feed"
        />

        <MetricTile
          label="Review Required"
          value={metrics.reviewRequiredCount}
          subValue={`${metrics.healthDistribution.reviewPercentage}%`}
          icon={UserCheck}
          accentColor="amber"
          onClick={() => setActiveView('review-queue')}
          actionText="Open Review Queue"
        />

        <MetricTile
          label="Multi-Source Conflicts"
          value={metrics.conflictCount}
          subValue={`${metrics.healthDistribution.conflictPercentage}%`}
          icon={AlertTriangle}
          accentColor="crimson"
          onClick={() => setActiveView('review-queue')}
          actionText="Resolve Conflicts"
        />
      </div>

      {/* Secondary KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="space-y-1 p-4">
          <span className="text-[10px] font-pixel text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Avg Field Confidence</span>
          <div className="text-xl font-bold font-mono text-[#92400E] dark:text-amber-400">{metrics.avgConfidence}%</div>
        </Card>

        <Card className="space-y-1 p-4">
          <span className="text-[10px] font-pixel text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Avg Catalog Completeness</span>
          <div className="text-xl font-bold font-mono text-[#065F46] dark:text-emerald-400">{metrics.avgCompleteness}%</div>
        </Card>

        <Card className="space-y-1 p-4">
          <span className="text-[10px] font-pixel text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Avg Processing Latency</span>
          <div className="text-xl font-bold font-mono text-[#92400E] dark:text-amber-400">1.44s</div>
        </Card>

        <Card className="space-y-1 p-4">
          <span className="text-[10px] font-pixel text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">Ingested Documents</span>
          <div className="text-xl font-bold font-mono text-[#065F46] dark:text-emerald-400">{metrics.totalDocumentsProcessed} Files</div>
        </Card>
      </div>

      {/* Operational Modules Navigation Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card 
          hoverable 
          onClick={() => setActiveView('rag-assistant')}
          className="p-6 space-y-3 bg-[#FEF9C3] dark:bg-[#1c1508] border-2 border-black dark:border-amber-500"
        >
          <div className="flex items-center justify-between border-b-2 border-dashed border-black/20 dark:border-amber-500/40 pb-2">
            <span className="text-[10px] font-pixel uppercase text-black bg-[#FDE047] border-2 border-black shadow-[2px_2px_0px_0px_#000000] px-2 py-0.5">
              FEATURED RAG MODULE
            </span>
            <Sparkles className="h-5 w-5 text-[#92400E] dark:text-amber-400 fill-amber-400" />
          </div>
          <h3 className="font-pixel text-sm text-zinc-950 dark:text-zinc-100 uppercase">
            RAG AI Assistant & PDF Export
          </h3>
          <p className="text-base text-zinc-800 dark:text-zinc-300 font-hand font-semibold leading-snug">
            Natural language technical spec queries across company raw files with 1-click PDF dossier downloads.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-pixel uppercase text-[#92400E] dark:text-amber-400 pt-2">
            <span>Launch RAG Assistant</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Card>

        <Card 
          hoverable 
          onClick={() => setActiveView('upload')}
          className="p-6 space-y-3"
        >
          <div className="flex items-center justify-between border-b-2 border-dashed border-black/20 dark:border-zinc-700 pb-2">
            <span className="text-[10px] font-pixel uppercase text-[#14532D] dark:text-emerald-300 bg-[#DCFCE7] dark:bg-emerald-950 px-2 py-0.5 border-2 border-black dark:border-emerald-500 shadow-[2px_2px_0px_0px_#000000]">
              DOCUMENT INGESTION
            </span>
            <UploadCloud className="h-5 w-5 text-[#065F46] dark:text-emerald-400" />
          </div>
          <h3 className="font-pixel text-sm text-zinc-950 dark:text-zinc-100 uppercase">
            Datasheet & PDF Ingestion Center
          </h3>
          <p className="text-base text-zinc-700 dark:text-zinc-300 font-hand font-semibold leading-snug">
            Drop manufacturer PDFs, spreadsheets, or catalog feeds into the 8-agent extraction pipeline.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-pixel uppercase text-[#065F46] dark:text-emerald-400 pt-2">
            <span>Open Ingestion Center</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Card>

        <Card 
          hoverable 
          onClick={() => setActiveView('review-queue')}
          className="p-6 space-y-3"
        >
          <div className="flex items-center justify-between border-b-2 border-dashed border-black/20 dark:border-zinc-700 pb-2">
            <span className="text-[10px] font-pixel uppercase text-[#881337] dark:text-rose-300 bg-[#FECDD3] dark:bg-rose-950 px-2 py-0.5 border-2 border-black dark:border-rose-500 shadow-[2px_2px_0px_0px_#000000]">
              HUMAN IN THE LOOP
            </span>
            <UserCheck className="h-5 w-5 text-[#9F1239] dark:text-rose-400" />
          </div>
          <h3 className="font-pixel text-sm text-zinc-950 dark:text-zinc-100 uppercase">
            Human Verification Queue
          </h3>
          <p className="text-base text-zinc-700 dark:text-zinc-300 font-hand font-semibold leading-snug">
            Review low-confidence specs and multi-source supplier conflicts with side-by-side evidence quotes.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-pixel uppercase text-[#9F1239] dark:text-rose-400 pt-2">
            <span>Review Pending Records</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Card>
      </div>
    </div>
  );
};
