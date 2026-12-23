'use client';

import React, { useState } from 'react';
import { useProductContext } from '@/context/ProductContext';
import { useAuthContext } from '@/context/AuthContext';
import { ProfileDropdown } from '@/components/profile/ProfileDropdown';
import {
  Cpu,
  ArrowRight,
  Sparkles,
  Workflow,
  UserCheck,
  FileText,
  ShieldCheck,
  Layers,
  Zap,
  CheckCircle2,
} from 'lucide-react';

const NOTEBOOK_STYLE: React.CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(148, 163, 184, 0.28) 31px, rgba(148, 163, 184, 0.28) 32px)',
};

const AGENT_RIBBONS = [
  { label: '01 · Ingestion', bg: 'bg-[#FACC15] text-black', rotate: '-rotate-2' },
  { label: '02 · OCR Vision', bg: 'bg-[#10B981] text-black', rotate: 'rotate-1' },
  { label: '03 · Spec Parser', bg: 'bg-[#EC4899] text-white', rotate: '-rotate-1' },
  { label: '04 · Consensus', bg: 'bg-[#2563EB] text-white', rotate: 'rotate-2' },
  { label: '05 · Unit Norm', bg: 'bg-[#F97316] text-black', rotate: '-rotate-2' },
  { label: '06 · RAG Index', bg: 'bg-[#FACC15] text-black', rotate: 'rotate-1' },
  { label: '07 · Audit Gate', bg: 'bg-[#10B981] text-black', rotate: '-rotate-1' },
  { label: '08 · PDF Twin', bg: 'bg-[#EC4899] text-white', rotate: 'rotate-2' },
];

export const LandingPage: React.FC = () => {
  const { setActiveView } = useProductContext();
  const { signInWithGoogle, openAuthModal, isAuthenticated } = useAuthContext();
  const [activeNav, setActiveNav] = useState<'home' | 'pipeline' | 'capabilities' | 'launch'>('home');

  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
    setActiveView('dashboard');
  };

  const handleOpenWorkspace = () => {
    if (isAuthenticated) {
      setActiveView('dashboard');
    } else {
      openAuthModal('login');
    }
  };

  const scrollTo = (id: string, key: 'home' | 'pipeline' | 'capabilities' | 'launch') => {
    setActiveNav(key);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      style={NOTEBOOK_STYLE}
      className="min-h-screen bg-[#FAF9F6] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 font-sans pb-24 transition-colors overflow-x-hidden"
    >
      {/* 1. Top Header Bar */}
      <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 dark:bg-[#09090b]/95 backdrop-blur-sm border-b-2 border-black dark:border-zinc-700 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Brand badge */}
          <button
            type="button"
            onClick={() => scrollTo('top', 'home')}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="h-9 w-9 bg-[#FACC15] text-black border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000000] motion-safe:transition-transform motion-safe:group-hover:-rotate-6">
              <Cpu className="h-5 w-5 stroke-[2.5]" />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="font-pixel text-sm sm:text-base font-black tracking-wider text-zinc-900 dark:text-zinc-100 uppercase">
                FORGE AI
              </span>
              <span className="font-hand text-[11px] text-zinc-600 dark:text-zinc-400">
                catalog engine v2.5
              </span>
            </div>
          </button>

          {/* Center Nav Pills */}
          <nav className="hidden md:flex items-center gap-1.5 bg-white dark:bg-[#18181b] border-2 border-black dark:border-zinc-700 p-1 shadow-[3px_3px_0px_0px_#000000]">
            {[
              { id: 'top', key: 'home' as const, label: 'Home' },
              { id: 'pipeline', key: 'pipeline' as const, label: 'Pipeline' },
              { id: 'capabilities', key: 'capabilities' as const, label: 'Capabilities' },
              { id: 'launch', key: 'launch' as const, label: 'Launch' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollTo(item.id, item.key)}
                className={`px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider border-2 motion-safe:transition-all ${
                  activeNav === item.key
                    ? 'bg-[#FACC15] text-black border-black shadow-[2px_2px_0px_0px_#000000]'
                    : 'bg-transparent text-zinc-700 dark:text-zinc-300 border-transparent hover:border-black dark:hover:border-zinc-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Auth / CTA / Profile Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="hidden sm:inline-flex items-center gap-1.5 bg-white dark:bg-[#18181b] text-zinc-900 dark:text-zinc-100 border-2 border-black dark:border-zinc-600 px-3 py-1.5 text-[11px] font-mono font-bold shadow-[2px_2px_0px_0px_#000000] hover:bg-[#FEF08A] hover:text-black motion-safe:transition-colors"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Gmail</span>
            </button>

            <button
              type="button"
              onClick={handleOpenWorkspace}
              className="inline-flex items-center gap-1.5 bg-zinc-900 dark:bg-[#FACC15] text-white dark:text-black border-2 border-black px-3.5 py-1.5 text-xs font-mono font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#FACC15] dark:shadow-[3px_3px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] motion-safe:transition-transform"
            >
              <span>{isAuthenticated ? 'LAUNCH APP' : 'SIGN IN'}</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[3]" />
            </button>

            <ProfileDropdown />
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 space-y-24">
        {/* 2. Hero Section */}
        <section className="relative flex flex-col items-center text-center pt-6 pb-8">
          {/* Handwritten annotation above with SVG underline */}
          <div className="mb-6 inline-flex flex-col items-center">
            <span className="font-hand text-xl sm:text-2xl font-bold text-zinc-800 dark:text-zinc-200 -rotate-2">
              autonomous catalog engine
            </span>
            <svg
              className="w-48 sm:w-56 h-3 text-[#F97316] -mt-0.5"
              viewBox="0 0 220 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8.5C52 2.5 148 1.5 217 7.5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Tilted Hero Frame with 4 floating sticky notes */}
          <div className="relative w-full max-w-3xl flex items-center justify-center my-4">
            {/* Sticky Note 1: Mint (top-left) */}
            <div className="hidden md:flex flex-col items-start absolute -top-10 -left-4 lg:-left-12 z-20 -rotate-6 motion-safe:hover:-rotate-2 motion-safe:transition-transform">
              <div className="bg-[#BBF7D0] text-zinc-900 border-2 border-black px-3.5 py-2 shadow-[4px_4px_0px_0px_#000000] font-hand text-sm font-bold leading-tight">
                8 AI Agents
                <span className="block text-[11px] font-mono opacity-80">parallel consensus</span>
              </div>
              <svg
                className="w-12 h-8 text-zinc-900 dark:text-zinc-200 ml-12 -mt-1"
                viewBox="0 0 50 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 4C16 14 26 20 44 26M44 26L35 28M44 26L39 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Sticky Note 2: Butter (top-right) */}
            <div className="hidden md:flex flex-col items-end absolute -top-12 -right-4 lg:-right-12 z-20 rotate-6 motion-safe:hover:rotate-2 motion-safe:transition-transform">
              <div className="bg-[#FEF08A] text-zinc-900 border-2 border-black px-3.5 py-2 shadow-[4px_4px_0px_0px_#000000] font-hand text-sm font-bold leading-tight">
                99.4% Accuracy
                <span className="block text-[11px] font-mono opacity-80">source-cited specs</span>
              </div>
              <svg
                className="w-12 h-8 text-zinc-900 dark:text-zinc-200 mr-12 -mt-1"
                viewBox="0 0 50 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M46 4C34 14 24 20 6 26M6 26L15 28M6 26L11 18"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Sticky Note 3: Sky (bottom-left) */}
            <div className="hidden md:flex flex-col-reverse items-start absolute -bottom-10 -left-2 lg:-left-10 z-20 rotate-3 motion-safe:hover:rotate-0 motion-safe:transition-transform">
              <div className="bg-[#BAE6FD] text-zinc-900 border-2 border-black px-3.5 py-2 shadow-[4px_4px_0px_0px_#000000] font-hand text-sm font-bold leading-tight">
                RAG + PDF
                <span className="block text-[11px] font-mono opacity-80">1-click dossier</span>
              </div>
              <svg
                className="w-12 h-7 text-zinc-900 dark:text-zinc-200 ml-14 -mb-1"
                viewBox="0 0 50 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 24C16 14 26 8 44 4M44 4L35 2M44 4L39 12"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Sticky Note 4: Amber (bottom-right) */}
            <div className="hidden md:flex flex-col-reverse items-end absolute -bottom-10 -right-2 lg:-right-10 z-20 -rotate-3 motion-safe:hover:rotate-0 motion-safe:transition-transform">
              <div className="bg-[#FDE68A] text-zinc-900 border-2 border-black px-3.5 py-2 shadow-[4px_4px_0px_0px_#000000] font-hand text-sm font-bold leading-tight">
                Live Audit
                <span className="block text-[11px] font-mono opacity-80">human review gate</span>
              </div>
              <svg
                className="w-12 h-7 text-zinc-900 dark:text-zinc-200 mr-14 -mb-1"
                viewBox="0 0 50 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M46 24C34 14 24 8 6 4M6 4L15 2M6 4L11 12"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Hand-drawn Coral-Orange SVG Frame */}
            <div className="relative px-8 sm:px-14 py-8 sm:py-10 -rotate-1">
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 600 180"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M12 14 L586 9 L591 168 L8 171 Z"
                  fill="#F97316"
                  fillOpacity="0.12"
                  stroke="#F97316"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <path
                  d="M18 22 L580 18 L584 162 L15 164 Z"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="2.5"
                  strokeDasharray="10 6"
                  className="dark:stroke-zinc-300"
                />
              </svg>
              <h1 className="relative font-pixel text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-zinc-900 dark:text-white leading-none select-none">
                FORGE AI
              </h1>
            </div>
          </div>

          {/* Mobile sticky-note chips */}
          <div className="flex md:hidden flex-wrap justify-center gap-2 mt-6">
            <span className="bg-[#BBF7D0] text-black border-2 border-black px-2.5 py-1 text-xs font-hand font-bold -rotate-2 shadow-[2px_2px_0px_0px_#000000]">
              8 AI Agents
            </span>
            <span className="bg-[#FEF08A] text-black border-2 border-black px-2.5 py-1 text-xs font-hand font-bold rotate-1 shadow-[2px_2px_0px_0px_#000000]">
              99.4% Accuracy
            </span>
            <span className="bg-[#BAE6FD] text-black border-2 border-black px-2.5 py-1 text-xs font-hand font-bold -rotate-1 shadow-[2px_2px_0px_0px_#000000]">
              RAG + PDF
            </span>
            <span className="bg-[#FDE68A] text-black border-2 border-black px-2.5 py-1 text-xs font-hand font-bold rotate-2 shadow-[2px_2px_0px_0px_#000000]">
              Live Audit
            </span>
          </div>

          {/* Subheadline */}
          <p className="mt-10 max-w-2xl text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug">
            Turn raw datasheets into{' '}
            <span className="bg-[#FACC15] text-black px-2 py-0.5 border-2 border-black inline-block -rotate-1">
              commerce-ready twins.
            </span>
          </p>

          {/* Primary black CTA button with royal-blue icon square */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleOpenWorkspace}
              className="group inline-flex items-center gap-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-2 border-black pl-2 pr-5 py-2 text-sm font-mono font-black uppercase tracking-wider shadow-[5px_5px_0px_0px_#2563EB] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_#2563EB] motion-safe:transition-all"
            >
              <span className="h-8 w-8 bg-[#2563EB] text-white border-2 border-black flex items-center justify-center">
                <ArrowRight className="h-4 w-4 stroke-[3] motion-safe:group-hover:translate-x-0.5 motion-safe:transition-transform" />
              </span>
              <span>OPEN WORKSPACE</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('rag-assistant')}
              className="inline-flex items-center gap-2 bg-white dark:bg-[#18181b] text-zinc-900 dark:text-zinc-100 border-2 border-black dark:border-zinc-600 px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_#000000] hover:bg-[#FEF08A] hover:text-black motion-safe:transition-colors"
            >
              <Sparkles className="h-4 w-4 text-[#F97316]" />
              <span>Try RAG Assistant</span>
            </button>
          </div>
        </section>

        {/* 3. "How It Works" Overview Section with Taped Polaroid Cards */}
        <section className="relative py-8">
          <div className="flex justify-center mb-8">
            <div className="inline-block bg-white dark:bg-[#18181b] border-2 border-black dark:border-zinc-600 px-5 py-1.5 shadow-[4px_4px_0px_0px_#000000] -rotate-1">
              <h2 className="font-hand text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                how it works
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Left Polaroid Card */}
            <div className="md:col-span-3 flex justify-center">
              <div className="relative bg-white dark:bg-[#18181b] border-2 border-black dark:border-zinc-600 p-3 pb-5 shadow-[5px_5px_0px_0px_#000000] -rotate-3 max-w-[220px] w-full">
                {/* Masking tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#FEF08A]/90 border border-black/30 -rotate-2" />
                <div className="h-28 bg-[#2563EB]/10 border-2 border-black flex flex-col items-center justify-center p-2">
                  <Workflow className="h-9 w-9 text-[#2563EB] mb-1" />
                  <span className="font-pixel text-2xl font-black text-zinc-900 dark:text-zinc-100">8x</span>
                </div>
                <p className="mt-3 font-hand text-base font-bold text-center text-zinc-900 dark:text-zinc-100">
                  8-Agent Pipeline
                </p>
                <p className="text-[11px] font-mono text-center text-zinc-600 dark:text-zinc-400">
                  OCR · Parse · Consensus
                </p>
              </div>
            </div>

            {/* Center Narrative */}
            <div className="md:col-span-6 text-center space-y-4 px-2">
              <p className="font-hand text-xl sm:text-2xl leading-relaxed text-zinc-800 dark:text-zinc-200">
                Drop messy supplier PDFs, spec sheets, and catalog exports into Forge AI. Our{' '}
                <span className="bg-[#BBF7D0] text-black px-1.5 border border-black/40">
                  8-agent swarm
                </span>{' '}
                extracts every attribute, cross-checks conflicting values, and hands you a clean{' '}
                <span className="bg-[#BAE6FD] text-black px-1.5 border border-black/40">
                  digital product twin
                </span>{' '}
                with verifiable citations — ready for search, ERP, or 1-click PDF export.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-zinc-600 dark:text-zinc-400">
                <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                <span>Zero hallucinations · Evidence-backed every field</span>
              </div>
            </div>

            {/* Right Polaroid Card */}
            <div className="md:col-span-3 flex justify-center">
              <div className="relative bg-white dark:bg-[#18181b] border-2 border-black dark:border-zinc-600 p-3 pb-5 shadow-[5px_5px_0px_0px_#000000] rotate-3 max-w-[220px] w-full">
                {/* Masking tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#BBF7D0]/90 border border-black/30 rotate-2" />
                <div className="h-28 bg-[#059669]/10 border-2 border-black flex flex-col items-center justify-center p-2">
                  <FileText className="h-9 w-9 text-[#059669] mb-1" />
                  <span className="font-pixel text-2xl font-black text-zinc-900 dark:text-zinc-100">PDF</span>
                </div>
                <p className="mt-3 font-hand text-base font-bold text-center text-zinc-900 dark:text-zinc-100">
                  RAG + PDF Export
                </p>
                <p className="text-[11px] font-mono text-center text-zinc-600 dark:text-zinc-400">
                  Ask · Cite · Download
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Stacked Folder-Tab Feature Cards */}
        <section id="pipeline" className="space-y-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-2">
            <div>
              <span className="font-hand text-lg text-[#F97316] font-bold">click a folder to open</span>
              <h2 className="font-pixel text-3xl sm:text-4xl font-black uppercase text-zinc-900 dark:text-zinc-100">
                Core Modules
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-zinc-600 dark:text-zinc-400 border-2 border-black dark:border-zinc-600 bg-white dark:bg-[#18181b] px-3 py-1 shadow-[2px_2px_0px_0px_#000000]">
              3 LIVE WORKSPACES
            </span>
          </div>

          <div className="space-y-8">
            {/* Folder 01 — Royal Blue */}
            <button
              type="button"
              onClick={() => setActiveView('pipeline')}
              className="group w-full text-left block focus:outline-none"
            >
              <div className="inline-flex items-center gap-2 bg-[#2563EB] text-white border-2 border-b-0 border-black px-5 py-1.5 font-mono text-xs font-black uppercase tracking-wider rounded-t-md">
                <Layers className="h-3.5 w-3.5" />
                <span>AGENT 01</span>
              </div>
              <div className="bg-[#2563EB] text-white border-2 border-black p-6 sm:p-8 shadow-[6px_6px_0px_0px_#000000] motion-safe:group-hover:translate-x-[-2px] motion-safe:group-hover:translate-y-[-2px] motion-safe:group-hover:shadow-[9px_9px_0px_0px_#000000] motion-safe:transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-pixel text-2xl sm:text-3xl font-black tracking-tight">
                    Extraction & Consensus
                  </h3>
                  <p className="text-sm sm:text-base text-blue-100 max-w-xl font-medium">
                    Multi-agent ingestion pipeline that parses tables, normalizes units, and resolves conflicting supplier specs automatically.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-4 py-2 font-mono text-xs font-black uppercase shadow-[3px_3px_0px_0px_#000000] shrink-0">
                  <span>Open Pipeline</span>
                  <ArrowRight className="h-4 w-4 stroke-[3]" />
                </div>
              </div>
            </button>

            {/* Folder 02 — Jet Black */}
            <button
              type="button"
              onClick={() => setActiveView('rag-assistant')}
              className="group w-full text-left block focus:outline-none"
            >
              <div className="inline-flex items-center gap-2 bg-[#09090B] text-[#FACC15] border-2 border-b-0 border-black dark:border-zinc-500 px-5 py-1.5 font-mono text-xs font-black uppercase tracking-wider rounded-t-md">
                <Sparkles className="h-3.5 w-3.5" />
                <span>AGENT 02</span>
              </div>
              <div className="bg-[#09090B] text-white border-2 border-black dark:border-zinc-500 p-6 sm:p-8 shadow-[6px_6px_0px_0px_#FACC15] motion-safe:group-hover:translate-x-[-2px] motion-safe:group-hover:translate-y-[-2px] motion-safe:group-hover:shadow-[9px_9px_0px_0px_#FACC15] motion-safe:transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-pixel text-2xl sm:text-3xl font-black tracking-tight">
                    RAG Knowledge & PDF Twin
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 max-w-xl font-medium">
                    Query your entire technical document library in plain English and export clean, citation-backed PDF dossiers in one click.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 bg-[#FACC15] text-black border-2 border-black px-4 py-2 font-mono text-xs font-black uppercase shadow-[3px_3px_0px_0px_#2563EB] shrink-0">
                  <span>Open RAG Assistant</span>
                  <ArrowRight className="h-4 w-4 stroke-[3]" />
                </div>
              </div>
            </button>

            {/* Folder 03 — Emerald */}
            <button
              type="button"
              onClick={() => setActiveView('review-queue')}
              className="group w-full text-left block focus:outline-none"
            >
              <div className="inline-flex items-center gap-2 bg-[#059669] text-white border-2 border-b-0 border-black px-5 py-1.5 font-mono text-xs font-black uppercase tracking-wider rounded-t-md">
                <UserCheck className="h-3.5 w-3.5" />
                <span>AGENT 03</span>
              </div>
              <div className="bg-[#059669] text-white border-2 border-black p-6 sm:p-8 shadow-[6px_6px_0px_0px_#000000] motion-safe:group-hover:translate-x-[-2px] motion-safe:group-hover:translate-y-[-2px] motion-safe:group-hover:shadow-[9px_9px_0px_0px_#000000] motion-safe:transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-pixel text-2xl sm:text-3xl font-black tracking-tight">
                    Human Review & Audit
                  </h3>
                  <p className="text-sm sm:text-base text-emerald-100 max-w-xl font-medium">
                    Inspect flagged conflicts side-by-side with original datasheet quotes, approve changes, and maintain a full audit trail.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-4 py-2 font-mono text-xs font-black uppercase shadow-[3px_3px_0px_0px_#000000] shrink-0">
                  <span>Open Review Queue</span>
                  <ArrowRight className="h-4 w-4 stroke-[3]" />
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* 5. Ribbon Pills Row — 8 AI Agents / Capabilities */}
        <section id="capabilities" className="space-y-6 text-center">
          <div className="inline-flex items-center gap-2 font-hand text-xl font-bold text-zinc-800 dark:text-zinc-200">
            <Zap className="h-5 w-5 text-[#F97316]" />
            <span>8 specialized agents under the hood</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
            {AGENT_RIBBONS.map((pill) => (
              <span
                key={pill.label}
                className={`${pill.bg} ${pill.rotate} border-2 border-black px-4 py-2 font-mono text-xs sm:text-sm font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] motion-safe:hover:rotate-0 motion-safe:transition-transform select-none`}
              >
                {pill.label}
              </span>
            ))}
          </div>
        </section>

        {/* 6. Final Bold Yellow CTA Box with Pinned Lilac Sticky Note */}
        <section id="launch" className="relative pt-6">
          {/* Floating lilac sticky note pinned with masking tape */}
          <div className="hidden sm:block absolute -top-4 right-8 lg:right-16 z-20 rotate-6">
            <div className="relative bg-[#E9D5FF] text-zinc-900 border-2 border-black px-4 py-2.5 shadow-[4px_4px_0px_0px_#000000] font-hand text-sm font-bold leading-snug max-w-[180px]">
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#FEF08A]/90 border border-black/30 -rotate-3" />
              <div className="flex items-center gap-1 mb-0.5">
                <ShieldCheck className="h-3.5 w-3.5 text-purple-800" />
                <span className="font-mono text-[10px] uppercase">Verified</span>
              </div>
              no spreadsheets required!
            </div>
          </div>

          <div className="bg-[#FACC15] text-black border-2 border-black p-8 sm:p-14 shadow-[8px_8px_0px_0px_#000000] text-center space-y-6">
            <span className="inline-block font-hand text-xl font-bold text-black/80 -rotate-1">
              your catalog, automated
            </span>
            <h2 className="font-pixel text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none">
              READY TO SHIP?
            </h2>
            <p className="max-w-xl mx-auto text-sm sm:text-base font-bold text-black/80">
              Launch the Forge AI workspace to upload your first datasheet, run the 8-agent pipeline, and export a verifiable PDF twin.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleOpenWorkspace}
                className="inline-flex items-center gap-2.5 bg-zinc-900 text-white border-2 border-black px-7 py-3.5 text-sm font-mono font-black uppercase tracking-wider shadow-[5px_5px_0px_0px_#000000] hover:bg-[#2563EB] hover:translate-x-[-2px] hover:translate-y-[-2px] motion-safe:transition-all"
              >
                <span>LAUNCH WORKSPACE</span>
                <ArrowRight className="h-4 w-4 stroke-[3]" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 mt-20 pt-6 border-t-2 border-black dark:border-zinc-700 flex flex-col sm:flex-row items-center justify-between text-xs font-mono font-bold text-zinc-700 dark:text-zinc-400 gap-4">
        <div>© 2026 FORGE AI · AUTONOMOUS INDUSTRIAL PRODUCT INTELLIGENCE</div>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setActiveView('pipeline')}
            className="hover:text-[#F97316] transition-colors"
          >
            Pipeline
          </button>
          <button
            type="button"
            onClick={() => setActiveView('rag-assistant')}
            className="hover:text-[#F97316] transition-colors"
          >
            RAG Assistant
          </button>
          <button
            type="button"
            onClick={() => setActiveView('review-queue')}
            className="hover:text-[#F97316] transition-colors"
          >
            Audit Queue
          </button>
        </div>
      </footer>
    </div>
  );
};
