"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarOff, MessageSquare, Sparkles } from "lucide-react";
import { usePortal } from "@/lib/portal-context";

export default function EventsPage() {
  const { setQueryOpen } = usePortal();

  return (
    <div className="pb-16">
      <section className="bg-plum-hero border-b border-plum-700/60 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
            <Sparkles className="h-3.5 w-3.5" /> ProdCon MANIT Calendar
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Events &amp; Workshops
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-mist-200 sm:text-base">
            Official hub for upcoming ProdCon MANIT workshops, speaker
            sessions, teardowns, and case sprints.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-dashed border-mist-400 bg-white p-10 text-center shadow-card dark:border-plum-700 dark:bg-[#1b0b1a]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-plum-800/10 text-plum-800 dark:bg-gold-500/20 dark:text-gold-400">
            <CalendarOff className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-plum-900 dark:text-white">
            No Events Scheduled Right Now
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-mist-300">
            This section is currently empty while our team plans the next lineup
            of MANIT Bhopal sessions. Have a workshop suggestion? Send us a
            query!
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setQueryOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-2.5 text-xs font-bold text-plum-950 transition hover:bg-gold-400"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Send Query
            </button>
            <Link
              href="/pm"
              className="inline-flex items-center gap-1.5 rounded-xl border border-mist-300 bg-mist-50 px-4 py-2.5 text-xs font-bold text-plum-900 transition hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
            >
              Explore PM Roadmap <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/consulting"
              className="inline-flex items-center gap-1.5 rounded-xl border border-mist-300 bg-mist-50 px-4 py-2.5 text-xs font-bold text-plum-900 transition hover:border-gold-500 dark:border-plum-700 dark:bg-plum-900/50 dark:text-white"
            >
              Explore Consulting <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
