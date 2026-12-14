"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  MessageSquarePlus,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  ALL_CASE_STUDIES,
  ARCHIVE_MONTHS,
} from "@/lib/home-trending-data";
import { MANIT_BRANCHES, MANIT_YEARS } from "@/lib/storage-types";
import { usePortal } from "@/lib/portal-context";

export default function TrendingCasesPage() {
  const { setActiveCase, submissions, addSubmission, showToast } = usePortal();

  const [trackFilter, setTrackFilter] = useState<"all" | "pm" | "consulting">(
    "all"
  );
  const [industryFilter, setIndustryFilter] = useState<string>("All Industries");
  const [monthFilter, setMonthFilter] = useState<string>("All Months");

  const [submitCaseId, setSubmitCaseId] = useState(ALL_CASE_STUDIES[0].id);
  const [author, setAuthor] = useState("");
  const [branch, setBranch] = useState(MANIT_BRANCHES[0]);
  const [year, setYear] = useState(MANIT_YEARS[1]);
  const [approach, setApproach] = useState("");
  const [deckUrl, setDeckUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const industries = useMemo(() => {
    const unique = Array.from(new Set(ALL_CASE_STUDIES.map((c) => c.industry)));
    return ["All Industries", ...unique];
  }, []);

  const featuredCase =
    ALL_CASE_STUDIES.find((c) => c.featured) || ALL_CASE_STUDIES[0];

  const filteredCases = useMemo(() => {
    return ALL_CASE_STUDIES.filter((c) => {
      if (trackFilter !== "all" && c.track !== trackFilter) return false;
      if (
        industryFilter !== "All Industries" &&
        c.industry !== industryFilter
      ) {
        return false;
      }
      if (monthFilter !== "All Months" && c.month !== monthFilter) return false;
      return true;
    });
  }, [trackFilter, industryFilter, monthFilter]);

  const handleSubmitApproach = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const target = ALL_CASE_STUDIES.find((c) => c.id === submitCaseId);
    const ok = await addSubmission({
      caseId: submitCaseId,
      caseTitle: target?.title || "Featured Case",
      author,
      branch,
      year,
      approach,
      deckUrl: deckUrl.trim() || undefined,
    });
    setSubmitting(false);
    if (ok) {
      showToast("Saved your case approach to the SQLite database!");
      setAuthor("");
      setApproach("");
      setDeckUrl("");
    } else {
      showToast("Failed to save case approach.");
    }
  };

  return (
    <div className="pb-12">
      {/* Header */}
      <section className="bg-trending-hero border-b border-plum-700/60 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
            <TrendingUp className="h-3.5 w-3.5" /> Spotlight Library
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Trending Case Studies
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-mist-200 sm:text-base">
            Spotlight on the PM teardowns, consulting unit-economics breakdowns,
            and national case competition problems MANIT students are solving
            right now.
          </p>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All Cases" },
                { id: "pm", label: "Product Management" },
                { id: "consulting", label: "Consulting" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTrackFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  trackFilter === tab.id
                    ? "bg-gold-500 text-plum-950"
                    : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {tab.label}
              </button>
            ))}

            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              className="rounded-full border border-white/25 bg-plum-900/80 px-3.5 py-1.5 text-xs font-semibold text-white focus:border-gold-400 focus:outline-none"
              aria-label="Filter by industry"
            >
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Featured Spotlight */}
        <section className="grid overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-card md:grid-cols-12 dark:border-plum-800 dark:bg-[#1b0b1a]">
          <div className="bg-plum-hero flex flex-col justify-between gap-6 p-6 text-white md:col-span-5">
            <div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-500 px-3 py-1 text-[11px] font-bold text-plum-950">
                <Sparkles className="h-3.5 w-3.5" /> Featured •{" "}
                {featuredCase.track === "pm" ? "PM" : "Consulting"}
              </span>
              <p className="mt-4 text-xs font-semibold text-gold-300">
                {featuredCase.company} • {featuredCase.industry}
              </p>
              <p className="mt-1 font-display text-lg font-bold leading-snug text-white">
                {featuredCase.frameworkUsed}
              </p>
              <ul className="mt-4 space-y-2 border-t border-white/15 pt-4 text-xs text-mist-200">
                {featuredCase.keyTakeaways.map((kt) => (
                  <li key={kt} className="leading-relaxed">
                    • {kt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {featuredCase.contextMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/15 bg-white/10 p-2.5"
                >
                  <p className="text-[10px] text-mist-300">{m.label}</p>
                  <p className="font-display text-sm font-bold text-gold-300">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-plum-700 dark:text-gold-400">
                Difficulty: {featuredCase.level} • {featuredCase.readTime}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-plum-900 dark:text-white">
                {featuredCase.title}
              </h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-mist-300">
                {featuredCase.problemStatement}
              </p>
              <p className="mt-3 text-xs font-semibold text-plum-800 dark:text-gold-300">
                Framework: {featuredCase.frameworkUsed}
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setActiveCase(featuredCase)}
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-2.5 text-xs font-bold text-plum-950 transition hover:bg-gold-400"
              >
                Solve This Case <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Trending Now Grid */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-plum-900 dark:text-white">
              Trending Now ({filteredCases.length})
            </h2>
            {monthFilter !== "All Months" && (
              <button
                type="button"
                onClick={() => setMonthFilter("All Months")}
                className="text-xs font-bold text-plum-800 underline dark:text-gold-400"
              >
                Clear month filter ({monthFilter})
              </button>
            )}
          </div>

          {filteredCases.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-mist-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-plum-800 dark:bg-[#1b0b1a]">
              No case studies match your selected filters. Try resetting track,
              industry, or archive month.
            </div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCases.map((c) => (
                <article
                  key={c.id}
                  onClick={() => setActiveCase(c)}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-card transition hover:-translate-y-1 hover:border-gold-500 hover:shadow-card-hover dark:border-plum-800 dark:bg-[#1b0b1a]"
                >
                  <div>
                    <div
                      className={`h-28 p-4 text-white ${
                        c.track === "pm" ? "bg-pm-hero" : "bg-consulting-hero"
                      } flex flex-col justify-between`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="rounded-full bg-white/15 px-2.5 py-0.5">
                          {c.track === "pm" ? "PM" : "Consulting"}
                        </span>
                        <span className="text-gold-300">{c.month}</span>
                      </div>
                      <p className="text-xs font-semibold text-mist-100">
                        {c.company} • {c.industry}
                      </p>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-base font-bold text-plum-900 group-hover:text-plum-700 dark:text-white dark:group-hover:text-gold-400">
                        {c.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-mist-300">
                        {c.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-mist-200 px-5 py-3 text-xs dark:border-plum-800">
                    <span className="text-slate-500 dark:text-mist-400">
                      {c.level} • {c.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-plum-800 dark:text-gold-400">
                      Read case <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Discussion Prompt & Archive */}
        <section
          id="submit-solution"
          className="grid scroll-mt-20 gap-6 lg:grid-cols-12"
        >
          <div className="rounded-2xl border border-mist-300 bg-white p-6 shadow-card lg:col-span-7 dark:border-plum-800 dark:bg-[#1b0b1a]">
            <div className="flex items-center gap-2">
              <MessageSquarePlus className="h-5 w-5 text-gold-500" />
              <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                Discussion Prompt — Submit Your Approach
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-mist-300">
              How would you solve this month&apos;s featured case? Share your
              structured approach to get peer &amp; senior feedback.
            </p>

            <form onSubmit={handleSubmitApproach} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your Name"
                  className="rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
                />
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  aria-label="Select Branch"
                  className="rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
                >
                  {MANIT_BRANCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  aria-label="Select Year"
                  className="rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
                >
                  {MANIT_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={submitCaseId}
                onChange={(e) => setSubmitCaseId(e.target.value)}
                className="w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
              >
                {ALL_CASE_STUDIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>

              <textarea
                required
                rows={3}
                value={approach}
                onChange={(e) => setApproach(e.target.value)}
                placeholder="Summarize your key hypothesis, framework, and quantified recommendation..."
                className="w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
              />

              <input
                value={deckUrl}
                onChange={(e) => setDeckUrl(e.target.value)}
                placeholder="Optional: Google Slides / Drive Deck Link"
                className="w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
              />

              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-plum-800 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-plum-700 disabled:opacity-60 dark:bg-gold-500 dark:text-plum-950"
              >
                {submitting ? "Saving..." : "Submit Solution"}
              </button>
            </form>

            {/* Recent Submissions */}
            <div className="mt-6 space-y-2.5 border-t border-mist-200 pt-4 dark:border-plum-800">
              <p className="text-xs font-bold uppercase tracking-wider text-plum-700 dark:text-gold-400">
                Recent Peer Approaches ({submissions.length})
              </p>
              {submissions.slice(0, 4).map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-xl border border-mist-200 bg-mist-50 p-3 text-xs dark:border-plum-800 dark:bg-plum-900/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-plum-900 dark:text-white">
                      {sub.author}{" "}
                      <span className="font-normal text-slate-500 dark:text-mist-300">
                        ({sub.branch} • {sub.year})
                      </span>
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {sub.createdAt.includes("T")
                        ? new Date(sub.createdAt).toLocaleDateString()
                        : sub.createdAt}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-semibold text-gold-600 dark:text-gold-400">
                    {sub.caseTitle}
                  </p>
                  <p className="mt-1 text-slate-700 dark:text-mist-200">
                    {sub.approach}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Archive by Month */}
          <div className="h-fit rounded-2xl border border-mist-300 bg-white p-6 shadow-card lg:col-span-5 dark:border-plum-800 dark:bg-[#1b0b1a]">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-plum-800 dark:text-gold-400" />
              <h2 className="font-display text-xl font-bold text-plum-900 dark:text-white">
                Case Archive
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-mist-300">
              Browse past spotlight case studies by month.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {ARCHIVE_MONTHS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonthFilter(m)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    monthFilter === m
                      ? "bg-plum-800 text-gold-300 dark:bg-gold-500 dark:text-plum-950"
                      : "border border-mist-300 bg-mist-50 text-plum-800 hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900/50 dark:text-mist-200"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
