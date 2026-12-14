"use client";

import React from "react";
import { TrackPageView } from "@/components/TrackPageView";
import {
  PM_CHEAT_SHEET,
  PM_EVENTS,
  PM_QUIZ,
  PM_ROADMAP,
} from "@/lib/pm-data";
import { ALL_CASE_STUDIES } from "@/lib/home-trending-data";

export default function ProductManagementPage() {
  const pmCases = ALL_CASE_STUDIES.filter((c) => c.track === "pm").slice(0, 3);

  return (
    <TrackPageView
      track="pm"
      title="Product Management"
      subtitle="Learn to build products people love: from user discovery and PRDs to metrics, prioritization, and APM interview readiness."
      roadmap={PM_ROADMAP}
      cases={pmCases}
      events={PM_EVENTS}
      cheatSheet={PM_CHEAT_SHEET}
      quiz={PM_QUIZ}
    />
  );
}
