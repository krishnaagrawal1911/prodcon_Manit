export const PPT_SLIDE_TEMPLATES = [
  {
    slide: "01. Executive Summary (Answer-First)",
    purpose:
      "Lead with your governing recommendation ('So-What'), quantified ₹/$ or % impact, and 3 supporting MECE pillars.",
    tip: "Judges form an impression in 60 seconds—put the answer in the action title, never 'Overview'.",
  },
  {
    slide: "02. Market Scenario & Problem Framing",
    purpose:
      "Establish TAM/SAM/SOM, growth CAGR, baseline KPIs, and isolate the core bottleneck via primary/secondary data.",
    tip: "Pair macro market sizing with 3–4 sharp research stats (e.g., survey sample or funnel drop-off %).",
  },
  {
    slide: "03. User Personas & Segmentation",
    purpose:
      "Segment target customers (e.g., India 1 vs India 2, or Urban Families vs Gen Z) by behavior, pain points, and willingness to pay.",
    tip: "Tie each persona directly to one distinct product/GTM lever.",
  },
  {
    slide: "04. Solution Architecture & Prioritization",
    purpose:
      "Present prioritized initiatives using an Impact-vs-Effort or RICE matrix, showing wireframes/process flows and MVP vs Phase-2 scope.",
    tip: "Show why you rejected low-impact ideas—trade-off clarity signals strong product judgment.",
  },
  {
    slide: "05. Unit Economics & Financial Impact",
    purpose:
      "Model per-unit Contribution Margin, fixed vs variable costs, CAC/LTV, breakeven timeline, and 12–24 month ROI.",
    tip: "Highlight key sensitivities (e.g., AOV lift or capacity utilization) explicitly.",
  },
  {
    slide: "06. Risks, Guardrails & Implementation Roadmap",
    purpose:
      "Map Likelihood × Impact risks with concrete mitigations, guardrail metrics, and an owner-wise 90-day rollout plan.",
    tip: "Consultants never pitch an upside without addressing operational or regulatory risks.",
  },
];

export const GUESSTIMATE_BENCHMARKS = [
  { label: "India Population", value: "140 Cr (1.4B)", note: "30% Urban (~42 Cr) • 70% Rural (~98 Cr)" },
  { label: "India Age Split", value: "30 / 40 / 25 / 5%", note: "0–15 (30%) • 15–35 (40%) • 35–60 (25%) • 60+ (5%)" },
  { label: "Avg Household Size", value: "4 – 5 people", note: "~28–32 Cr households across India" },
  { label: "Income Tiers", value: "30 / 40 / 20 / 10%", note: "Low 30% • Lower-Mid 40% • Upper-Mid 20% • High 10%" },
  { label: "Metro Populations", value: "DEL 33.8M • BOM 21.7M", note: "BLR 14M • HYD 11.1M • MAA 12.1M • CCU 15.6M" },
  { label: "Digital Reach", value: "50% Smartphone • 77% Lit.", note: "~460M social users • ~100M OTT subscribers" },
  { label: "GDP Sector Split", value: "20 / 26 / 54%", note: "Agriculture 20% • Industry 26% • Services 54%" },
  { label: "HH Spend Split", value: "Food 25% • House 25%", note: "Edu 15% • Util 10% • Transp 10% • Save 10% • Misc 5%" },
];

export const GUESSTIMATE_EXAMPLES = [
  {
    title: "Demand-Side: License Plates in Maharashtra",
    approach: "Top-Down Household Segmentation",
    steps: [
      "Population of Maharashtra ≈ 120M ÷ 4 people/household = 30M households.",
      "Segment by Income: High (20% = 6M HH, 90% own vehicles × 1.5 avg) → 8.1M vehicles (or 3M/12M/15M split totaling 18.9M vehicles).",
      "Middle Income (40% = 12M HH, 50% own × 1 vehicle) → 6M+ vehicles; Low Income (50% of remaining, 30% own × 1) → ~4.5M–9M.",
      "Total ≈ 18.9M vehicles × 2 license plates per vehicle (front + back) = 37.8 Million license plates.",
    ],
  },
  {
    title: "Supply-Side: Daily Revenue of a New Delhi Fast-Food Outlet",
    approach: "Bottom-Up Capacity Bottleneck",
    steps: [
      "Focus on Dine-in capacity: 50 seats open 12 hours/day (11 AM – 11 PM).",
      "Average seat occupancy = 70%; average dwell time per group = 0.5 hours (30 mins).",
      "Daily customer turn = (50 seats × 70% × 12 hrs) / 0.5 hrs = 840 diners/day.",
      "840 diners × 2 items/person × ₹100 avg item price = ₹1,68,000 daily dine-in revenue.",
    ],
  },
  {
    title: "Campus Drill: Daily Quick-Commerce Orders in Bhopal",
    approach: "Urban Target Funnel",
    steps: [
      "Bhopal urban population ≈ 25 Lakh (2.5M) ÷ 4/household ≈ 6.25 Lakh households.",
      "Target middle/upper-middle + student hostel clusters (~35% addressable) ≈ 2.2 Lakh households.",
      "Quick-commerce active adoption (~25%) ≈ 55,000 households ordering ~2 times/week (~0.28 orders/day).",
      "Estimated demand ≈ 15,400 daily orders across Blinkit, Instamart & Zepto; sanity-check against ~12 dark stores × ~1,200 orders/store.",
    ],
  },
];

export const INDUSTRY_PRIMERS = [
  {
    sector: "Electric Vehicles (EV)",
    marketSize: "$8.03B (2023) → $23.38B (2024) → $117.78B by 2032 (22.4% CAGR)",
    valueChain: "Battery Material Imports (China/Chile/Australia) → Cell/Pack Assembly → OEM Mfg & Software → Charging Infra & Warranty",
    keyPlayers: "E2W (7.75L units): Ola (33%), TVS, Bajaj, Ather ($71M NIIF unicorn) • E3W (4.07L): Mahindra (60%), YC (7%) • E-Bus: PMI (32%), Olectra (23%)",
    driversAndRisks: "Drivers: $3.5B govt subsidies, 80M EV target by 2030, e-commerce last-mile fleet shift. Risks: High upfront cost, slow charging infra, global Li-ion supply dependency.",
  },
  {
    sector: "Fintech & Digital Payments",
    marketSize: "World-leading UPI real-time rails powered by India Stack PPP infrastructure",
    valueChain: "Sponsor Banks & NPCI Rails → Cloud Core & KYC/RegTech → Consumer/SME Apps (Payments, Lending, WealthTech, InsurTech)",
    keyPlayers: "Digital Payments/Wallets (Razorpay, PhonePe, Paytm), P2P/SME Lending, InsurTech, WealthTech robo-advisors, RegTech compliance",
    driversAndRisks: "Drivers: Cloud scalability, Open Banking APIs, smartphone penetration, strong VC capital. Risks: Cyber fraud trust deficit, zero-MDR pressure, stricter RBI rules.",
  },
  {
    sector: "Oil, Gas & Energy",
    marketSize: "3rd-largest oil consumer & 4th-largest refiner (248.9 MMT; doubling by 2030)",
    valueChain: "Onshore/Offshore Exploration → Production → Pipeline/Tanker Transport → Underground/Ground Storage → Refining & B2B/B2C Marketing",
    keyPlayers: "PSUs (ONGC, GAIL, Indian Oil), City Gas Distributors (MGL, Unison Enviro), Private Refineries (Reliance)",
    driversAndRisks: "Drivers: Primary demand doubling to 1,123 MTOE by 2040, 25% of global energy growth from India, 100% private FDI. Risks: High CapEx, renewable transition, geopolitical shocks.",
  },
  {
    sector: "Infrastructure & Construction",
    marketSize: "Global $13.57T (2023) → $23.92T (2032 @ 6.5% CAGR); India PPPs > ₹2.86 Lakh Cr ($38.5B)",
    valueChain: "Raw Material Procurement (Cement/Steel) → Site Prep & Civil Execution → Project Handover → Property/Asset Maintenance",
    keyPlayers: "Adani (ACC/Ambuja Cement acquisition), L&T (acquired Mindtree for construction tech), Smart Cities & Green Buildings ($394B)",
    driversAndRisks: "Drivers: +11% FY24-25 govt CapEx, rapid urbanization, AI/BIM project tech (+4.2% boost). Risks: Skilled labor shortage, supply delays, thin margins.",
  },
];

export const PRD_SECTIONS = [
  {
    step: "1. Problem & Context ('Why Now?')",
    detail:
      "Quantify user pain with data (drop-off %, support tickets, survey quotes) and connect to business strategy.",
  },
  {
    step: "2. Target Personas & Jobs-To-Be-Done",
    detail:
      "Define primary/secondary segments and JTBD: 'When [situation], I want to [motivation], so I can [expected outcome].'",
  },
  {
    step: "3. Goals, North Star & Guardrail Metrics",
    detail:
      "Pick 1 primary success metric (e.g., Checkout Conversion %) and 2 guardrails (e.g., App Crash Rate, Refund Rate).",
  },
  {
    step: "4. Explicit Non-Goals (Out of Scope)",
    detail:
      "List 3–4 tempting adjacent features intentionally excluded from v1 to protect sprint velocity.",
  },
  {
    step: "5. Functional Requirements & Edge Cases",
    detail:
      "Detail user stories, acceptance criteria, API/latency constraints, empty states, and payment failure fallbacks.",
  },
  {
    step: "6. Experimentation & GTM Rollout",
    detail:
      "Define A/B test cohorts (e.g., 10% → 50% → 100%), feature flags, and internal support training.",
  },
];

export const AI_PM_GUIDE = [
  {
    pillar: "3 Types of AI Product Managers",
    points: [
      "AI-Enabled PM: Uses AI tools daily to accelerate user research, PRD drafting, and analytics.",
      "Applied AI PM: Integrates foundation models (RAG, structured outputs, agents) into SaaS workflows (e.g., Notion AI, Copilot).",
      "Core AI PM: Builds foundation models, training datasets, inference infra, and model capabilities.",
    ],
  },
  {
    pillar: "4 Core Pillars: Valuable, Usable, Feasible, Viable",
    points: [
      "Valuable: Solve real JTBD (e.g., source citations so researchers trust LLM outputs; model comparisons).",
      "Usable: Handle non-deterministic outputs cleanly via confidence indicators, edit flows, and graceful fallbacks.",
      "Feasible: Balance RAG vs fine-tuning, latency budgets, data indexing, prompt security, and offline/online evals.",
      "Viable: Model token costs, GPU/API infrastructure spend, usage-based pricing tiers, and gross-margin guardrails.",
    ],
  },
];

export const FINANCE_MODULES = [
  {
    title: "Income Statement (P&L) — Period Performance",
    badge: "Statement 1",
    summary:
      "Covers a quarter or fiscal year on an accrual basis: starts at Revenue, deducts COGS and operating expenses to derive EBITDA and Net Income.",
    formulas: [
      "Gross Profit = Revenue − COGS (Gross Margin % = GP / Revenue)",
      "EBITDA = Operating Income + Depreciation + Amortization",
      "Net Income = EBT − Taxes (Accrual ≠ Cash!)",
    ],
  },
  {
    title: "Balance Sheet — Point-in-Time Snapshot",
    badge: "Statement 2",
    summary:
      "Assets = Liabilities + Shareholders' Equity, ordered by liquidity (<1 year Current vs >1 year Non-Current). Includes Goodwill & Unearned Revenue.",
    formulas: [
      "Working Capital = Current Assets − Current Liabilities",
      "Current Ratio = Current Assets / Current Liabilities",
      "ROE = Net Income / Shareholders' Equity",
    ],
  },
  {
    title: "Cash Flow Statement & Unit Economics",
    badge: "Statement 3 + SaaS",
    summary:
      "Undoes non-cash accrual rules across Operating, Investing, and Financing cash flows—explaining why profitable growing firms can still run dry on cash.",
    formulas: [
      "Free Cash Flow = Operating Cash Flow − CapEx",
      "LTV = (ARPU × Gross Margin %) / Monthly Churn Rate",
      "Breakeven Volume = Fixed Costs / (Price − Variable Cost)",
    ],
  },
];

export const RESUME_CHECKLIST = {
  dos: [
    "Follow: Action Verb + Quantified Impact + Method (e.g., 'Conceptualized a logistics setup saving ₹12L by redesigning assembly flow')",
    "Lead with top-left visual priority—fold the CV vertically; your strongest spikes must sit in the left half & top third",
    "Use crisp ≥10–11pt standard fonts (Calibri, Arial, Times) inside a clean single-table structure for rock-solid alignment",
    "Keep SI/currency units consistent across all bullets (e.g., ₹ Lakhs or $ Millions everywhere, never mixed)",
    "Highlight Product builds, Case competitions (Flipkart WiRED, Accenture, ProdCon) & POR ownership showing Initiative + Analytics",
  ],
  donts: [
    "Never reuse someone else's heavily modified file with broken spacing—start clean and triple-check every typo",
    "Avoid passive descriptions like 'Worked on' or 'Responsible for'; every ink drop must prove measurable outcome",
    "Never insert flashy multi-column skill bars or unnecessary heavy shading that breaks ATS parsers",
    "Avoid tiny sub-9pt text or mixing more than 2 font families across the entire 1-page resume",
  ],
  powerVerbs: [
    "Conceptualized",
    "Architected",
    "Spearheaded",
    "Quantified",
    "Prioritized",
    "Streamlined",
    "Orchestrated",
    "Benchmarked",
    "Optimized",
    "Accelerated",
  ],
};
