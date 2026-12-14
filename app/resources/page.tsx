"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Presentation,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  DRIVE_FOLDERS,
  DRIVE_RESOURCES,
  PRODCON_DRIVE_ROOT_URL,
} from "@/lib/drive-resources";
import { FINANCE_MODULES, RESUME_CHECKLIST } from "@/lib/home-trending-data";
import { PM_EVENTS } from "@/lib/pm-data";
import { CONSULTING_EVENTS } from "@/lib/consulting-data";
import { usePortal } from "@/lib/portal-context";

export default function ResourcesHubPage() {
  const { setActiveEvent, registeredEventIds } = usePortal();

  const [activeFolder, setActiveFolder] = useState<string>("all");
  const [driveQuery, setDriveQuery] = useState("");

  const allEvents = [...PM_EVENTS, ...CONSULTING_EVENTS];

  const competitionDecks = useMemo(
    () =>
      DRIVE_RESOURCES.filter(
        (r) => r.folderKey === "ace-case-competitions"
      ).slice(0, 8),
    []
  );

  const filteredDriveFiles = useMemo(() => {
    const q = driveQuery.trim().toLowerCase();
    return DRIVE_RESOURCES.filter((r) => {
      if (activeFolder !== "all" && r.folderKey !== activeFolder) return false;
      if (
        q &&
        !r.name.toLowerCase().includes(q) &&
        !r.folderName.toLowerCase().includes(q) &&
        !r.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [activeFolder, driveQuery]);

  return (
    <div className="pb-14">
      {/* Hero Banner */}
      <section className="bg-resources-hero border-b border-plum-700/60 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
                <Sparkles className="h-3.5 w-3.5" /> Optional Features &amp; Full
                Drive Vault
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Resources Hub
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-mist-200 sm:text-base">
                Everything extra you need to get interview-ready: PM-ready
                workshops, winning PPT decks, finance primers, resume
                checklists, and all 97 files from ProdCon Drive.
              </p>
            </div>
            <a
              href={PRODCON_DRIVE_ROOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-plum-950 shadow-lg transition hover:bg-gold-400"
            >
              <FolderOpen className="h-4 w-4" />
              Open Full Google Drive
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Feature Overview Cards */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              letter: "W",
              color: "bg-emerald-600 text-white",
              title: "PM-Ready Workshops",
              desc: "Hands-on sessions: PRDs, roadmaps, product teardowns & live case sprints.",
              cta: "View workshops",
              href: "#workshops",
            },
            {
              letter: "P",
              color: "bg-plum-700 text-gold-300",
              title: "PPT Formats & Samples",
              desc: "25 national winning case competition decks & market analysis slide templates.",
              cta: "Explore decks",
              href: "#ppt-samples",
            },
            {
              letter: "F",
              color: "bg-sky-700 text-white",
              title: "Finance Content",
              desc: "Financial statements, unit economics, valuation multiples & industry primers.",
              cta: "Start learning",
              href: "#finance",
            },
            {
              letter: "R",
              color: "bg-rose-700 text-white",
              title: "Resume Samples",
              desc: "PM and consulting resume templates, XYZ bullet formula, do's & don'ts.",
              cta: "View checklist",
              href: "#resume",
            },
            {
              letter: "D",
              color: "bg-plum-900 text-gold-400",
              title: "97-File Drive Vault",
              desc: "Every casebook, guesstimate guide, HelloPM deck & playbook indexed locally.",
              cta: "Browse vault",
              href: "#drive-vault",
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

        {/* PM-Ready Workshops & Event Calendar */}
        <section id="workshops" className="scroll-mt-20">
          <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
            PM-Ready &amp; Consulting Workshops Calendar
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {allEvents.map((ev) => {
              const isReg = registeredEventIds.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-mist-300 bg-white p-4 shadow-sm dark:border-plum-800 dark:bg-[#1b0b1a]"
                >
                  <div>
                    <span className="rounded bg-plum-100 px-2 py-0.5 text-[10px] font-bold uppercase text-plum-800 dark:bg-plum-800 dark:text-gold-300">
                      {ev.track.toUpperCase()} • {ev.day} {ev.month}
                    </span>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-plum-900 dark:text-white">
                      {ev.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-mist-300">
                      {ev.venue} • {ev.time}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(ev)}
                    className="shrink-0 rounded-xl bg-plum-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950"
                  >
                    {isReg ? "Registered ✓" : "Register"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* PPT Formats & Samples */}
        <section id="ppt-samples" className="scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Presentation className="h-5 w-5 text-plum-800 dark:text-gold-400" />
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                PPT Formats &amp; Winning Competition Decks
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-mist-300">
              Real national finalist &amp; winning decks from ProdCon Drive
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {competitionDecks.map((deck) => (
              <a
                key={deck.id}
                href={deck.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-mist-300 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-500 dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase text-gold-600 dark:text-gold-400">
                    <span>{deck.fileType}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  </div>
                  <p className="mt-2 text-sm font-bold text-plum-900 dark:text-white">
                    {deck.name}
                  </p>
                </div>
                <p className="mt-3 text-[11px] text-slate-500 dark:text-mist-400">
                  Open in Google Drive →
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Finance Content */}
        <section id="finance" className="scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-gold-500" />
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                Finance Content &amp; Industry Primers
              </h2>
            </div>
            <a
              href="https://drive.google.com/file/d/1ICcnmwkSHjjHmR4GkTGBIzbps-o_LQL7/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-plum-800 hover:text-gold-600 dark:text-gold-400"
            >
              Open Financials PDF <ExternalLink className="h-3.5 w-3.5" />
            </a>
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                Resume Samples — PM &amp; Consulting Do&apos;s &amp; Don&apos;ts
              </h2>
              <p className="text-xs text-slate-600 dark:text-mist-300">
                Craft an ATS-friendly 1-page resume calibrated for APM and
                consulting shortlists.
              </p>
            </div>
            <a
              href="https://drive.google.com/file/d/1BSiPKs7xvigMEXG9MScDHlm-CQxq_-8I/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-plum-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950"
            >
              Open Resume Tips PDF <ExternalLink className="h-3.5 w-3.5" />
            </a>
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

        {/* Full 97-File ProdCon Drive Archive */}
        <section id="drive-vault" className="scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                Complete ProdCon Drive Vault ({DRIVE_RESOURCES.length} Files)
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-mist-300">
                Browse every single PDF, casebook, guesstimate book, and winning
                deck indexed from your Google Drive folder.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                value={driveQuery}
                onChange={(e) => setDriveQuery(e.target.value)}
                placeholder="Filter by title, IIM, Flipkart, AI..."
                className="w-full rounded-xl border border-mist-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/60 dark:text-white"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveFolder("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                activeFolder === "all"
                  ? "bg-plum-800 text-gold-300 dark:bg-gold-500 dark:text-plum-950"
                  : "border border-mist-300 bg-white text-plum-800 dark:border-plum-700 dark:bg-plum-900/50 dark:text-mist-200"
              }`}
            >
              All ({DRIVE_RESOURCES.length})
            </button>
            {DRIVE_FOLDERS.map((folder) => {
              const count = DRIVE_RESOURCES.filter(
                (r) => r.folderKey === folder.key
              ).length;
              return (
                <button
                  key={folder.key}
                  type="button"
                  onClick={() => setActiveFolder(folder.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    activeFolder === folder.key
                      ? "bg-plum-800 text-gold-300 dark:bg-gold-500 dark:text-plum-950"
                      : "border border-mist-300 bg-white text-plum-800 hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900/50 dark:text-mist-200"
                  }`}
                >
                  {folder.name} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDriveFiles.map((file) => (
              <a
                key={file.id}
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-3 rounded-xl border border-mist-300 bg-white p-4 shadow-sm transition hover:border-gold-500 dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-plum-800/10 text-plum-800 dark:bg-gold-500/20 dark:text-gold-300">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-plum-900 dark:text-white">
                      {file.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-mist-300">
                      {file.folderName} • {file.fileType}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {file.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-mist-100 px-2 py-0.5 text-[10px] font-semibold text-plum-800 dark:bg-plum-900 dark:text-gold-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
