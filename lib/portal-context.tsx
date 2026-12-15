"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CaseStudy, ClubEvent } from "./types";
import type {
  CaseSolutionSubmission,
  EventRegistration,
  QuerySubmission,
} from "./storage-types";

export interface AiPromptRequest {
  id: number;
  prompt: string;
}

interface PortalContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  aiOpen: boolean;
  setAiOpen: (open: boolean) => void;
  aiPromptRequest: AiPromptRequest | null;
  askAiWithPrompt: (prompt: string) => void;
  queryOpen: boolean;
  setQueryOpen: (open: boolean) => void;
  activeCase: CaseStudy | null;
  setActiveCase: (c: CaseStudy | null) => void;
  activeEvent: ClubEvent | null;
  setActiveEvent: (e: ClubEvent | null) => void;
  completedModuleIds: string[];
  toggleModuleComplete: (moduleId: string) => void;
  registeredEventIds: string[];
  queries: QuerySubmission[];
  eventRegistrations: EventRegistration[];
  submissions: CaseSolutionSubmission[];
  submitQuery: (
    q: Omit<QuerySubmission, "id" | "createdAt">
  ) => Promise<boolean>;
  submitEventRegistration: (
    reg: Omit<EventRegistration, "id" | "createdAt">
  ) => Promise<boolean>;
  addSubmission: (
    sub: Omit<CaseSolutionSubmission, "id" | "createdAt">
  ) => Promise<boolean>;
  deleteSubmission: (type: "query" | "event" | "case", id: string) => void;
  refreshSubmissions: () => Promise<void>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

const SEED_CASES: CaseSolutionSubmission[] = [
  {
    id: "sub-seed-1",
    caseId: "case-zepto-unit-economics",
    caseTitle: "Zepto: 10-Min Delivery Profitability & Tier-2/3 Expansion Strategy",
    author: "Aarav Verma",
    branch: "Computer Science & Engineering (CSE)",
    year: "3rd Year",
    approach:
      "Modeled dark-store payback by lifting AOV from ₹460 to ₹545 via private-label staples + 2-order apartment batching to drop rider payout by ₹11/order.",
    createdAt: "Seed Example",
  },
  {
    id: "sub-seed-2",
    caseId: "case-blinkit-discovery-retention",
    caseTitle: "BlinkIt Product Strategy: Fixing 45% Retention Plateau & AOV Gap",
    author: "Ananya Tiwari",
    branch: "Electronics & Communication (ECE)",
    year: "4th Year",
    approach:
      "Prioritized Hindi/English voice search + 1-tap biometric checkout to cut 40% search failure & 22% cart abandonment.",
    createdAt: "Seed Example",
  },
];

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [searchOpen, setSearchOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiPromptRequest, setAiPromptRequest] =
    useState<AiPromptRequest | null>(null);
  const [queryOpen, setQueryOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeEvent, setActiveEvent] = useState<ClubEvent | null>(null);
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([]);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const [queries, setQueries] = useState<QuerySubmission[]>([]);
  const [eventRegistrations, setEventRegistrations] = useState<
    EventRegistration[]
  >([]);
  const [submissions, setSubmissions] =
    useState<CaseSolutionSubmission[]>(SEED_CASES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadFromStorage = () => {
    try {
      const savedQueries = localStorage.getItem("pmc_ace_queries");
      if (savedQueries) setQueries(JSON.parse(savedQueries));

      const savedRegs = localStorage.getItem("pmc_ace_event_regs");
      if (savedRegs) setEventRegistrations(JSON.parse(savedRegs));

      const savedCases = localStorage.getItem("pmc_ace_case_solutions");
      if (savedCases) setSubmissions(JSON.parse(savedCases));
    } catch {
      // ignore
    }
  };

  const refreshSubmissions = async () => {
    loadFromStorage();
  };

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("pmc_ace_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }
      const savedModules = localStorage.getItem("pmc_ace_completed_modules");
      if (savedModules) setCompletedModuleIds(JSON.parse(savedModules));

      const savedEvents = localStorage.getItem("pmc_ace_registered_events");
      if (savedEvents) setRegisteredEventIds(JSON.parse(savedEvents));
    } catch {
      // Ignore storage parsing errors
    }
    loadFromStorage();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setQueryOpen(false);
        setActiveCase(null);
        setActiveEvent(null);
        setAiOpen(false);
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
      localStorage.setItem("pmc_ace_theme", next);
    } catch {
      // ignore
    }
  };

  const askAiWithPrompt = (prompt: string) => {
    setAiPromptRequest({ id: Date.now(), prompt });
    setAiOpen(true);
  };

  const toggleModuleComplete = (moduleId: string) => {
    setCompletedModuleIds((prev) => {
      const next = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      try {
        localStorage.setItem("pmc_ace_completed_modules", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const submitQuery = async (
    q: Omit<QuerySubmission, "id" | "createdAt">
  ): Promise<boolean> => {
    const entry: QuerySubmission = {
      ...q,
      id: `query-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setQueries((prev) => {
      const next = [entry, ...prev];
      try {
        localStorage.setItem("pmc_ace_queries", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    return true;
  };

  const submitEventRegistration = async (
    reg: Omit<EventRegistration, "id" | "createdAt">
  ): Promise<boolean> => {
    const entry: EventRegistration = {
      ...reg,
      id: `event-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setEventRegistrations((prev) => {
      const next = [entry, ...prev];
      try {
        localStorage.setItem("pmc_ace_event_regs", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setRegisteredEventIds((prev) => {
      if (prev.includes(reg.eventId)) return prev;
      const next = [...prev, reg.eventId];
      try {
        localStorage.setItem("pmc_ace_registered_events", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    return true;
  };

  const addSubmission = async (
    sub: Omit<CaseSolutionSubmission, "id" | "createdAt">
  ): Promise<boolean> => {
    const entry: CaseSolutionSubmission = {
      ...sub,
      id: `case-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setSubmissions((prev) => {
      const next = [entry, ...prev];
      try {
        localStorage.setItem("pmc_ace_case_solutions", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    return true;
  };

  const deleteSubmission = (type: "query" | "event" | "case", id: string) => {
    if (type === "query") {
      setQueries((prev) => {
        const next = prev.filter((item) => item.id !== id);
        try {
          localStorage.setItem("pmc_ace_queries", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    } else if (type === "event") {
      setEventRegistrations((prev) => {
        const next = prev.filter((item) => item.id !== id);
        try {
          localStorage.setItem("pmc_ace_event_regs", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    } else {
      setSubmissions((prev) => {
        const next = prev.filter((item) => item.id !== id);
        try {
          localStorage.setItem("pmc_ace_case_solutions", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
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
        aiPromptRequest,
        askAiWithPrompt,
        queryOpen,
        setQueryOpen,
        activeCase,
        setActiveCase,
        activeEvent,
        setActiveEvent,
        completedModuleIds,
        toggleModuleComplete,
        registeredEventIds,
        queries,
        eventRegistrations,
        submissions,
        submitQuery,
        submitEventRegistration,
        addSubmission,
        deleteSubmission,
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
