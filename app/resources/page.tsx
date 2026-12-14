"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  Presentation,
  Sparkles,
  XCircle,
} from "lucide-react";
import { FINANCE_MODULES, RESUME_CHECKLIST } from "@/lib/home-trending-data";

const PPT_SLIDE_TEMPLATES = [
  {
    slide: "01. Executive Summary",
    purpose: "Lead with the recommendation ('So-What'), quantified impact, and 3 supporting pillars.",
  },
  {
    slide: "02. Situation & Problem Framing",
    purpose: "Establish baseline KPIs, market context, and core bottleneck using MECE decomposition.",
  },
  {
    slide: "03. User / Market Segmentation",
    purpose: "TAM/SAM/SOM funnel or persona table showing pain points and willingness to pay.",
  },
  {
    slide: "04. Solution & Feature Architecture",
    purpose: "Prioritized roadmap (RICE / 2×2 matrix), user flows, and MVP vs Phase-2 rollout.",
  },
  {
    slide: "05. Unit Economics & Financial Impact",
    purpose: "Contribution margin, breakeven sensitivity, CAC/LTV, and 12-month revenue projection.",
  },
  {
    slide: "06. Risks, Guardrails & Next Steps",
    purpose: "Key execution risks, guardrail metrics, and owner-wise 90-day implementation plan.",
  },
];

export default function ResourcesHubPage() {
  return (
    <div className="pb-14">
      {/* Hero Banner */}
      <section className="bg-resources-hero border-b border-plum-700/60 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
                <Sparkles className="h-3.5 w-3.5" /> Prep Toolkit
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Resources Hub
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-mist-200 sm:text-base">
                Everything extra you need to get interview-ready: PPT slide
                structures, finance formulas, and PM &amp; Consulting resume
                checklists.
              </p>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-plum-950 shadow-lg transition hover:bg-gold-400"
            >
              <Calendar className="h-4 w-4" />
              View Events Section
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Feature Overview Cards */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              letter: "P",
              color: "bg-plum-700 text-gold-300",
              title: "PPT Formats & Slide Blueprints",
              desc: "6-slide consulting & product case deck structure with action-title guidance.",
              cta: "Explore blueprint",
              href: "#ppt-samples",
            },
            {
              letter: "F",
              color: "bg-sky-700 text-white",
              title: "Finance Content",
              desc: "Financial statements, unit economics, valuation multiples & core case formulas.",
              cta: "Start learning",
              href: "#finance",
            },
            {
              letter: "R",
              color: "bg-rose-700 text-white",
              title: "Resume Samples & Checklist",
              desc: "PM and consulting resume XYZ bullet formula, do's & don'ts.",
              cta: "View checklist",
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

        {/* PPT Formats & Slide Blueprints */}
        <section id="ppt-samples" className="scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Presentation className="h-5 w-5 text-plum-800 dark:text-gold-400" />
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                PPT Formats &amp; Case Deck Blueprint
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-mist-300">
              Standard 6-slide Pyramid Principle deck structure
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PPT_SLIDE_TEMPLATES.map((item) => (
              <div
                key={item.slide}
                className="rounded-2xl border border-mist-300 bg-white p-5 shadow-sm dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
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
            ))}
          </div>
        </section>

        {/* Finance Content */}
        <section id="finance" className="scroll-mt-20">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-gold-500" />
            <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
              Finance Content &amp; Key Formulas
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

        {/* Resume Samples & Checklist */}
        <section
          id="resume"
          className="scroll-mt-20 rounded-2xl border border-mist-300 bg-white p-6 shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
              Resume Samples — PM &amp; Consulting Do&apos;s &amp; Don&apos;ts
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
        </section>
      </div>
    </div>
  );
}
