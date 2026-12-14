"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  Calendar,
  Compass,
  Layers,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  ALL_CASE_STUDIES,
  COMPARISON_ROWS,
  RELATED_COMPANIES,
} from "@/lib/home-trending-data";
import { PM_EVENTS } from "@/lib/pm-data";
import { CONSULTING_EVENTS } from "@/lib/consulting-data";
import { DRIVE_RESOURCES } from "@/lib/drive-resources";
import { usePortal } from "@/lib/portal-context";

export default function HomePage() {
  const { setActiveCase, setActiveEvent, registeredEventIds, askAiWithPrompt } =
    usePortal();

  const featuredCase =
    ALL_CASE_STUDIES.find((c) => c.featured) || ALL_CASE_STUDIES[0];
  const editorialPicks = ALL_CASE_STUDIES.slice(0, 3);
  const upcomingEvents = [PM_EVENTS[0], CONSULTING_EVENTS[0], CONSULTING_EVENTS[1]];

  return (
    <div className="pb-10">
      {/* HERO SECTION */}
      <section className="bg-plum-hero relative overflow-hidden border-b border-plum-700/60 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-plum-400/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-white/10 px-3.5 py-1 text-xs font-semibold text-gold-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Student Club • MANIT Bhopal (NIT Bhopal)
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Learn Product Management &amp; Consulting.{" "}
              <span className="text-gold-400">Together.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-mist-200">
              Roadmaps, real case studies, winning competition decks, workshops,
              and AI-guided interview prep — built by ProdCon for students at
              MANIT Bhopal.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/pm"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-plum-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-mist-100"
              >
                Explore PM
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/consulting"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-bold text-plum-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-400"
              >
                Explore Consulting
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  askAiWithPrompt("Where should a beginner start at ProdCon MANIT?")
                }
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-gold-400 hover:bg-white/15"
              >
                <Bot className="h-4 w-4 text-gold-400" />
                Ask AI Mentor
              </button>
            </div>
          </div>

          {/* Floating Visual Stats Composition */}
          <div className="relative flex min-h-[260px] items-center justify-center lg:col-span-5">
            <div className="relative h-64 w-full max-w-sm">
              <div className="absolute right-6 top-2 h-44 w-44 rounded-full bg-gradient-to-br from-emerald-500/80 to-teal-700/80 shadow-2xl" />
              <div className="absolute bottom-2 left-8 h-32 w-32 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 shadow-2xl" />

              <div className="absolute left-2 top-3 rounded-2xl border border-white/20 bg-white px-4 py-2.5 text-plum-950 shadow-xl">
                <p className="font-display text-xl font-bold text-plum-800">
                  {DRIVE_RESOURCES.length}+
                </p>
                <p className="text-[11px] font-semibold text-slate-600">
                  Drive Books &amp; Decks
                </p>
              </div>

              <div className="absolute right-0 top-24 rounded-2xl border border-white/20 bg-white px-4 py-2.5 text-plum-950 shadow-xl">
                <p className="font-display text-xl font-bold text-plum-800">
                  20+
                </p>
                <p className="text-[11px] font-semibold text-slate-600">
                  Workshops &amp; Sprints
                </p>
              </div>

              <div className="absolute bottom-2 left-28 rounded-2xl border border-white/20 bg-white px-4 py-2.5 text-plum-950 shadow-xl">
                <p className="font-display text-xl font-bold text-plum-800">
                  500+
                </p>
                <p className="text-[11px] font-semibold text-slate-600">
                  MANIT Members
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-12 sm:px-6 lg:px-8">
        {/* 1. WHAT IS IT ALL ABOUT? */}
        <section>
          <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
            What is it all about?
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-mist-300">
            Two complementary problem-solving disciplines powering modern tech and
            strategy careers.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {/* PM Overview Card */}
            <div className="rounded-2xl border border-mist-300 border-t-4 border-t-plum-800 bg-white p-6 shadow-card dark:border-plum-800 dark:border-t-plum-400 dark:bg-[#1b0b1a]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-plum-800 text-gold-400">
                  <Layers className="h-4 w-4" />
                </span>
                <h3 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                  Product Management
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-mist-200">
                PMs decide what to build and why. They connect users, business
                strategy, and engineering to ship products people love.
              </p>
              <p className="mt-4 text-xs text-slate-500 dark:text-mist-300">
                <strong className="text-plum-900 dark:text-gold-300">
                  Key skills:
                </strong>{" "}
                User empathy • Prioritization (RICE) • Data &amp; Metrics • PRDs
              </p>
              <Link
                href="/pm"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-plum-800 transition hover:text-gold-600 dark:text-gold-400"
              >
                Explore PM <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Consulting Overview Card */}
            <div className="rounded-2xl border border-mist-300 border-t-4 border-t-gold-500 bg-white p-6 shadow-card dark:border-plum-800 dark:border-t-gold-500 dark:bg-[#1b0b1a]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-plum-950">
                  <Compass className="h-4 w-4" />
                </span>
                <h3 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                  Consulting
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-mist-200">
                Consultants diagnose complex business challenges for companies,
                using structured thinking, data analysis, and crisp
                recommendations.
              </p>
              <p className="mt-4 text-xs text-slate-500 dark:text-mist-300">
                <strong className="text-plum-900 dark:text-gold-300">
                  Key skills:
                </strong>{" "}
                MECE Structuring • Case Math • Storytelling • Client Focus
              </p>
              <Link
                href="/consulting"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-plum-800 transition hover:text-gold-600 dark:text-gold-400"
              >
                Explore Consulting <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* PM VS CONSULTING TABLE */}
        <section>
          <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
            PM vs Consulting
          </h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-plum-800 text-white">
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-gold-300">
                      Dimension
                    </th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                      Product Management
                    </th>
                    <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider">
                      Consulting
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist-200 dark:divide-plum-800">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.dimension}
                      className="transition hover:bg-mist-50 dark:hover:bg-plum-900/30"
                    >
                      <td className="px-5 py-3.5 font-bold text-plum-900 dark:text-gold-300">
                        {row.dimension}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-mist-200">
                        {row.pm}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-mist-200">
                        {row.consulting}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* RELATED COMPANIES */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                Related Companies
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-mist-300">
                Top recruiters &amp; benchmark ecosystems where PM and
                consulting roles thrive.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-plum-700 dark:text-gold-400">
              <Building2 className="h-4 w-4" /> Target Ecosystems
            </span>
          </div>

          <div className="mt-5 space-y-4 rounded-2xl border border-mist-300 bg-white p-5 shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]">
            {RELATED_COMPANIES.map((group) => (
              <div
                key={group.label}
                className="flex flex-col gap-3 lg:flex-row lg:items-center"
              >
                <div
                  className={`inline-flex w-40 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ${
                    group.track === "pm"
                      ? "bg-plum-800 text-gold-300"
                      : "bg-gold-500 text-plum-950"
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  {group.label}
                </div>
                <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {group.companies.map((comp) => (
                    <div
                      key={comp.name}
                      className="rounded-xl border border-mist-200 bg-mist-50 px-3 py-2.5 transition hover:border-gold-500 dark:border-plum-800 dark:bg-plum-900/40"
                    >
                      <p className="font-display text-xs font-bold text-plum-900 dark:text-white">
                        {comp.name}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-mist-300">
                        {comp.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRENDING CASE SPOTLIGHT + EDITORIAL PICKS */}
        <section>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-400">
                Editorial Picks
              </p>
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                Trending Case Spotlight &amp; Teardowns
              </h2>
            </div>
            <Link
              href="/trending"
              className="inline-flex items-center gap-1 text-sm font-bold text-plum-800 hover:text-gold-600 dark:text-gold-400"
            >
              Browse All Cases <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Spotlight Banner Card */}
          <div className="mt-5 grid overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-card md:grid-cols-12 dark:border-plum-800 dark:bg-[#1b0b1a]">
            <div className="bg-trending-hero flex flex-col justify-between p-6 text-white md:col-span-5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold text-plum-950">
                <TrendingUp className="h-3.5 w-3.5" /> This Week&apos;s Spotlight
              </span>
              <div className="mt-8">
                <p className="text-xs font-semibold text-gold-300">
                  {featuredCase.company} • {featuredCase.industry}
                </p>
                <p className="mt-1 font-display text-lg font-bold">
                  {featuredCase.frameworkUsed}
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between p-6 md:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-plum-100 px-2.5 py-0.5 text-plum-800 dark:bg-plum-800 dark:text-gold-300">
                    {featuredCase.badge} • {featuredCase.level}
                  </span>
                  <span className="text-slate-500 dark:text-mist-300">
                    {featuredCase.readTime}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-plum-900 dark:text-white">
                  {featuredCase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-mist-300">
                  {featuredCase.subtitle}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setActiveCase(featuredCase)}
                  className="inline-flex items-center gap-2 rounded-xl bg-plum-800 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950"
                >
                  Read &amp; Solve Case
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 3 Editorial Cards (matching user's screenshot!) */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {editorialPicks.map((c) => (
              <article
                key={c.id}
                onClick={() => setActiveCase(c)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-mist-300 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-gold-500 hover:shadow-card-hover dark:border-plum-800 dark:bg-[#1b0b1a]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-plum-800/10 px-2.5 py-0.5 font-bold text-plum-800 dark:bg-gold-500/20 dark:text-gold-300">
                      {c.badge}
                    </span>
                    <span className="font-medium text-slate-500 dark:text-mist-300">
                      {c.industry}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-plum-900 group-hover:text-plum-700 dark:text-white dark:group-hover:text-gold-400">
                    {c.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-mist-300">
                    {c.subtitle}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-mist-200 pt-3 text-xs dark:border-plum-800">
                  <span className="text-slate-500 dark:text-mist-400">
                    {c.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-plum-800 dark:text-gold-400">
                    Read Case <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* UPCOMING EVENTS */}
        <section>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
                Upcoming Events
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-mist-300">
                Workshops, bootcamps &amp; alumni sessions hosted at MANIT Bhopal.
              </p>
            </div>
            <Link
              href="/resources#workshops"
              className="inline-flex items-center gap-1 text-sm font-bold text-plum-800 hover:text-gold-600 dark:text-gold-400"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {upcomingEvents.map((ev) => {
              const isReg = registeredEventIds.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="flex flex-col justify-between rounded-2xl border border-mist-300 bg-white p-5 shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]"
                >
                  <div>
                    <span className="inline-block rounded-full bg-gold-500/20 px-2.5 py-0.5 text-[11px] font-bold text-plum-900 dark:text-gold-300">
                      {ev.category}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-plum-900 dark:text-white">
                      {ev.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600 dark:text-mist-300">
                      <Calendar className="h-3.5 w-3.5 text-gold-600 dark:text-gold-400" />
                      {ev.day} {ev.month} • {ev.time}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-mist-400">
                      <MapPin className="h-3.5 w-3.5 text-plum-700 dark:text-gold-400" />
                      {ev.venue}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveEvent(ev)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-plum-800 hover:text-gold-600 dark:text-gold-400"
                  >
                    {isReg ? "Registered ✓" : "Register →"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
