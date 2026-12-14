"use client";

import React, { useState } from "react";
import {
  CalendarCheck,
  Database,
  Download,
  RefreshCw,
  Trash2,
  UserPlus,
} from "lucide-react";
import { usePortal } from "@/lib/portal-context";

type TabType = "club" | "events" | "cases";

function toCsvCell(val: string | undefined) {
  const s = (val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export default function SubmissionsPage() {
  const {
    clubApplications,
    eventRegistrations,
    submissions,
    refreshSubmissions,
    setJoinOpen,
    showToast,
  } = usePortal();

  const [tab, setTab] = useState<TabType>("club");
  const [refreshing, setRefreshing] = useState(false);

  const handleDelete = async (type: TabType, id: string) => {
    try {
      const res = await fetch(
        `/api/submissions?type=${encodeURIComponent(type === "events" ? "event" : type === "cases" ? "case" : "club")}&id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        await refreshSubmissions();
        showToast("Record deleted from SQLite database.");
      }
    } catch {
      showToast("Failed to delete record.");
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshSubmissions();
    setRefreshing(false);
    showToast("Refreshed saved records from SQLite (data/prodcon.db)");
  };

  const handleExportCsv = () => {
    let headers: string[] = [];
    let rows: string[][] = [];
    let filename = "prodcon_data.csv";

    if (tab === "club") {
      headers = ["Name", "Scholar No", "Email", "Branch", "Year", "Track", "Note", "Created At"];
      rows = clubApplications.map((a) => [
        a.name,
        a.scholarNo,
        a.email,
        a.branch,
        a.year,
        a.track,
        a.note,
        a.createdAt,
      ]);
      filename = "prodcon_club_applications.csv";
    } else if (tab === "events") {
      headers = ["Event", "Name", "Scholar No", "Branch", "Year", "Email", "Created At"];
      rows = eventRegistrations.map((r) => [
        r.eventTitle,
        r.name,
        r.scholarNo,
        r.branch,
        r.year,
        r.email,
        r.createdAt,
      ]);
      filename = "prodcon_event_registrations.csv";
    } else {
      headers = ["Case", "Author", "Branch", "Year", "Approach", "Deck URL", "Created At"];
      rows = submissions.map((s) => [
        s.caseTitle,
        s.author,
        s.branch,
        s.year,
        s.approach,
        s.deckUrl || "",
        s.createdAt,
      ]);
      filename = "prodcon_case_solutions.csv";
    }

    const csv = [
      headers.map(toCsvCell).join(","),
      ...rows.map((r) => r.map(toCsvCell).join(",")),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename}`);
  };

  return (
    <div className="pb-14">
      <section className="bg-plum-hero border-b border-plum-700/60 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
                <Database className="h-3.5 w-3.5" /> SQLite Database •
                data/prodcon.db
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
                Saved Club Data &amp; Coordinator View
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-mist-200">
                Every Join-Club application, Workshop registration, and Case
                solution is stored in a real SQLite database (
                <code className="rounded bg-white/15 px-1.5 py-0.5 text-gold-300">
                  data/prodcon.db
                </code>
                ) with 3 normalized tables and one-click CSV export.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-plum-950 hover:bg-gold-400"
              >
                <Download className="h-3.5 w-3.5" />
                Export Current Tab CSV
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                id: "club",
                label: `Club Applications (${clubApplications.length})`,
                icon: UserPlus,
              },
              {
                id: "events",
                label: `Event Registrations (${eventRegistrations.length})`,
                icon: CalendarCheck,
              },
              {
                id: "cases",
                label: `Case Solutions (${submissions.length})`,
                icon: Database,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  tab === item.id
                    ? "bg-plum-800 text-gold-300 shadow-sm dark:bg-gold-500 dark:text-plum-950"
                    : "border border-mist-300 bg-white text-plum-800 hover:border-gold-500 dark:border-plum-700 dark:bg-[#1b0b1a] dark:text-mist-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Table Content */}
        <div className="overflow-hidden rounded-2xl border border-mist-300 bg-white shadow-card dark:border-plum-800 dark:bg-[#1b0b1a]">
          {tab === "club" && (
            <div className="p-5">
              {clubApplications.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-slate-600 dark:text-mist-300">
                    No club membership applications saved yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => setJoinOpen(true)}
                    className="mt-3 rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-plum-950"
                  >
                    Test Join the Club Form
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-mist-100 text-plum-900 dark:bg-plum-900 dark:text-gold-300">
                      <tr>
                        <th className="px-3 py-2.5 font-bold">Name</th>
                        <th className="px-3 py-2.5 font-bold">Scholar No.</th>
                        <th className="px-3 py-2.5 font-bold">Branch</th>
                        <th className="px-3 py-2.5 font-bold">Year</th>
                        <th className="px-3 py-2.5 font-bold">Track</th>
                        <th className="px-3 py-2.5 font-bold">Email</th>
                        <th className="px-3 py-2.5 font-bold">Note</th>
                        <th className="px-3 py-2.5 font-bold">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-mist-200 dark:divide-plum-800">
                      {clubApplications.map((app) => (
                        <tr key={app.id}>
                          <td className="px-3 py-3 font-bold text-plum-900 dark:text-white">
                            {app.name}
                          </td>
                          <td className="px-3 py-3">{app.scholarNo}</td>
                          <td className="px-3 py-3">{app.branch}</td>
                          <td className="px-3 py-3">{app.year}</td>
                          <td className="px-3 py-3 font-semibold text-plum-700 dark:text-gold-300">
                            {app.track}
                          </td>
                          <td className="px-3 py-3">{app.email}</td>
                          <td className="max-w-xs px-3 py-3 text-slate-600 dark:text-mist-300">
                            {app.note || "—"}
                          </td>
                          <td className="px-3 py-3">
                            <button
                              type="button"
                              onClick={() => handleDelete("club", app.id)}
                              className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                              aria-label={`Delete ${app.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "events" && (
            <div className="p-5">
              {eventRegistrations.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500 dark:text-mist-300">
                  No workshop registrations saved yet. Register for any event on
                  Home, PM, or Consulting pages!
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-mist-100 text-plum-900 dark:bg-plum-900 dark:text-gold-300">
                      <tr>
                        <th className="px-3 py-2.5 font-bold">Event</th>
                        <th className="px-3 py-2.5 font-bold">Name</th>
                        <th className="px-3 py-2.5 font-bold">Scholar No.</th>
                        <th className="px-3 py-2.5 font-bold">Branch</th>
                        <th className="px-3 py-2.5 font-bold">Year</th>
                        <th className="px-3 py-2.5 font-bold">Email</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-mist-200 dark:divide-plum-800">
                      {eventRegistrations.map((reg) => (
                        <tr key={reg.id}>
                          <td className="px-3 py-3 font-bold text-plum-900 dark:text-gold-300">
                            {reg.eventTitle}
                          </td>
                          <td className="px-3 py-3 font-semibold">{reg.name}</td>
                          <td className="px-3 py-3">{reg.scholarNo}</td>
                          <td className="px-3 py-3">{reg.branch}</td>
                          <td className="px-3 py-3">{reg.year}</td>
                          <td className="px-3 py-3">{reg.email}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "cases" && (
            <div className="p-5">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-mist-100 text-plum-900 dark:bg-plum-900 dark:text-gold-300">
                    <tr>
                      <th className="px-3 py-2.5 font-bold">Case Study</th>
                      <th className="px-3 py-2.5 font-bold">Author</th>
                      <th className="px-3 py-2.5 font-bold">Branch</th>
                      <th className="px-3 py-2.5 font-bold">Year</th>
                      <th className="px-3 py-2.5 font-bold">Approach</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-mist-200 dark:divide-plum-800">
                    {submissions.map((s) => (
                      <tr key={s.id}>
                        <td className="px-3 py-3 font-bold text-plum-900 dark:text-gold-300">
                          {s.caseTitle}
                        </td>
                        <td className="px-3 py-3 font-semibold">{s.author}</td>
                        <td className="px-3 py-3">{s.branch}</td>
                        <td className="px-3 py-3">{s.year}</td>
                        <td className="max-w-md px-3 py-3 text-slate-600 dark:text-mist-300">
                          {s.approach}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
