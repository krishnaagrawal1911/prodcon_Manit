"use client";

import React from "react";
import { ImagePlus, Mail, MessageSquare, Sparkles } from "lucide-react";
import { usePortal } from "@/lib/portal-context";

export default function ContactUsPage() {
  const { setQueryOpen } = usePortal();

  return (
    <div className="pb-16">
      <section className="bg-plum-hero border-b border-plum-700/60 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-500/20 px-3 py-1 text-xs font-bold text-gold-300">
                <Sparkles className="h-3.5 w-3.5" /> PMC Ace
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Contact Us
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-mist-200 sm:text-base">
                Connect with the PMC Ace team. Have a question or collaboration
                idea? Reach out directly by email or send us a query anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQueryOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-plum-950 shadow-lg transition hover:bg-gold-400"
            >
              <MessageSquare className="h-4 w-4" />
              Send Query
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-8 px-4 pt-12 sm:px-6 lg:px-8">
        {/* Direct Email Contact Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              email: "prodconmanit@gmail.com",
              badge: "Official Email",
              title: "PMC Ace Support & Inquiries",
              badgeClass:
                "bg-gold-100 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300",
            },
            {
              email: "samriddhi.yadav7579@gmail.com",
              badge: "Direct Contact",
              title: "Team Contact",
              badgeClass:
                "bg-plum-100 text-plum-800 dark:bg-plum-800/60 dark:text-gold-300",
            },
            {
              email: "krishnaagra2056@gmail.com",
              badge: "Direct Contact",
              title: "Founder / Personal Email",
              badgeClass:
                "bg-plum-100 text-plum-800 dark:bg-plum-800/60 dark:text-gold-300",
            },
          ].map((contact) => (
            <a
              key={contact.email}
              href={`mailto:${contact.email}`}
              className="group rounded-2xl border border-mist-300 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-card-hover dark:border-plum-700 dark:bg-[#1b0b1a]"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${contact.badgeClass}`}
                >
                  <Mail className="h-3.5 w-3.5" /> {contact.badge}
                </span>
                <span className="shrink-0 text-xs font-semibold text-gold-600 transition group-hover:translate-x-0.5 dark:text-gold-400">
                  Send Email →
                </span>
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-plum-900 dark:text-white">
                {contact.title}
              </h2>
              <p className="mt-1 break-all text-sm font-semibold text-plum-700 dark:text-gold-300">
                {contact.email}
              </p>
            </a>
          ))}
        </div>

        <div className="rounded-2xl border border-dashed border-mist-400 bg-white p-10 text-center shadow-card dark:border-plum-700 dark:bg-[#1b0b1a]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-plum-800/10 text-plum-800 dark:bg-gold-500/20 dark:text-gold-400">
            <ImagePlus className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-plum-900 dark:text-white">
            Team &amp; Photos Coming Soon
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-mist-300">
            This section is currently empty — ready for PMC Ace&apos;s team
            photos and coordinator profiles.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-mist-300 bg-mist-50/70 text-xs font-medium text-slate-400 dark:border-plum-800 dark:bg-plum-900/20 dark:text-mist-400"
              >
                <ImagePlus className="mb-2 h-6 w-6 opacity-60" />
                Photo Slot {slot}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
