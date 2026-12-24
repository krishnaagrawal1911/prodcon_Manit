"use client";

import React from "react";
import Link from "next/link";
import { Bot, MessageSquare, Sparkles } from "lucide-react";
import { usePortal } from "@/lib/portal-context";

export function Footer() {
  const { setQueryOpen, setAiOpen } = usePortal();

  return (
    <footer className="mt-16 border-t border-plum-800/80 bg-[#21071e] text-mist-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Left Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logo.png`}
                alt="PMC Ace Logo"
                className="h-10 w-10 rounded-xl border border-gold-500/60 bg-mist-200 object-cover shadow-sm"
              />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  PMC Ace
                </h3>
                <p className="text-xs text-mist-300">
                  Learn • Practice • Crack Placements
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-mist-300">
              A private Product Management &amp; Consulting preparation hub.
              Empowering builders and problem-solvers through structured
              roadmaps, frameworks, and real-world case teardowns.
            </p>

          </div>

          {/* Middle Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-mist-200">
              <li>
                <Link href="/" className="transition hover:text-gold-400">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/pm" className="transition hover:text-gold-400">
                  PM Roadmap &amp; Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/consulting"
                  className="transition hover:text-gold-400"
                >
                  Consulting Frameworks &amp; Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/trending"
                  className="transition hover:text-gold-400"
                >
                  Trending Case Spotlight
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="transition hover:text-gold-400"
                >
                  Events &amp; Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="transition hover:text-gold-400"
                >
                  Resources Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-gold-400"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/submissions"
                  className="transition hover:text-gold-400"
                >
                  Saved Data &amp; Exports
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Actions */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Contribute &amp; Connect
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-mist-300">
              Have a question for PMC Ace or want to share a case study
              approach? Reach out below.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setQueryOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-plum-950 transition hover:bg-gold-400"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Send Query
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-plum-500 bg-plum-800/80 px-4 py-2 text-xs font-semibold text-white transition hover:border-gold-500"
              >
                Contact Us
              </Link>
              <Link
                href="/trending#submit-solution"
                className="inline-flex items-center gap-1.5 rounded-xl border border-plum-600 px-3.5 py-2 text-xs font-semibold text-mist-200 transition hover:border-gold-500 hover:text-gold-300"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                Submit Case
              </Link>
              <button
                type="button"
                onClick={() => setAiOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-plum-600 px-3.5 py-2 text-xs font-semibold text-mist-200 transition hover:border-gold-500 hover:text-gold-300"
              >
                <Bot className="h-3.5 w-3.5 text-gold-400" />
                Ask AI Mentor
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-plum-800/80 pt-6 pb-14 text-xs text-mist-400 sm:flex-row md:pb-2 md:pr-44">
          <p>
            © {new Date().getFullYear()} PMC Ace — Product Management &amp;
            Consulting.
          </p>
        </div>
      </div>
    </footer>
  );
}
