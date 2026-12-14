"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { usePortal } from "@/lib/portal-context";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pm", label: "Product Management" },
  { href: "/consulting", label: "Consulting" },
  { href: "/trending", label: "Trending Cases" },
  { href: "/events", label: "Events" },
  { href: "/resources", label: "Resources" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, setSearchOpen, setAiOpen, setJoinOpen } =
    usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-mist-300/90 bg-white/90 backdrop-blur-md dark:border-plum-800/70 dark:bg-[#170816]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/50 bg-plum-800 font-display text-sm font-bold tracking-tight text-gold-400 shadow-sm">
            PC
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-bold tracking-tight text-plum-900 dark:text-white">
                ProdCon
              </span>
              <span className="rounded bg-plum-800 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-400 dark:bg-gold-500 dark:text-plum-950">
                MANIT
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-mist-500 dark:text-mist-300 xl:block">
              Product &amp; Consulting Society • NIT Bhopal
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-semibold transition-colors xl:px-2.5 xl:text-sm ${
                  active
                    ? "bg-plum-800/10 text-plum-800 dark:bg-gold-500/15 dark:text-gold-400"
                    : "text-slate-600 hover:bg-mist-100 hover:text-plum-800 dark:text-mist-200 dark:hover:bg-plum-800/40 dark:hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-gold-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-mist-300 bg-mist-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-plum-400 hover:text-plum-800 dark:border-plum-700 dark:bg-plum-900/60 dark:text-mist-200 dark:hover:border-gold-500"
            aria-label="Search cases, guides, and Drive resources"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden md:inline xl:hidden">Search...</span>
            <span className="hidden xl:inline">Search cases, guides...</span>
            <kbd className="hidden rounded border border-mist-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-plum-700 dark:bg-plum-950 dark:text-mist-300 xl:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setAiOpen(true)}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border border-gold-500/60 bg-gold-500/15 px-3 py-1.5 text-xs font-bold text-plum-900 transition hover:bg-gold-500/25 dark:text-gold-300 sm:inline-flex"
          >
            <Bot className="h-3.5 w-3.5 shrink-0 text-gold-600 dark:text-gold-400" />
            Ask AI
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-mist-300 bg-mist-50 text-plum-800 transition hover:bg-mist-100 dark:border-plum-700 dark:bg-plum-900/60 dark:text-gold-400 dark:hover:bg-plum-800"
            aria-label="Toggle light or dark theme"
            title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setJoinOpen(true)}
            className="hidden whitespace-nowrap rounded-xl bg-plum-800 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-plum-700 dark:bg-gold-500 dark:text-plum-950 dark:hover:bg-gold-400 sm:inline-flex"
          >
            Join the Club
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-mist-300 bg-mist-50 text-plum-900 dark:border-plum-700 dark:bg-plum-900 dark:text-white lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-mist-300 bg-white px-4 py-3 dark:border-plum-800 dark:bg-[#1a0a19] lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                    active
                      ? "bg-plum-800 text-white dark:bg-gold-500 dark:text-plum-950"
                      : "text-slate-700 hover:bg-mist-100 dark:text-mist-200 dark:hover:bg-plum-800/40"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-2 flex gap-2 border-t border-mist-200 pt-2 dark:border-plum-800">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAiOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gold-500 bg-gold-500/15 py-2 text-xs font-bold text-plum-900 dark:text-gold-300"
              >
                <Bot className="h-3.5 w-3.5" />
                Ask ProdCon AI
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setJoinOpen(true);
                }}
                className="flex-1 rounded-lg bg-plum-800 py-2 text-xs font-bold text-white dark:bg-gold-500 dark:text-plum-950"
              >
                Join the Club
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
