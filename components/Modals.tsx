"use client";

import React, { useState } from "react";
import {
  Bot,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
  X,
} from "lucide-react";
import { usePortal } from "@/lib/portal-context";
import { getDriveResourcesByIds } from "@/lib/drive-resources";
import { MANIT_BRANCHES, MANIT_YEARS } from "@/lib/storage-types";

export function CaseStudyModal() {
  const { activeCase, setActiveCase, askAiWithPrompt } = usePortal();
  if (!activeCase) return null;

  const attachedFiles = getDriveResourcesByIds(activeCase.driveResourceIds);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeCase.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/70 p-4 backdrop-blur-sm"
      onClick={() => setActiveCase(null)}
    >
      <div
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-mist-300 bg-white shadow-2xl dark:border-plum-700 dark:bg-[#190918]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-plum-hero px-6 py-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-plum-950">
                  {activeCase.badge}
                </span>
                <span className="rounded-full border border-white/25 px-2.5 py-0.5 text-mist-100">
                  {activeCase.level}
                </span>
                <span className="text-mist-300">
                  {activeCase.industry} • {activeCase.readTime}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold leading-snug">
                {activeCase.title}
              </h2>
              <p className="mt-1.5 text-sm text-mist-200">
                {activeCase.subtitle}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close case study modal"
              onClick={() => setActiveCase(null)}
              className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {activeCase.contextMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/15 bg-white/10 px-3 py-2"
              >
                <p className="text-[11px] text-mist-300">{m.label}</p>
                <p className="font-display text-base font-bold text-gold-300">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 p-6">
          <div className="rounded-xl border border-mist-200 bg-mist-50 p-4 dark:border-plum-800 dark:bg-plum-900/40">
            <p className="text-xs font-bold uppercase tracking-wider text-plum-700 dark:text-gold-400">
              Problem Statement
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-mist-100">
              {activeCase.problemStatement}
            </p>
            <p className="mt-2 text-xs font-semibold text-plum-800 dark:text-gold-300">
              Framework: {activeCase.frameworkUsed}
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-plum-900 dark:text-white">
              Structured Solution Walkthrough
            </h3>
            <div className="mt-3 space-y-3">
              {activeCase.walkthroughSteps.map((step) => (
                <div
                  key={step.stepTitle}
                  className="rounded-xl border border-mist-200 p-4 dark:border-plum-800 dark:bg-plum-900/20"
                >
                  <p className="text-sm font-bold text-plum-800 dark:text-gold-400">
                    {step.stepTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-mist-200">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-plum-900 dark:text-white">
              Key Takeaways
            </h3>
            <ul className="mt-2 space-y-1.5">
              {activeCase.keyTakeaways.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2 text-sm text-slate-700 dark:text-mist-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {attachedFiles.length > 0 && (
            <div>
              <h3 className="font-display text-base font-bold text-plum-900 dark:text-white">
                Reference Decks in ProdCon Drive
              </h3>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {attachedFiles.map((file) => (
                  <a
                    key={file.id}
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-mist-300 bg-mist-50 px-3.5 py-2.5 text-xs font-semibold text-plum-900 transition hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900/40 dark:text-white"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FileText className="h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" />
                      <span className="truncate">{file.name}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-mist-200 pt-4 dark:border-plum-800">
            <button
              type="button"
              onClick={() => {
                const prompt = `Walk me through how to solve the "${activeCase.title}" case step by step.`;
                setActiveCase(null);
                askAiWithPrompt(prompt);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-plum-950 transition hover:bg-gold-400"
            >
              <Bot className="h-4 w-4" />
              Practice with AI Mentor
            </button>
            <button
              type="button"
              onClick={() => setActiveCase(null)}
              className="rounded-xl border border-mist-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-mist-100 dark:border-plum-700 dark:text-mist-200 dark:hover:bg-plum-800"
            >
              Close Walkthrough
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventRegisterModal() {
  const { activeEvent, setActiveEvent, submitEventRegistration, showToast } =
    usePortal();
  const [name, setName] = useState("");
  const [scholarNo, setScholarNo] = useState("");
  const [branch, setBranch] = useState(MANIT_BRANCHES[0]);
  const [year, setYear] = useState(MANIT_YEARS[1]);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!activeEvent) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = await submitEventRegistration({
      eventId: activeEvent.id,
      eventTitle: activeEvent.title,
      name,
      scholarNo,
      branch,
      year,
      email,
    });
    setSubmitting(false);
    if (ok) {
      showToast(`Saved registration for "${activeEvent.title}"!`);
      setName("");
      setScholarNo("");
      setEmail("");
      setActiveEvent(null);
    } else {
      showToast("Failed to save registration. Please check all fields.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Register for ${activeEvent.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/70 p-4 backdrop-blur-sm"
      onClick={() => setActiveEvent(null)}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-2xl dark:border-plum-700 dark:bg-[#190918]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-plum-hero px-5 py-4 text-white">
          <div className="flex items-start justify-between">
            <div>
              <span className="rounded bg-gold-500 px-2 py-0.5 text-[10px] font-bold uppercase text-plum-950">
                {activeEvent.category}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold">
                {activeEvent.title}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-xs text-mist-200">
                <Calendar className="h-3.5 w-3.5 text-gold-400" />
                {activeEvent.day} {activeEvent.month} • {activeEvent.time}
              </p>
              <p className="mt-0.5 flex items-center gap-2 text-xs text-mist-300">
                <MapPin className="h-3.5 w-3.5 text-gold-400" />
                {activeEvent.venue}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close event registration modal"
              onClick={() => setActiveEvent(null)}
              className="rounded-lg p-1 text-white/80 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 p-5">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
              Full Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Rohan Sharma"
              className="mt-1 w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/60 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
                Branch
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="mt-1 w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/60 dark:text-white"
              >
                {MANIT_BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
                Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-1 w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-xs text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/60 dark:text-white"
              >
                {MANIT_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
                Scholar No.
              </label>
              <input
                required
                value={scholarNo}
                onChange={(e) => setScholarNo(e.target.value)}
                placeholder="e.g., 231120145"
                className="mt-1 w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/60 dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
                Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rohan@stu.manit.ac.in"
                className="mt-1 w-full rounded-xl border border-mist-300 bg-mist-50 px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-900/60 dark:text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-plum-800 py-2.5 text-sm font-bold text-white transition hover:bg-plum-700 disabled:opacity-60 dark:bg-gold-500 dark:text-plum-950 dark:hover:bg-gold-400"
          >
            {submitting ? "Saving Registration..." : "Confirm Registration"}
          </button>
        </form>
      </div>
    </div>
  );
}

export function JoinClubModal() {
  const { joinOpen, setJoinOpen, submitClubApplication, showToast } =
    usePortal();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scholarNo, setScholarNo] = useState("");
  const [branch, setBranch] = useState(MANIT_BRANCHES[0]);
  const [year, setYear] = useState(MANIT_YEARS[1]);
  const [track, setTrack] = useState("Both PM & Consulting");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!joinOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const ok = await submitClubApplication({
      name,
      email,
      scholarNo,
      branch,
      year,
      track,
      note,
    });
    setSubmitting(false);
    if (ok) {
      showToast(
        "Application saved! View all saved entries under Saved Data (/submissions)."
      );
      setName("");
      setEmail("");
      setScholarNo("");
      setNote("");
      setJoinOpen(false);
    } else {
      showToast("Could not save application. Please try again.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Join ProdCon MANIT"
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/70 p-4 backdrop-blur-sm"
      onClick={() => setJoinOpen(false)}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-mist-300 bg-white shadow-2xl dark:border-plum-700 dark:bg-[#190918]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-plum-hero flex items-center justify-between px-5 py-4 text-white">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-400">
              <Sparkles className="h-3.5 w-3.5" /> MANIT Bhopal
            </p>
            <h3 className="mt-1 font-display text-lg font-bold">
              Join ProdCon MANIT
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close join club modal"
            onClick={() => setJoinOpen(false)}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 p-5">
          {/* Section 1: Personal Details */}
          <div className="rounded-xl border border-mist-200 bg-mist-50/70 p-3.5 dark:border-plum-800 dark:bg-plum-900/30">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-plum-800 dark:text-gold-400">
              1. Student Details
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
                  Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 w-full rounded-xl border border-mist-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-950 dark:text-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
                  Scholar No.
                </label>
                <input
                  required
                  value={scholarNo}
                  onChange={(e) => setScholarNo(e.target.value)}
                  placeholder="e.g., 231120145"
                  className="mt-1 w-full rounded-xl border border-mist-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-950 dark:text-white"
                />
              </div>
            </div>
            <div className="mt-3">
              <label className="text-xs font-semibold text-slate-700 dark:text-mist-200">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@stu.manit.ac.in"
                className="mt-1 w-full rounded-xl border border-mist-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-950 dark:text-white"
              />
            </div>
          </div>

          {/* Section 2: Academic Branch (Separate) */}
          <div className="rounded-xl border border-mist-200 bg-mist-50/70 p-3.5 dark:border-plum-800 dark:bg-plum-900/30">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-plum-800 dark:text-gold-400">
              2. Branch / Department
            </p>
            <select
              required
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              aria-label="Select Branch"
              className="w-full rounded-xl border border-mist-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-950 dark:text-white"
            >
              {MANIT_BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Section 3: Academic Year (Separate) */}
          <div className="rounded-xl border border-mist-200 bg-mist-50/70 p-3.5 dark:border-plum-800 dark:bg-plum-900/30">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-plum-800 dark:text-gold-400">
              3. Year of Study
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {MANIT_YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYear(y)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    year === y
                      ? "border-gold-500 bg-plum-800 text-gold-300 dark:bg-gold-500 dark:text-plum-950"
                      : "border-mist-300 bg-white text-slate-700 hover:border-plum-400 dark:border-plum-700 dark:bg-plum-950 dark:text-mist-200"
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Track & Note */}
          <div className="rounded-xl border border-mist-200 bg-mist-50/70 p-3.5 dark:border-plum-800 dark:bg-plum-900/30">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-plum-800 dark:text-gold-400">
              4. Track Preference &amp; Motivation
            </p>
            <select
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              className="w-full rounded-xl border border-mist-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-950 dark:text-white"
            >
              <option>Both PM &amp; Consulting</option>
              <option>Product Management</option>
              <option>Strategy &amp; Management Consulting</option>
              <option>Design / Case Deck Operations</option>
            </select>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Why are you excited about ProdCon? (optional)"
              className="mt-2.5 w-full rounded-xl border border-mist-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-plum-600 focus:outline-none dark:border-plum-700 dark:bg-plum-950 dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-gold-500 py-2.5 text-sm font-bold text-plum-950 transition hover:bg-gold-400 disabled:opacity-60"
          >
            {submitting ? "Saving Application..." : "Submit Club Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
