"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CaseStudy, ClubEvent } from "./types";
import type {
  CaseSolutionSubmission,
  ClubApplication,
  EventRegistration,
} from "./storage-types";

interface PortalContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  aiOpen: boolean;
  setAiOpen: (open: boolean) => void;
  aiInitialPrompt: string | null;
  askAiWithPrompt: (prompt: string) => void;
  joinOpen: boolean;
  setJoinOpen: (open: boolean) => void;
  activeCase: CaseStudy | null;
  setActiveCase: (c: CaseStudy | null) => void;
  activeEvent: ClubEvent | null;
  setActiveEvent: (e: ClubEvent | null) => void;
  completedModuleIds: string[];
  toggleModuleComplete: (moduleId: string) => void;
  registeredEventIds: string[];
  clubApplications: ClubApplication[];
  eventRegistrations: EventRegistration[];
  submissions: CaseSolutionSubmission[];
  submitClubApplication: (
    app: Omit<ClubApplication, "id" | "createdAt">
  ) => Promise<boolean>;
  submitEventRegistration: (
    reg: Omit<EventRegistration, "id" | "createdAt">
  ) => Promise<boolean>;
  addSubmission: (
    sub: Omit<CaseSolutionSubmission, "id" | "createdAt">
  ) => Promise<boolean>;
  refreshSubmissions: () => Promise<void>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [searchOpen, setSearchOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | null>(null);
  const [joinOpen, setJoinOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeEvent, setActiveEvent] = useState<ClubEvent | null>(null);
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [clubApplications, setClubApplications] = useState<ClubApplication[]>([]);
  const [eventRegistrations, setEventRegistrations] = useState<EventRegistration[]>([]);
  const [submissions, setSubmissions] = useState<CaseSolutionSubmission[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const refreshSubmissions = async () => {
    try {
      const res = await fetch("/api/submissions", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setClubApplications(data.clubApplications || []);
      setEventRegistrations(data.eventRegistrations || []);
      setSubmissions(data.caseSolutions || []);
      if (Array.isArray(data.eventRegistrations)) {
        setRegisteredEventIds((prev) => {
          const fromServer = (data.eventRegistrations as EventRegistration[]).map(
            (r) => r.eventId
          );
          return Array.from(new Set([...prev, ...fromServer]));
        });
      }
    } catch {
      // Ignore fetch errors during mount
    }
  };

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("prodcon_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }
      const savedModules = localStorage.getItem("prodcon_completed_modules");
      if (savedModules) setCompletedModuleIds(JSON.parse(savedModules));

      const savedEvents = localStorage.getItem("prodcon_registered_events");
      if (savedEvents) setRegisteredEventIds(JSON.parse(savedEvents));
    } catch {
      // Ignore storage parsing errors
    }
    refreshSubmissions();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 3800);
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("prodcon_theme", next);
    } catch {
      // ignore
    }
  };

  const askAiWithPrompt = (prompt: string) => {
    setAiInitialPrompt(prompt);
    setAiOpen(true);
  };

  const toggleModuleComplete = (moduleId: string) => {
    setCompletedModuleIds((prev) => {
      const next = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      try {
        localStorage.setItem("prodcon_completed_modules", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const postToDb = async (
    type: "club" | "event" | "case",
    data: Record<string, unknown>
  ): Promise<boolean> => {
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, data }),
      });
      if (!res.ok) return false;
      await refreshSubmissions();
      return true;
    } catch {
      return false;
    }
  };

  const submitClubApplication = async (
    app: Omit<ClubApplication, "id" | "createdAt">
  ) => {
    return postToDb("club", app);
  };

  const submitEventRegistration = async (
    reg: Omit<EventRegistration, "id" | "createdAt">
  ) => {
    const ok = await postToDb("event", reg);
    if (ok) {
      setRegisteredEventIds((prev) => {
        if (prev.includes(reg.eventId)) return prev;
        const next = [...prev, reg.eventId];
        try {
          localStorage.setItem("prodcon_registered_events", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
    return ok;
  };

  const addSubmission = async (
    sub: Omit<CaseSolutionSubmission, "id" | "createdAt">
  ) => {
    return postToDb("case", sub);
  };

  return (
    <PortalContext.Provider
      value={{
        theme,
        toggleTheme,
        searchOpen,
        setSearchOpen,
        aiOpen,
        setAiOpen,
        aiInitialPrompt,
        askAiWithPrompt,
        joinOpen,
        setJoinOpen,
        activeCase,
        setActiveCase,
        activeEvent,
        setActiveEvent,
        completedModuleIds,
        toggleModuleComplete,
        registeredEventIds,
        clubApplications,
        eventRegistrations,
        submissions,
        submitClubApplication,
        submitEventRegistration,
        addSubmission,
        refreshSubmissions,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 max-w-sm rounded-xl border border-gold-400/50 bg-plum-800 px-4 py-3 text-sm font-medium text-white shadow-xl">
          {toastMessage}
        </div>
      )}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal must be used inside PortalProvider");
  return ctx;
}
