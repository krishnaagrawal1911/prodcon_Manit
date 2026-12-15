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
  {
    sector: "E-Commerce & Quick Commerce",
    marketSize: "$188B India E-Commerce (2025) • Quick Commerce $3.34B (FY24) → $9.95B (2029)",
    valueChain: "Brand/Seller Sourcing → Mother Hubs & Dark Stores (2.5K–4K sq ft) → Mid-Mile Routing → 10-Min Last-Mile Delivery",
    keyPlayers: "Flipkart (48% overall / 60% Tier 2-3), Amazon India (30%), Meesho (120M+ MAU), BlinkIt (45% Q-Comm), Zepto (₹607 AOV), Swiggy Instamart",
    driversAndRisks: "Drivers: 60% Tier 2/3 growth, 45% vernacular shopping, 10-min convenience. Risks: High dark-store burn, 54% bounce on clutter, return/mismatch costs.",
  },
  {
    sector: "FMCG & Consumer Goods",
    marketSize: "India FMCG > $110B; Global Snacking $450B → $650B (6.34% CAGR); Healthy Snacking $6B → $10B",
    valueChain: "Agri/Raw Sourcing → Automated Manufacturing & QC → C&F Agents & Distributors → Kiranas, Modern Trade & Q-Commerce",
    keyPlayers: "HUL, ITC, Nestlé India, Marico, Dabur, Britannia, Coca-Cola (HCCB), ABInBev India",
    driversAndRisks: "Drivers: Rural/upcountry E-B2B digitization, clean-label/protein trends, AI SKU rationalization. Risks: Commodity inflation, channel conflict, counterfeits.",
  },
  {
    sector: "Banking & Financial Services",
    marketSize: "78% adult bank account penetration; rapid shift to UPI, micro-credit & digital wealth",
    valueChain: "Deposits (CASA) & Capital → Credit Underwriting & Risk → Branch/Agent/Mobile Distribution → Treasury & Fee Services",
    keyPlayers: "HDFC Bank, ICICI Bank, SBI, Axis Bank, IDFC First, Union Bank + NBFCs & Digital Fintechs",
    driversAndRisks: "Drivers: Account Aggregator, rural agent/BC networks, AI fraud/credit scoring. Risks: CASA ratio compression, NPAs, digital literacy trust deficit.",
  },
  {
    sector: "Healthcare & Pharma",
    marketSize: "India Healthcare growing >16% CAGR; Diagnostics, Telehealth & Preventive Wellness surging",
    valueChain: "R&D / APIs → Formulations & MedTech → Hospital Chains & Pharmacies → Diagnostics & Insurance Payers",
    keyPlayers: "Sun Pharma, Cipla, Dr. Reddy's, Apollo Hospitals, PharmEasy, Tata 1mg",
    driversAndRisks: "Drivers: Preventive care, Tier 2/3 hospital expansion, e-pharmacy & AI triage. Risks: Regulatory price caps, attrition, rural specialist shortage.",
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
    "Highlight Product builds, Case competitions (Flipkart WiRED, Accenture, PMC Ace) & POR ownership showing Initiative + Analytics",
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


export interface DriveResourceItem {
  title: string;
  category: string;
  summary: string;
  url: string;
}

export const DRIVE_MAIN_FOLDER = {
  title: "PMC Ace Complete Prep Drive Vault",
  url: "https://drive.google.com/drive/folders/1aTNi4nMULJXcaZ_gZqkWv9N2g1pxXbtn",
};

export const DRIVE_LIBRARY_FOLDERS = [
  {
    title: "PM Resources",
    count: "18+ Books, Casebooks & Decks",
    description: "Cracking the PM Interview, The Product Book, XLRI/MDI/IIMC PM Casebooks, HelloPM AI PM & PRD guides, and winning product decks.",
    url: "https://drive.google.com/drive/folders/1iHW_mmSLK-z-nKIVKtKXeVxCdNdzBZe_",
  },
  {
    title: "Ace Case Competitions",
    count: "13+ Winning Case Decks",
    description: "Flipkart WiRED, Meesho DICE, Accenture Strategy, Maruti, MakeMyTrip, Coca-Cola Disrupt, Marico OTW, Samsung E.D.G.E., ABInBev, Kirloskar & more.",
    url: "https://drive.google.com/drive/folders/1SyLMM2pLIDi2Z9xTqxPpqDPSRtjMeHXB",
  },
  {
    title: "Consulting Books & Casebooks",
    count: "13+ B-School & Classic Guides",
    description: "IIM A, IIM B, IIM C, IIM L, FMS, SRCC, XLRI CRUX, Victor Cheng, Case in Point, Case Interviews Cracked, LBS, INSEAD & Kellogg.",
    url: "https://drive.google.com/drive/folders/1jO7-uovawK5tH-7q7QT--NOFTk3x78Ts",
  },
  {
    title: "Industry Primers & Finance",
    count: "14+ Sector Deep Dives + PwC",
    description: "SRCRC 10-Sector Industry Primer, IIT Bombay Primer (EV, Fintech, Oil & Gas, Infra) & PwC 3-Statement Financials.",
    url: "https://drive.google.com/drive/folders/1BsGHXp_nDlzTtXYOtgc1D4zbgi5IJaxf",
  },
  {
    title: "Guesstimates Compendium",
    count: "3 Dedicated Estimation Books",
    description: "180DC SRCC Guesstimate Book Vol 1, IIT Guwahati Guess-It-Matters & Guesstimates Compendium.",
    url: "https://drive.google.com/drive/folders/1YSx-91YUhpC3JCFWcvOgu04HktNCZYn2",
  },
];

export const PM_DRIVE_RESOURCES: DriveResourceItem[] = [
  {
    title: "Cracking the PM Interview",
    category: "Core PM Book",
    summary: "Gayle Laakmann McDowell & Jackie Bavaro's classic guide to PM resumes, product design, estimation, and tech interviews.",
    url: "https://drive.google.com/file/d/1j-Yf3D8dHQUf6JZIVSvaXqanlEDKSV9e/view?usp=drivesdk",
  },
  {
    title: "The Product Book (2nd Edition)",
    category: "Core PM Book",
    summary: "Product School's end-to-end handbook on opportunity hypotheses, design/eng collaboration, and shipping products.",
    url: "https://drive.google.com/file/d/1b5h7fMtpAcxW1LSYwjvc8sVEFYVMT7MH/view?usp=drivesdk",
  },
  {
    title: "Product Mindset",
    category: "Core PM Book",
    summary: "Customer-centric product discovery, user voice, MVP building, and habit-forming product psychology.",
    url: "https://drive.google.com/file/d/1rrZESa9Y4Qd2I8bxNTT1iqztkTn89NES/view?usp=drivesdk",
  },
  {
    title: "IIM Calcutta PM Casebook (2023-24)",
    category: "PM Casebook",
    summary: "Product design, RCA, app critiques (Flipkart, Zomato, Spotify, PhonePe), GTM & pricing cases.",
    url: "https://drive.google.com/file/d/1luzwp9MJd76RBDlqS8d935OhS_45S__-/view?usp=drivesdk",
  },
  {
    title: "XLRI PM Casebook (Prometheus)",
    category: "PM Casebook",
    summary: "PM fundamentals, tech terminologies (Cloud, AI/ML, AR/VR, Web3), frameworks, and product teardowns.",
    url: "https://drive.google.com/file/d/16AsIqAGMQ5a1D1L3R4pKwU44NRJPdwmk/view?usp=drivesdk",
  },
  {
    title: "MDI PM Casebook (2024-25)",
    category: "PM Casebook",
    summary: "CIRCLES, Root Cause Analysis, product pricing, non-tech cases, and guesstimates.",
    url: "https://drive.google.com/file/d/1CMkUX_qIeo7r-COM99YYp5FdJkZbAFyv/view?usp=drivesdk",
  },
  {
    title: "The Product Case III (PM School)",
    category: "PM Casebook",
    summary: "Top winning product case solutions for WhatsApp Fintech, Zynga, Farmrise, YouTube Music, LinkedIn & Bumble.",
    url: "https://drive.google.com/file/d/1B9prPluOd3A3OANVHpXofITOA75pn_Hu/view?usp=drivesdk",
  },
  {
    title: "Ultimate Product Case Guide (IITG)",
    category: "PM Casebook",
    summary: "Guesstimates, metrics, product improvement, RCA, and product design interview walkthroughs.",
    url: "https://drive.google.com/file/d/116Qe5115huotA0x6DtYKL7ZEduptVzjO/view?usp=drivesdk",
  },
  {
    title: "AI Agents: The Illustrated Guidebook",
    category: "AI PM & Tech",
    summary: "Agent vs LLM vs RAG, 5 Agentic AI design patterns, MCP tools, and multi-agent architectures.",
    url: "https://drive.google.com/file/d/1c_wQtPXM4RkEBDMpnwk052p6RwqlXtMu/view?usp=drivesdk",
  },
  {
    title: "AI Product Management (HelloPM)",
    category: "AI PM & Tech",
    summary: "AI PDLC, RAG, Evals, Applied vs Core AI PM roles, and building AI-first products.",
    url: "https://drive.google.com/file/d/130PURBR4Dso9wloeRsnlWWBbcX3fg5jY/view?usp=drivesdk",
  },
  {
    title: "How to Draft a PRD Like a $500K PM",
    category: "PRD & Execution",
    summary: "Deep-dive guide on problem framing, non-goals, functional specs, edge cases, and launch metrics.",
    url: "https://drive.google.com/file/d/1YFfT_TFXVMhHELGgSaQz0Dr2fRBQlo4p/view?usp=drivesdk",
  },
  {
    title: "Prioritization Playbook (Roman Pichler)",
    category: "PRD & Execution",
    summary: "Proven prioritization methodologies, stakeholder alignment, and roadmap impact frameworks.",
    url: "https://drive.google.com/file/d/1DAfoPzrzQKjrL9Zci0i9rFqlGTWxEftj/view?usp=drivesdk",
  },
  {
    title: "Tech for Product Managers (HelloPM)",
    category: "AI PM & Tech",
    summary: "3-tier architecture, APIs, databases, system design basics, and cracking PM tech rounds.",
    url: "https://drive.google.com/file/d/1ZnWFf_A29DHQ2ZKdF9w509w9ct3appp7/view?usp=drivesdk",
  },
  {
    title: "Flipkart APM & Product Discovery Decks",
    category: "Winning PM Decks",
    summary: "Flipkart APM prep deck & Tier 2/3 discovery funnel case study.",
    url: "https://drive.google.com/file/d/1DEa6ZGzw3sq4VQxu2McEyWEr6IVy7Y_z/view?usp=drivesdk",
  },
  {
    title: "Meesho DICE Challenge Winning Deck",
    category: "Winning PM Decks",
    summary: "IIT Guwahati winning PM deck on increasing orders per user and fixing 32.8% delivery delays.",
    url: "https://drive.google.com/file/d/1gHib5MjapiaPZ1Tzug-z50wCXX07PP9m/view?usp=drivesdk",
  },
  {
    title: "Top 44 ChatGPT Prompts for PMs",
    category: "AI PM & Tech",
    summary: "Actionable AI prompts for roadmaps, PRDs, A/B testing, user personas, and competitive analysis.",
    url: "https://drive.google.com/file/d/12ewW5trsSmid-ith0XeKieS5YrwO2NOe/view?usp=drivesdk",
  },
];

export const CONSULTING_DRIVE_RESOURCES: DriveResourceItem[] = [
  {
    title: "IIM Ahmedabad Consult Prep (2024-25)",
    category: "IIM Casebook",
    summary: "96 cases, 22 guesstimates, and 25 industry panorama reports from IIMA Consult Club.",
    url: "https://drive.google.com/file/d/1BAjdG1DUGDP0aQeeMAjtUiVcWrQPcpN1/view?usp=drivesdk",
  },
  {
    title: "IIM Bangalore Casebook (2024-25)",
    category: "IIM Casebook",
    summary: "Vol 14(b) featuring McKinsey, BCG & Bain interview transcripts + 18 industry reports.",
    url: "https://drive.google.com/file/d/1jDmzYP8y7JoB4NILXnj3VtkaEO7pJECq/view?usp=drivesdk",
  },
  {
    title: "IIM Calcutta Casebook (2024-25)",
    category: "IIM Casebook",
    summary: "5th Edition covering profitability, market entry, growth, pricing & M&A interview cases.",
    url: "https://drive.google.com/file/d/1i3XH3gqzY5uFcOFOgUDcsKpykzJ74i1K/view?usp=drivesdk",
  },
  {
    title: "IIM Lucknow Casebook (2025)",
    category: "IIM Casebook",
    summary: "Comprehensive MBB, Accenture & Kearney transcripts with 16 sector primers.",
    url: "https://drive.google.com/file/d/1LqvoeIDVPtX3jCohty5OPTCG9P7Wkctc/view?usp=drivesdk",
  },
  {
    title: "FMS Consulting Casebook (2024-25)",
    category: "B-School Casebook",
    summary: "Issue 5 covering management, strategy, risk, and operations consulting transcripts.",
    url: "https://drive.google.com/file/d/1a5Ff5C2QbH-t0SfBLcL_P7enfVjgZsRj/view?usp=drivesdk",
  },
  {
    title: "180DC SRCC Case Interview Guide 4.0",
    category: "UG Casebook",
    summary: "45+ structured cases across profitability, growth, and market entry with difficulty tags.",
    url: "https://drive.google.com/file/d/1-y7R-J-teif7-q9BC5FwgUx5yt5F05i6/view?usp=drivesdk",
  },
  {
    title: "Case Interview Secrets (Victor Cheng)",
    category: "Classic Guide",
    summary: "Hypothesis-driven issue trees, profitability/business situation frameworks & synthesis.",
    url: "https://drive.google.com/file/d/1tpAk0jNeZUNfzCg8OnISdFUvPVGXmwGV/view?usp=drivesdk",
  },
  {
    title: "Case in Point (Marc Cosentino)",
    category: "Classic Guide",
    summary: "Ivy Case Method and classic consulting frameworks for structured case solving.",
    url: "https://drive.google.com/file/d/1sptoskfDvR_6Eeecyp_JCbY6oLOZiRiY/view?usp=drivesdk",
  },
];
