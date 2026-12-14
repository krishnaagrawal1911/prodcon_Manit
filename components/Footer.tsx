"use client";

import React from "react";
import Link from "next/link";
import { Bot, ExternalLink, FolderOpen, MapPin, Sparkles } from "lucide-react";
import { PRODCON_DRIVE_ROOT_URL } from "@/lib/drive-resources";
import { usePortal } from "@/lib/portal-context";

export function Footer() {
  const { setJoinOpen, setAiOpen } = usePortal();

  return (
    <footer className="mt-16 border-t border-plum-800/80 bg-[#21071e] text-mist-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Left Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/60 bg-plum-800 font-display text-sm font-bold text-gold-400">
                PC
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  ProdCon MANIT
                </h3>
                <p className="text-xs text-mist-300">
                  Learn • Practice • Crack Placements
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-mist-300">
              The Product Management &amp; Consulting Society of Maulana Azad
              National Institute of Technology (NIT Bhopal). Empowering student
              builders and problem-solvers through structured mentorship,
              casebooks, and real-world teardowns.
            </p>
            <div className="mt-4 flex items-start gap-2 text-xs text-mist-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span>
                MANIT Bhopal, Link Road Number 3, Near Kali Mata Mandir, Bhopal,
                Madhya Pradesh 462003
              </span>
            </div>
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
                  href="/resources"
                  className="transition hover:text-gold-400"
                >
                  Resources Hub &amp; Drive Vault
                </Link>
              </li>
              <li>
                <Link
                  href="/submissions"
                  className="transition hover:text-gold-400"
                >
                  Saved Club Data &amp; Exports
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
              Written a product teardown or won a national case competition?
              Submit your approach with ProdCon MANIT or explore our 97-file
              Drive library.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/trending#submit-solution"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 px-4 py-2 text-xs font-bold text-plum-950 transition hover:bg-gold-400"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Submit a Case Study
              </Link>
              <button
                type="button"
                onClick={() => setJoinOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-plum-500 bg-plum-800/80 px-4 py-2 text-xs font-semibold text-white transition hover:border-gold-500"
              >
                Join ProdCon
              </button>
              <button
                type="button"
                onClick={() => setAiOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-plum-600 px-3.5 py-2 text-xs font-semibold text-mist-200 transition hover:border-gold-500 hover:text-gold-300"
              >
                <Bot className="h-3.5 w-3.5 text-gold-400" />
                Ask AI Mentor
              </button>
              <a
                href={PRODCON_DRIVE_ROOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-plum-600 px-3.5 py-2 text-xs font-semibold text-mist-200 transition hover:border-gold-500 hover:text-gold-300"
              >
                <FolderOpen className="h-3.5 w-3.5 text-gold-400" />
                Drive Library
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-plum-800/80 pt-6 pb-14 text-xs text-mist-400 sm:flex-row md:pb-2 md:pr-44">
          <p>
            © {new Date().getFullYear()} ProdCon — Product Management &amp;
            Consulting Club, MANIT Bhopal.
          </p>
          <p>Built with #DDE3E8 • #3A0F34 • #EAA000</p>
        </div>
      </div>
    </footer>
  );
}
