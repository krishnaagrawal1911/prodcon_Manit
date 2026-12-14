"use client";

import React from "react";
import { TrackPageView } from "@/components/TrackPageView";
import {
  CONSULTING_CHEAT_SHEET,
  CONSULTING_EVENTS,
  CONSULTING_QUIZ,
  CONSULTING_ROADMAP,
} from "@/lib/consulting-data";
import { ALL_CASE_STUDIES } from "@/lib/home-trending-data";

export default function ConsultingPage() {
  const consultingCases = ALL_CASE_STUDIES.filter(
    (c) => c.track === "consulting"
  ).slice(0, 3);

  return (
    <TrackPageView
      track="consulting"
      title="Consulting"
      subtitle="Structure ambiguous problems, crack profitability and market-entry cases, ace guesstimates, and think like a strategy consultant."
      roadmap={CONSULTING_ROADMAP}
      cases={consultingCases}
      events={CONSULTING_EVENTS}
      cheatSheet={CONSULTING_CHEAT_SHEET}
      quiz={CONSULTING_QUIZ}
    />
  );
}
