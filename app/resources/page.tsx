"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Calculator,
  Calendar,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  FileText,
  Presentation,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  AI_PM_GUIDE,
  CONSULTING_DRIVE_RESOURCES,
  DRIVE_LIBRARY_FOLDERS,
  DRIVE_MAIN_FOLDER,
  FINANCE_MODULES,
  PM_DRIVE_RESOURCES,
  GUESSTIMATE_BENCHMARKS,
  GUESSTIMATE_EXAMPLES,
  INDUSTRY_PRIMERS,
  PPT_SLIDE_TEMPLATES,
  PRD_SECTIONS,
  RESUME_CHECKLIST,
} from "@/lib/resources-data";
import { usePortal } from "@/lib/portal-context";

export default function ResourcesHubPage() {
  const { askAiWithPrompt } = usePortal();

  return (
    <div className="pb-14">
      {/* Hero Banner */}
      <section className="bg-resources-hero border-b border-plum-700/60 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
                <Sparkles className="h-3.5 w-3.5" /> Complete Prep Library
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Resources Hub
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-mist-200 sm:text-base">
                Self-contained prep guides: 6-slide PPT
                blueprints, Guesstimate benchmarks &amp; worked cases, 8-sector
                Industry Primers, 3-Statement Finance Handbook, PRD &amp; AI PM
                playbooks, and Resume checklists.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  askAiWithPrompt(
                    "Quiz me on a Guesstimate or Finance concept from the Resources Hub."
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:border-gold-400"
              >
                <Bot className="h-4 w-4 text-gold-400" />
                Practice with AI
              </button>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-plum-950 shadow-lg transition hover:bg-gold-400"
              >
                <Calendar className="h-4 w-4" />
                Events Section
              </Link>
            </div>
          </div>

          {/* Section Jump Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { href: "#drive-vault", label: "Drive Vault" },
              { href: "#ppt-samples", label: "PPT Blueprint" },
              { href: "#guesstimates", label: "Guesstimates" },
              { href: "#industry-primers", label: "Industry Primers" },
              { href: "#finance", label: "Finance Handbook" },
              { href: "#prd-aipm", label: "PRD & AI PM" },
              { href: "#resume", label: "Resume Guide" },
            ].map((pill) => (
              <a
                key={pill.href}
                href={pill.href}
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-gold-400 hover:bg-gold-500 hover:text-plum-950"
              >
                {pill.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Quick Access Cards */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              letter: "P",
              color: "bg-plum-700 text-gold-300",
              title: "PPT Formats & Slide Blueprints",
              desc: "6-slide consulting & product case deck structure with action-title guidance.",
              cta: "View blueprint",
              href: "#ppt-samples",
            },
            {
              letter: "G",
              color: "bg-emerald-600 text-white",
              title: "Guesstimates & Market Sizing",
              desc: "India demographic cheat sheet + 3 step-by-step worked estimation cases.",
              cta: "Master sizing",
              href: "#guesstimates",
            },
            {
              letter: "I",
              color: "bg-amber-600 text-white",
              title: "8-Sector Industry Primers",
              desc: "EV, Fintech, Oil & Gas, and Infrastructure value chains, shares & drivers.",
              cta: "Read primers",
              href: "#industry-primers",
            },
            {
              letter: "F",
              color: "bg-sky-700 text-white",
              title: "3-Statement Finance Handbook",
              desc: "P&L, Balance Sheet, Cash Flow, EBITDA, LTV/CAC & breakeven formulas.",
              cta: "Study finance",
              href: "#finance",
            },
            {
              letter: "A",
              color: "bg-plum-900 text-gold-400",
              title: "PRD Template & AI PM Guide",
              desc: "6-block PRD anatomy, non-goals, RAG vs fine-tuning, evals & token unit cost.",
              cta: "Open playbook",
              href: "#prd-aipm",
            },
            {
              letter: "R",
              color: "bg-rose-700 text-white",
              title: "Resume Samples & Checklist",
              desc: "Action-verb bullet formula, left-half scan rule, power verbs & Do's/Don'ts.",
              cta: "Check resume",
              href: "#resume",
            },
          ].map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group rounded-2xl border border-mist-300 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-gold-500 hover:shadow-card-hover dark:border-plum-800 dark:bg-[#1b0b1a]"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl font-display text-base font-bold ${item.color}`}
              >
                {item.letter}
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-plum-900 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-mist-300">
                {item.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-plum-800 group-hover:text-gold-600 dark:text-gold-400">
                {item.cta} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </section>


        {/* 0. Google Drive Prep Vault */}
        <section id="drive-vault" className="scroll-mt-20 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5 text-plum-800 dark:text-gold-400" />
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                Google Drive Prep Vault
              </h2>
            </div>
            <a
              href={DRIVE_MAIN_FOLDER.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-plum-800 px-4 py-2 text-xs font-bold text-gold-300 shadow-sm transition hover:bg-plum-700"
            >
              Open Full Drive Folder <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DRIVE_LIBRARY_FOLDERS.map((folder) => (
              <a
                key={folder.title}
                href={folder.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-mist-300 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <div>
                  <span className="inline-block rounded-full bg-gold-500/20 px-2.5 py-0.5 text-[10px] font-bold text-plum-900 dark:text-gold-300">
                    {folder.count}
                  </span>
                  <h3 className="mt-2.5 font-display text-sm font-bold text-plum-900 dark:text-white">
                    {folder.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-mist-300">
                    {folder.description}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-plum-800 dark:text-gold-400">
                  Open Folder <ExternalLink className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-mist-300 bg-white p-5 shadow-sm dark:border-plum-800 dark:bg-[#1b0b1a]">
              <h3 className="font-display text-base font-bold text-plum-900 dark:text-white">
                PM Books, Casebooks &amp; AI Guides
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {PM_DRIVE_RESOURCES.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-mist-200 bg-mist-50/70 px-3 py-2 text-xs font-semibold text-plum-900 transition hover:border-gold-500 dark:border-plum-800 dark:bg-plum-900/30 dark:text-mist-100"
                    >
                      <span className="truncate">{item.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-gold-600 dark:text-gold-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-mist-300 bg-white p-5 shadow-sm dark:border-plum-800 dark:bg-[#1b0b1a]">
              <h3 className="font-display text-base font-bold text-plum-900 dark:text-white">
                Consulting Casebooks &amp; Classics
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {CONSULTING_DRIVE_RESOURCES.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-mist-200 bg-mist-50/70 px-3 py-2 text-xs font-semibold text-plum-900 transition hover:border-gold-500 dark:border-plum-800 dark:bg-plum-900/30 dark:text-mist-100"
                    >
                      <span className="truncate">{item.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-gold-600 dark:text-gold-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 1. PPT Formats & Slide Blueprints */}
        <section id="ppt-samples" className="scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Presentation className="h-5 w-5 text-plum-800 dark:text-gold-400" />
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                PPT Formats &amp; Case Deck Blueprint
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-mist-300">
              Standard 6-slide Pyramid Principle competition deck structure
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PPT_SLIDE_TEMPLATES.map((item) => (
              <div
                key={item.slide}
                className="flex flex-col justify-between rounded-2xl border border-mist-300 bg-white p-5 shadow-sm dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <div>
                  <span className="rounded-full bg-plum-800/10 px-2.5 py-0.5 text-[11px] font-bold text-plum-800 dark:bg-gold-500/20 dark:text-gold-300">
                    Slide Format
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-plum-900 dark:text-white">
                    {item.slide}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-mist-300">
                    {item.purpose}
                  </p>
                </div>
                <p className="mt-3 rounded-xl bg-mist-50 p-2.5 text-[11px] text-plum-900 dark:bg-plum-900/40 dark:text-gold-200">
                  <strong>Pro Tip:</strong> {item.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Guesstimates & Market Sizing Compendium */}
        <section id="guesstimates" className="scroll-mt-20 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-emerald-600 dark:text-gold-400" />
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                Guesstimates &amp; Market Sizing Compendium
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-mist-300">
              India Demographic Cheat Sheet + Worked Solutions
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GUESSTIMATE_BENCHMARKS.map((b) => (
              <div
                key={b.label}
                className="rounded-2xl border border-mist-300 bg-white p-4 shadow-sm dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-mist-400">
                  {b.label}
                </p>
                <p className="mt-1 font-display text-base font-bold text-plum-900 dark:text-gold-300">
                  {b.value}
                </p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-mist-300">
                  {b.note}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {GUESSTIMATE_EXAMPLES.map((ex) => (
              <div
                key={ex.title}
                className="rounded-2xl border border-mist-300 bg-white p-5 shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <span className="rounded-full bg-emerald-600/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
                  {ex.approach}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-plum-900 dark:text-white">
                  {ex.title}
                </h3>
                <ol className="mt-3 space-y-2 border-t border-mist-200 pt-3 text-xs text-slate-700 dark:border-plum-800 dark:text-mist-200">
                  {ex.steps.map((step, idx) => (
                    <li key={step} className="leading-relaxed">
                      <strong className="text-plum-800 dark:text-gold-400">
                        {idx + 1}.
                      </strong>{" "}
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Industry Primers */}
        <section id="industry-primers" className="scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-amber-600 dark:text-gold-400" />
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                8-Sector Industry Primers
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-mist-300">
              Value chains, market shares &amp; growth drivers for case interviews
            </span>
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {INDUSTRY_PRIMERS.map((ind) => (
              <div
                key={ind.sector}
                className="rounded-2xl border border-mist-300 bg-white p-5 shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-plum-900 dark:text-white">
                    {ind.sector}
                  </h3>
                  <span className="rounded-full bg-gold-500/20 px-2.5 py-0.5 text-[10px] font-bold text-plum-900 dark:text-gold-300">
                    Primer
                  </span>
                </div>
                <div className="mt-3 space-y-2.5 text-xs text-slate-700 dark:text-mist-200">
                  <p>
                    <strong className="text-plum-800 dark:text-gold-400">
                      Scale:
                    </strong>{" "}
                    {ind.marketSize}
                  </p>
                  <p>
                    <strong className="text-plum-800 dark:text-gold-400">
                      Value Chain:
                    </strong>{" "}
                    {ind.valueChain}
                  </p>
                  <p>
                    <strong className="text-plum-800 dark:text-gold-400">
                      Key Players:
                    </strong>{" "}
                    {ind.keyPlayers}
                  </p>
                  <p className="rounded-xl bg-mist-50 p-2.5 dark:bg-plum-900/40">
                    <strong className="text-plum-900 dark:text-gold-300">
                      Drivers &amp; Risks:
                    </strong>{" "}
                    {ind.driversAndRisks}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Finance Content */}
        <section id="finance" className="scroll-mt-20">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-gold-500" />
            <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
              3-Statement Finance Handbook &amp; Formulas
            </h2>
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {FINANCE_MODULES.map((fm) => (
              <div
                key={fm.title}
                className="rounded-2xl border border-mist-300 bg-white p-5 shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <span className="rounded-full bg-gold-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-plum-900 dark:text-gold-300">
                  {fm.badge}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-plum-900 dark:text-white">
                  {fm.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-mist-300">
                  {fm.summary}
                </p>
                <div className="mt-3 space-y-1.5 border-t border-mist-200 pt-3 dark:border-plum-800">
                  {fm.formulas.map((f) => (
                    <p
                      key={f}
                      className="rounded-lg bg-mist-50 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-plum-900 dark:bg-plum-900/50 dark:text-gold-300"
                    >
                      {f}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. PRD Template & AI Product Management Playbook */}
        <section id="prd-aipm" className="grid scroll-mt-20 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-mist-300 bg-white p-6 shadow-card lg:col-span-7 dark:border-plum-800 dark:bg-[#1b0b1a]">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-plum-800 dark:text-gold-400" />
              <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                PRD Anatomy (6-Block Playbook)
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-mist-300">
              How top PMs scope features clearly for engineering &amp; design.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PRD_SECTIONS.map((sec) => (
                <div
                  key={sec.step}
                  className="rounded-xl border border-mist-200 bg-mist-50/70 p-3.5 dark:border-plum-800 dark:bg-plum-900/40"
                >
                  <p className="font-display text-xs font-bold text-plum-900 dark:text-gold-300">
                    {sec.step}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-mist-200">
                    {sec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-mist-300 bg-white p-6 shadow-card lg:col-span-5 dark:border-plum-800 dark:bg-[#1b0b1a]">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-gold-500" />
              <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                AI Product Management Guide
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-mist-300">
              Building valuable, usable, feasible &amp; viable AI products.
            </p>
            <div className="mt-4 space-y-4">
              {AI_PM_GUIDE.map((block) => (
                <div
                  key={block.pillar}
                  className="rounded-xl border border-mist-200 bg-mist-50/70 p-3.5 dark:border-plum-800 dark:bg-plum-900/40"
                >
                  <p className="font-display text-xs font-bold text-plum-900 dark:text-gold-300">
                    {block.pillar}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {block.points.map((pt) => (
                      <li
                        key={pt}
                        className="text-xs leading-relaxed text-slate-700 dark:text-mist-200"
                      >
                        • {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Resume Samples & Checklist */}
        <section
          id="resume"
          className="scroll-mt-20 rounded-2xl border border-mist-300 bg-white p-6 shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
              Resume Samples — PM &amp; Consulting Do&apos;s, Don&apos;ts &amp; Power Verbs
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-mist-300">
              Craft an ATS-friendly 1-page resume calibrated for APM and
              consulting shortlists.
            </p>
          </div>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 p-4 dark:bg-emerald-950/20">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Do&apos;s
              </p>
              <ul className="mt-3 space-y-2">
                {RESUME_CHECKLIST.dos.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-mist-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-rose-500/30 bg-rose-50/40 p-4 dark:bg-rose-950/20">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                Don&apos;ts
              </p>
              <ul className="mt-3 space-y-2">
                {RESUME_CHECKLIST.donts.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-mist-200"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-mist-200 bg-mist-50 p-4 dark:border-plum-800 dark:bg-plum-900/40">
            <p className="text-xs font-bold uppercase tracking-wider text-plum-800 dark:text-gold-400">
              High-Impact Resume Action Verbs
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {RESUME_CHECKLIST.powerVerbs.map((verb) => (
                <span
                  key={verb}
                  className="rounded-full border border-mist-300 bg-white px-3 py-1 text-xs font-semibold text-plum-900 dark:border-plum-700 dark:bg-plum-950 dark:text-gold-300"
                >
                  {verb}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
