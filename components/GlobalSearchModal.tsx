"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Layers, Search, Sparkles, X } from "lucide-react";
import { usePortal } from "@/lib/portal-context";
import { ALL_CASE_STUDIES } from "@/lib/home-trending-data";
import { PM_CHEAT_SHEET, PM_ROADMAP } from "@/lib/pm-data";
import { CONSULTING_CHEAT_SHEET, CONSULTING_ROADMAP } from "@/lib/consulting-data";

export function GlobalSearchModal() {
  const { searchOpen, setSearchOpen, setActiveCase, askAiWithPrompt } =
    usePortal();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cases = ALL_CASE_STUDIES.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.track.toLowerCase().includes(q)
    ).slice(0, 4);

    const modules = [
      ...PM_ROADMAP.flatMap((tier) =>
        tier.modules.map((m) => ({
          ...m,
          level: tier.level,
          track: "PM" as const,
        }))
      ),
      ...CONSULTING_ROADMAP.flatMap((tier) =>
        tier.modules.map((m) => ({
          ...m,
          level: tier.level,
          track: "Consulting" as const,
        }))
      ),
    ]
      .filter(
        (m) =>
          !q ||
          m.title.toLowerCase().includes(q) ||
          m.summary.toLowerCase().includes(q)
      )
      .slice(0, 4);

    const terms = [
      ...PM_CHEAT_SHEET.map((t) => ({ ...t, track: "PM" as const })),
      ...CONSULTING_CHEAT_SHEET.map((t) => ({
        ...t,
        track: "Consulting" as const,
      })),
    ]
      .filter(
        (t) =>
          !q ||
          t.term.toLowerCase().includes(q) ||
          t.shortDef.toLowerCase().includes(q)
      )
      .slice(0, 4);

    return { cases, modules, terms };
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-plum-950/70 p-4 pt-16 backdrop-blur-sm"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-2xl dark:border-plum-700 dark:bg-[#190918]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-mist-200 px-4 py-3.5 dark:border-plum-800">
          <Search className="h-5 w-5 text-plum-600 dark:text-gold-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case studies, roadmap modules, MECE, RICE, Zepto..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-mist-100 hover:text-slate-700 dark:hover:bg-plum-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[68vh] space-y-5 overflow-y-auto p-4">
          {/* Case Studies */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-plum-600 dark:text-gold-400">
              Case Studies &amp; Teardowns
            </p>
            {results.cases.length === 0 ? (
              <p className="text-xs text-slate-500">No matching case studies.</p>
            ) : (
              <div className="space-y-1.5">
                {results.cases.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setActiveCase(c);
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-transparent px-3 py-2 text-left transition hover:border-mist-300 hover:bg-mist-50 dark:hover:border-plum-700 dark:hover:bg-plum-900/50"
                  >
                    <div>
                      <p className="text-sm font-semibold text-plum-900 dark:text-white">
                        {c.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-mist-300">
                        {c.track === "pm" ? "PM" : "Consulting"} • {c.level} •{" "}
                        {c.industry}
                      </p>
                    </div>
                    <span className="rounded-lg bg-gold-500/20 px-2 py-0.5 text-[11px] font-bold text-plum-900 dark:text-gold-300">
                      Open Case
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Roadmap Modules */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-plum-600 dark:text-gold-400">
              Roadmap Modules
            </p>
            {results.modules.length === 0 ? (
              <p className="text-xs text-slate-500">No matching modules.</p>
            ) : (
              <div className="space-y-1.5">
                {results.modules.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(
                        m.track === "PM" ? "/pm#roadmap" : "/consulting#roadmap"
                      );
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-transparent px-3 py-2 text-left transition hover:border-mist-300 hover:bg-mist-50 dark:hover:border-plum-700 dark:hover:bg-plum-900/50"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Layers className="h-4 w-4 shrink-0 text-plum-700 dark:text-gold-400" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-800 dark:text-white">
                          {m.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-mist-300">
                          {m.track} • {m.level} • {m.duration}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Keywords */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-plum-600 dark:text-gold-400">
              Cheat Sheet Terms
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {results.terms.map((t) => (
                <button
                  key={`${t.track}-${t.term}`}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    router.push(
                      t.track === "PM" ? "/pm#cheat-sheet" : "/consulting#cheat-sheet"
                    );
                  }}
                  className="rounded-xl border border-mist-200 bg-mist-50 p-2.5 text-left transition hover:border-plum-400 dark:border-plum-800 dark:bg-plum-900/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-plum-900 dark:text-gold-300">
                      {t.term}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-mist-300">
                      {t.track}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-600 dark:text-mist-200">
                    {t.shortDef}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {query.trim().length > 1 && (
            <button
              type="button"
              onClick={() => {
                const q = query.trim();
                setSearchOpen(false);
                askAiWithPrompt(q);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-plum-800 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950"
            >
              <Sparkles className="h-4 w-4 text-gold-400 dark:text-plum-900" />
              Ask ProdCon AI Mentor about &ldquo;{query.trim()}&rdquo;
            </button>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-mist-200 bg-mist-50 px-4 py-2 text-[11px] text-slate-500 dark:border-plum-800 dark:bg-plum-950 dark:text-mist-400">
          <span className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" /> Searching roadmaps, cases &amp;
            cheat sheets
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
