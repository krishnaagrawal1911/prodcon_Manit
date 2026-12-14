"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Calendar,
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CaseStudy,
  CheatSheetTerm,
  ClubEvent,
  QuizQuestion,
  RoadmapTier,
  Track,
} from "@/lib/types";
import { DRIVE_RESOURCES, getDriveResourcesByIds } from "@/lib/drive-resources";
import { usePortal } from "@/lib/portal-context";

interface TrackPageViewProps {
  track: Track;
  title: string;
  subtitle: string;
  roadmap: RoadmapTier[];
  cases: CaseStudy[];
  events: ClubEvent[];
  cheatSheet: CheatSheetTerm[];
  quiz: QuizQuestion[];
}

const TIER_STYLES = {
  Beginner: {
    pill: "bg-emerald-600 text-white",
    border: "border-t-4 border-t-emerald-600",
    dot: "bg-emerald-600",
  },
  Intermediate: {
    pill: "bg-gold-500 text-plum-950",
    border: "border-t-4 border-t-gold-500",
    dot: "bg-gold-500",
  },
  Expert: {
    pill: "bg-plum-800 text-gold-300",
    border: "border-t-4 border-t-plum-800 dark:border-t-plum-400",
    dot: "bg-plum-800",
  },
};

export function TrackPageView({
  track,
  title,
  subtitle,
  roadmap,
  cases,
  events,
  cheatSheet,
  quiz,
}: TrackPageViewProps) {
  const {
    setActiveCase,
    setActiveEvent,
    registeredEventIds,
    completedModuleIds,
    toggleModuleComplete,
    askAiWithPrompt,
    showToast,
  } = usePortal();

  const [selectedTier, setSelectedTier] = useState<RoadmapTier | null>(null);
  const [termQuery, setTermQuery] = useState("");
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredTerms = useMemo(() => {
    const q = termQuery.trim().toLowerCase();
    if (!q) return cheatSheet;
    return cheatSheet.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.shortDef.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [cheatSheet, termQuery]);

  const trackDriveVault = useMemo(() => {
    const targetFolders =
      track === "pm"
        ? ["pm-resources", "ace-case-competitions"]
        : ["consulting-casebooks", "guesstimates", "industry-finance"];
    return DRIVE_RESOURCES.filter((r) => targetFolders.includes(r.folderKey)).slice(
      0,
      8
    );
  }, [track]);

  const totalModules = roadmap.reduce((acc, t) => acc + t.modules.length, 0);
  const completedCount = roadmap
    .flatMap((t) => t.modules)
    .filter((m) => completedModuleIds.includes(m.id)).length;

  const activeQuestion = quiz[currentQIndex];
  const score = quiz.filter((q) => answers[q.id] === q.correctIndex).length;

  const handleDownloadCheatSheet = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>ProdCon MANIT - ${title} Cheat Sheet</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; background: #DDE3E8; color: #1c101b; margin: 0; padding: 32px; }
  .sheet { max-width: 900px; margin: 0 auto; background: #fff; border-radius: 16px; overflow: hidden; border: 1px solid #C5D0DA; }
  .hero { background: #3A0F34; color: #fff; padding: 24px 28px; border-bottom: 4px solid #EAA000; }
  .hero h1 { margin: 0; font-size: 24px; }
  .hero p { margin: 6px 0 0; color: #DDE3E8; font-size: 14px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; padding: 24px; }
  .card { border: 1px solid #DDE3E8; border-radius: 12px; padding: 14px; background: #F8FAFC; }
  .term { font-weight: 800; color: #3A0F34; font-size: 15px; }
  .cat { display: inline-block; font-size: 11px; background: #EAA000; color: #1A0517; padding: 2px 8px; border-radius: 999px; font-weight: 700; margin-left: 8px; }
  .def { margin: 8px 0 4px; font-size: 13px; line-height: 1.45; }
  .ex { margin: 0; font-size: 12px; color: #475569; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="hero">
      <h1>ProdCon MANIT • ${title} Cheat Sheet</h1>
      <p>Product Management &amp; Consulting Club, MANIT Bhopal — Quick Revision Reference</p>
    </div>
    <div class="grid">
      ${cheatSheet
        .map(
          (item) => `<div class="card">
            <div><span class="term">${item.term}</span><span class="cat">${item.category}</span></div>
            <p class="def">${item.shortDef}</p>
            <p class="ex"><strong>Example:</strong> ${item.example}</p>
          </div>`
        )
        .join("")}
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ProdCon_MANIT_${track === "pm" ? "PM" : "Consulting"}_CheatSheet.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${title} Cheat Sheet!`);
  };

  const resetQuiz = () => {
    setQuizStarted(true);
    setQuizFinished(false);
    setCurrentQIndex(0);
    setSelectedOption(null);
    setAnswers({});
  };

  return (
    <div className="pb-12">
      {/* Track Hero Banner */}
      <section
        className={`${
          track === "pm" ? "bg-pm-hero" : "bg-consulting-hero"
        } border-b border-plum-700/60 text-white`}
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
                <Sparkles className="h-3.5 w-3.5" />
                ProdCon MANIT Track
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-mist-200 sm:text-base">
                {subtitle}
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                Your Progress
              </p>
              <p className="mt-0.5 font-display text-xl font-bold">
                {completedCount} / {totalModules} Modules
              </p>
              <div className="mt-1.5 h-1.5 w-36 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-gold-400 transition-all"
                  style={{
                    width: `${
                      totalModules > 0 ? (completedCount / totalModules) * 100 : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Anchor Jump Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { href: "#roadmap", label: "Roadmap" },
              { href: "#case-studies", label: "Case Studies" },
              { href: "#events", label: "Events" },
              { href: "#cheat-sheet", label: "Cheat Sheet" },
              { href: "#quiz", label: "Quiz" },
              { href: "#drive-vault", label: "Drive Library" },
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
        {/* 1. Study Roadmap */}
        <section id="roadmap" className="scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                1. Study Roadmap
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-mist-300">
                Follow the structured path from basics to interview-ready. Click{" "}
                <span className="font-semibold text-plum-800 dark:text-gold-400">
                  Open modules
                </span>{" "}
                for syllabus, deliverables &amp; Drive PDFs.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                askAiWithPrompt(
                  `Create a 4-week beginner study plan for ${title} at MANIT Bhopal.`
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-plum-300 bg-white px-3 py-1.5 text-xs font-bold text-plum-800 shadow-sm transition hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900 dark:text-gold-300"
            >
              <Bot className="h-3.5 w-3.5 text-gold-500" />
              Ask AI for Study Plan
            </button>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {roadmap.map((tier) => {
              const style = TIER_STYLES[tier.level];
              const tierDone = tier.modules.filter((m) =>
                completedModuleIds.includes(m.id)
              ).length;
              return (
                <div
                  key={tier.level}
                  className={`flex flex-col justify-between rounded-2xl border border-mist-300 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover dark:border-plum-800 dark:bg-[#1b0b1a] ${style.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-bold ${style.pill}`}
                      >
                        {tier.level}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-mist-300">
                        {tierDone}/{tier.modules.length} done
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-plum-900 dark:text-white">
                      {tier.level} Level
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-mist-300">
                      {tier.tagline}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {tier.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-sm text-slate-700 dark:text-mist-200"
                        >
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-plum-800 transition hover:text-gold-600 dark:text-gold-400 dark:hover:text-gold-300"
                  >
                    Open modules ({tier.modules.length})
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. Case Studies */}
        <section id="case-studies" className="scroll-mt-20">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                2. Case Studies
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-mist-300">
                Real problem statements, structured walkthroughs &amp; ProdCon
                reference decks.
              </p>
            </div>
            <Link
              href="/trending"
              className="inline-flex items-center gap-1 text-sm font-bold text-plum-800 hover:text-gold-600 dark:text-gold-400"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {cases.map((c) => {
              const badgeStyle = TIER_STYLES[c.level].pill;
              return (
                <article
                  key={c.id}
                  onClick={() => setActiveCase(c)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover dark:border-plum-800 dark:bg-[#1b0b1a]"
                >
                  <div
                    className={`h-32 p-5 text-white ${
                      track === "pm" ? "bg-pm-hero" : "bg-consulting-hero"
                    } flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
                        {c.company}
                      </span>
                      <span className="text-[11px] text-mist-200">
                        {c.readTime}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gold-300">
                      {c.industry} • {c.frameworkUsed.split("+")[0].trim()}
                    </p>
                  </div>
                  <div className="p-5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeStyle}`}
                    >
                      {c.level}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-plum-900 group-hover:text-plum-700 dark:text-white dark:group-hover:text-gold-400">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-mist-300">
                      {c.subtitle}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-plum-800 dark:text-gold-400">
                      Read case <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Events & Workshops */}
        <section id="events" className="scroll-mt-20">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                3. Events &amp; Workshops
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-mist-300">
                Hands-on MANIT Bhopal sessions, teardowns &amp; practice sprints.
              </p>
            </div>
            <Link
              href="/resources#workshops"
              className="inline-flex items-center gap-1 text-sm font-bold text-plum-800 hover:text-gold-600 dark:text-gold-400"
            >
              View calendar <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 space-y-3">
            {events.map((ev) => {
              const isRegistered = registeredEventIds.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-mist-300 bg-white p-4 shadow-card sm:flex-row sm:items-center dark:border-plum-800 dark:bg-[#1b0b1a]"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl font-display ${
                        track === "pm"
                          ? "bg-plum-800 text-gold-300"
                          : "bg-gold-500 text-plum-950"
                      }`}
                    >
                      <span className="text-lg font-bold leading-none">
                        {ev.day}
                      </span>
                      <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider">
                        {ev.month}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-mist-100 px-2 py-0.5 text-[10px] font-bold uppercase text-plum-800 dark:bg-plum-800 dark:text-gold-300">
                          {ev.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-mist-300">
                          <Calendar className="h-3 w-3" /> {ev.time}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-plum-900 dark:text-white">
                        {ev.title}
                      </h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-mist-300">
                        <span>{ev.details}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 font-medium">
                          <MapPin className="h-3 w-3 text-gold-600 dark:text-gold-400" />
                          {ev.venue}
                        </span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveEvent(ev)}
                    className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition ${
                      isRegistered
                        ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-plum-800 text-white hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950 dark:hover:bg-gold-400"
                    }`}
                  >
                    {isRegistered ? "Registered ✓" : "Register"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4 & 5. Cheat Sheet / Keywords + Quick Quiz */}
        <section className="grid gap-8 lg:grid-cols-12">
          {/* Cheat Sheet */}
          <div
            id="cheat-sheet"
            className="scroll-mt-20 rounded-2xl border border-mist-300 bg-white p-6 shadow-card lg:col-span-7 dark:border-plum-800 dark:bg-[#1b0b1a]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                  4. Cheat Sheet / Keywords
                </h2>
                <p className="text-xs text-slate-600 dark:text-mist-300">
                  {cheatSheet.length} high-yield terms for rapid interview prep
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCheatSheet}
                className="inline-flex items-center gap-1.5 rounded-xl bg-plum-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950"
              >
                <Download className="h-3.5 w-3.5" />
                Download Cheat Sheet
              </button>
            </div>

            <div className="relative mt-4">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                value={termQuery}
                onChange={(e) => setTermQuery(e.target.value)}
                placeholder="Search a term (e.g., RICE, MECE, EBITDA, North Star)..."
                className="w-full rounded-xl border border-mist-300 bg-mist-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
              />
            </div>

            <div className="mt-4 grid max-h-[370px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
              {filteredTerms.map((item) => (
                <div
                  key={item.term}
                  className="rounded-xl border border-mist-200 bg-mist-50/70 p-3.5 dark:border-plum-800 dark:bg-plum-900/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-plum-900 dark:text-gold-300">
                      {item.term}
                    </span>
                    <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-plum-950 dark:text-mist-300">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-mist-200">
                    {item.shortDef}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-500 dark:text-mist-400">
                    <span className="font-semibold">Ex:</span> {item.example}
                  </p>
                </div>
              ))}
              {filteredTerms.length === 0 && (
                <p className="col-span-2 py-6 text-center text-xs text-slate-500">
                  No terms matched &ldquo;{termQuery}&rdquo;. Try asking ProdCon
                  AI!
                </p>
              )}
            </div>
          </div>

          {/* Interactive Quiz */}
          <div
            id="quiz"
            className="scroll-mt-20 flex flex-col justify-between rounded-2xl border border-mist-300 bg-white p-6 shadow-card lg:col-span-5 dark:border-plum-800 dark:bg-[#1b0b1a]"
          >
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                    5. Quick Quiz
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-mist-300">
                    Optional • {quiz.length} questions • instant score
                  </p>
                </div>
                <HelpCircle className="h-5 w-5 text-gold-500" />
              </div>

              {!quizStarted ? (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-mist-200 bg-mist-50 p-4 dark:border-plum-800 dark:bg-plum-900/40">
                    <p className="text-xs font-bold uppercase tracking-wider text-plum-700 dark:text-gold-400">
                      Sample Question
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-plum-900 dark:text-white">
                      Q1. {quiz[0].question}
                    </p>
                    <div className="mt-3 space-y-2">
                      {quiz[0].options.slice(0, 3).map((opt, idx) => (
                        <div
                          key={opt}
                          className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                            idx === quiz[0].correctIndex
                              ? "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200"
                              : "border-mist-300 bg-white text-slate-600 dark:border-plum-700 dark:bg-plum-950 dark:text-mist-300"
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}. {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="w-full rounded-xl bg-gold-500 py-2.5 text-sm font-bold text-plum-950 shadow-sm transition hover:bg-gold-400"
                  >
                    {`Start Full ${quiz.length}-Question Quiz`}
                  </button>
                </div>
              ) : quizFinished ? (
                <div className="mt-6 space-y-4 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-gold-500 bg-plum-800 font-display text-2xl font-bold text-gold-300">
                    {score}/{quiz.length}
                  </div>
                  <h3 className="font-display text-lg font-bold text-plum-900 dark:text-white">
                    {score >= quiz.length - 1
                      ? "Interview-Ready Score!"
                      : score >= Math.ceil(quiz.length / 2)
                      ? "Solid Fundamentals!"
                      : "Keep Practicing with the Roadmap!"}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-mist-300">
                    Review any missed explanations or ask ProdCon AI Mentor to
                    drill weak topics.
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-plum-800 py-2.5 text-xs font-bold text-white hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        askAiWithPrompt(
                          `Give me 2 quick practice drills for ${title} concepts.`
                        )
                      }
                      className="flex-1 rounded-xl border border-mist-300 py-2.5 text-xs font-bold text-plum-800 hover:bg-mist-50 dark:border-plum-700 dark:text-gold-300"
                    >
                      Practice with AI
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-mist-300">
                    <span>
                      Question {currentQIndex + 1} of {quiz.length}
                    </span>
                    <span>Score: {score}</span>
                  </div>
                  <p className="text-sm font-bold text-plum-900 dark:text-white">
                    {activeQuestion.question}
                  </p>

                  <div className="space-y-2">
                    {activeQuestion.options.map((opt, idx) => {
                      const answered = selectedOption !== null;
                      const isCorrect = idx === activeQuestion.correctIndex;
                      const isPicked = idx === selectedOption;
                      let cls =
                        "border-mist-300 bg-mist-50/70 text-slate-800 hover:border-plum-500 dark:border-plum-700 dark:bg-plum-900/40 dark:text-mist-100";
                      if (answered) {
                        if (isCorrect) {
                          cls =
                            "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200";
                        } else if (isPicked) {
                          cls =
                            "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-900/40 dark:text-rose-200";
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            setSelectedOption(idx);
                            setAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: idx,
                            }));
                          }}
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${cls}`}
                        >
                          {String.fromCharCode(65 + idx)}. {opt}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="rounded-xl border border-gold-400/50 bg-gold-50 p-3 text-xs text-slate-700 dark:bg-plum-900/70 dark:text-mist-200">
                      <span className="font-bold text-plum-900 dark:text-gold-300">
                        Why:{" "}
                      </span>
                      {activeQuestion.explanation}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {selectedOption !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          if (currentQIndex + 1 < quiz.length) {
                            setCurrentQIndex((i) => i + 1);
                            setSelectedOption(null);
                          } else {
                            setQuizFinished(true);
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-plum-800 px-4 py-2 text-xs font-bold text-white hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950"
                      >
                        {currentQIndex + 1 < quiz.length
                          ? "Next Question"
                          : "Finish Quiz"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setQuizStarted(false)}
                      className="text-xs font-semibold text-slate-500 hover:text-plum-800 dark:text-mist-400"
                    >
                      Exit Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Drive Highlights for this Track */}
        <section id="drive-vault" className="scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                Curated {title} PDFs &amp; Books from ProdCon Drive
              </h2>
              <p className="text-xs text-slate-600 dark:text-mist-300">
                Direct links from MANIT&apos;s official ProdCon Google Drive
                archive.
              </p>
            </div>
            <Link
              href="/resources#drive-vault"
              className="inline-flex items-center gap-1 text-xs font-bold text-plum-800 hover:text-gold-600 dark:text-gold-400"
            >
              Browse all 97 files <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trackDriveVault.map((file) => (
              <a
                key={file.id}
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-mist-300 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-500 dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase text-plum-700 dark:text-gold-400">
                    <span>{file.fileType}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm font-semibold text-plum-900 dark:text-white">
                    {file.name}
                  </p>
                </div>
                <p className="mt-3 text-[11px] text-slate-500 dark:text-mist-400">
                  {file.folderName}
                </p>
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* Module Syllabus Drawer/Modal */}
      {selectedTier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} ${selectedTier.level} Modules`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTier(null)}
        >
          <div
            className="max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-mist-300 bg-white shadow-2xl dark:border-plum-700 dark:bg-[#190918]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-plum-hero flex items-center justify-between px-6 py-5 text-white">
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-bold ${
                    TIER_STYLES[selectedTier.level].pill
                  }`}
                >
                  {selectedTier.level} Level
                </span>
                <h3 className="mt-2 font-display text-xl font-bold">
                  {title} — {selectedTier.level} Modules
                </h3>
                <p className="text-xs text-mist-200">{selectedTier.tagline}</p>
              </div>
              <button
                type="button"
                aria-label="Close modules modal"
                onClick={() => setSelectedTier(null)}
                className="rounded-xl bg-white/10 p-2 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              {selectedTier.modules.map((mod) => {
                const done = completedModuleIds.includes(mod.id);
                const files = getDriveResourcesByIds(mod.driveResourceIds);
                return (
                  <div
                    key={mod.id}
                    className={`rounded-2xl border p-4 transition ${
                      done
                        ? "border-emerald-500/50 bg-emerald-50/40 dark:bg-emerald-950/20"
                        : "border-mist-300 bg-mist-50/50 dark:border-plum-800 dark:bg-plum-900/30"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                          Est. {mod.duration}
                        </span>
                        <h4 className="font-display text-base font-bold text-plum-900 dark:text-white">
                          {mod.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleModuleComplete(mod.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                          done
                            ? "bg-emerald-600 text-white"
                            : "border border-mist-300 bg-white text-plum-800 hover:border-plum-600 dark:border-plum-700 dark:bg-plum-950 dark:text-gold-300"
                        }`}
                      >
                        {done ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                          </>
                        ) : (
                          <>
                            <Circle className="h-3.5 w-3.5" /> Mark Complete
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-mist-200">
                      {mod.summary}
                    </p>

                    <ul className="mt-3 space-y-1">
                      {mod.topics.map((t) => (
                        <li
                          key={t}
                          className="text-xs text-slate-700 dark:text-mist-200"
                        >
                          • {t}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 rounded-xl border border-gold-400/40 bg-gold-50/80 px-3 py-2 text-xs text-plum-950 dark:bg-plum-950/70 dark:text-gold-200">
                      <strong>Hands-on Exercise:</strong> {mod.deliverable}
                    </div>

                    {files.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {files.map((f) => (
                          <a
                            key={f.id}
                            href={f.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-mist-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-plum-800 transition hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900 dark:text-white"
                          >
                            <FileText className="h-3.5 w-3.5 text-gold-600 dark:text-gold-400" />
                            <span className="max-w-[200px] truncate">
                              {f.name}
                            </span>
                            <ExternalLink className="h-3 w-3 text-slate-400" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
