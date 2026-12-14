import { CheatSheetTerm, QuizQuestion, RoadmapTier } from "./types";

export const CONSULTING_ROADMAP: RoadmapTier[] = [
  {
    level: "Beginner",
    tagline: "Think MECE, build issue trees, and communicate like a consultant.",
    bullets: [
      "What is consulting & types of firms",
      "MECE & issue tree structuring",
      "Basic Excel & slide storytelling",
    ],
    modules: [
      {
        id: "con-b1",
        title: "Module 1: What is Consulting & Firm Landscape",
        duration: "45 min",
        summary:
          "Compare Strategy (MBB: McKinsey, BCG, Bain), Big 4 Advisory (Deloitte, PwC, EY, KPMG), and Tech/Boutique firms.",
        topics: [
          "How consulting engagements create client value",
          "Analyst / Associate Consultant day-to-day workflow",
          "Campus hiring expectations & spike-based resumes",
        ],
        studyNotes: [
          "Strategy firms (McKinsey, BCG, Bain) advise CXOs on growth, M&A, and turnaround; Big 4 (Deloitte, PwC, EY, KPMG) blend advisory, tech implementation, deals, and risk.",
          "Consultants bring three assets clients lack: external cross-industry benchmarks, structured analytical bandwidth, and objective executive alignment.",
          "Consulting resumes look for 'spikes': quantified leadership PORs, national case competition podiums, high CGPA, and crisp 'Action Verb + Impact + Method' bullets.",
        ],
        deliverable: "Map 5 target firms recruiting from NITs and identify their core practice areas.",
      },
      {
        id: "con-b2",
        title: "Module 2: MECE, Issue Trees & Pyramid Principle",
        duration: "65 min",
        summary:
          "Break ambiguous multi-million-dollar problems into Mutually Exclusive, Collectively Exhaustive branches.",
        topics: [
          "MECE partitioning: Algebraic, Process, Segment, Conceptual",
          "Hypothesis-driven problem solving vs boiling the ocean",
          "Minto Pyramid Principle: Answer first, then supporting pillars",
        ],
        studyNotes: [
          "Four clean ways to make any tree MECE: (1) Algebraic (Profit = Rev − Cost), (2) Process/Value Chain (Sourcing → Mfg → Dist → Sales), (3) Segment (Age/Geography/Channel), (4) Conceptual (Internal vs External).",
          "Hypothesis-driven solving saves 50% time: state an informed Day-1 hypothesis, identify what data would prove/disprove it, and pivot fast when evidence rejects it.",
          "Minto Pyramid Principle: state your recommendation upfront ('So-What' first), then back it with 2–3 mutually exclusive supporting pillars.",
        ],
        deliverable: "Draw a 3-level MECE issue tree for declining attendance at a college fest.",
      },
      {
        id: "con-b3",
        title: "Module 3: Slide Storytelling & Case Math Basics",
        duration: "60 min",
        summary:
          "Craft 'So-What' action titles, scannable consulting decks, and rock-solid mental math shortcuts.",
        topics: [
          "Action titles vs descriptive slide headers",
          "Percentage changes, breakeven & weighted averages in 30s",
          "Formatting competition-ready strategy slides",
        ],
        studyNotes: [
          "Never write descriptive titles like 'Market Overview'. Write an insight-led Action Title: 'India Q-Commerce is growing at 73% CAGR toward $9.95B with 93% headroom left'.",
          "Mental math essentials: convert large Indian numbers cleanly (1 Lakh = 10^5, 1 Crore = 10^7 = 10 Million; 100 Crore = 1 Billion) and round cleanly while stating approximations.",
          "Follow the Rule of 3: group every chart takeaway, risk list, and recommendation into 3 scannable bullets.",
        ],
        deliverable: "Rewrite 4 weak slide titles into sharp insight-led action titles.",
      },
    ],
  },
  {
    level: "Intermediate",
    tagline: "Crack profitability, market entry, and rapid guesstimate rounds.",
    bullets: [
      "Profitability & market entry",
      "Market sizing & guesstimates",
      "3C, 4P & Porter's 5 Forces",
    ],
    modules: [
      {
        id: "con-i1",
        title: "Module 4: Profitability & Cost Turnaround Cases",
        duration: "75 min",
        summary:
          "Master the Profit = Revenue − Cost tree, isolating Price vs Volume and Fixed vs Variable cost drivers.",
        topics: [
          "Product-mix shift & cannibalization traps",
          "Value-chain cost decomposition (Procurement → Distribution)",
          "Validating root causes with targeted interviewer questions",
        ],
        studyNotes: [
          "Start with Profit = (Price × Volume) − (Fixed Costs + Variable Costs), then clarify immediately: is this company-specific or an industry-wide margin squeeze?",
          "Watch out for Product-Mix Shift: total revenue and unit volume can rise even while profits drop if lower-margin SKUs cannibalize high-margin flagship sales.",
          "Decompose Variable Costs along the physical value chain: Raw Material Procurement → Inbound Logistics → Manufacturing/Yield → Warehousing → Outbound/Last-Mile → Marketing/Returns.",
        ],
        deliverable: "Walk through 2 retail & manufacturing profitability cases from IIM Casebooks.",
      },
      {
        id: "con-i2",
        title: "Module 5: Market Sizing & Guesstimates",
        duration: "60 min",
        summary:
          "Estimate Indian market sizes cleanly using top-down demographic funnels and bottom-up supply capacity.",
        topics: [
          "India demographic baselines (1.4B pop, 70/30 rural-urban, income tiers)",
          "Demand-side vs Supply-side bottleneck checks",
          "Sanity-checking final numbers & sensitivity ranges",
        ],
        studyNotes: [
          "Memorize India's baseline funnel: 140 Cr population (~30% urban / 70% rural), avg household size 4–5, age split 0–15 (30%), 15–35 (40%), 35–60 (25%), 60+ (5%).",
          "Use Demand-Side (Population → Demographics → Adoption → Frequency) for consumer goods; use Supply-Side (# outlets/seats/riders × utilization × hours) when physical capacity bottlenecks demand.",
          "Always finish with a 15-second sanity check (compare per-capita share or known market benchmark) to catch missing zeros.",
        ],
        deliverable: "Solve: Estimate daily Swiggy Instamart orders in Bhopal.",
      },
      {
        id: "con-i3",
        title: "Module 6: Market Entry, 3C, 4P & Porter's 5 Forces",
        duration: "70 min",
        summary:
          "Assess attractiveness, competitive moats, entry modes (JV, M&A, Organic), and GTM execution.",
        topics: [
          "Should we enter? (Market size, growth, margins, competition)",
          "How should we enter? (Build, Buy, Partner)",
          "Porter's 5 Forces & 4P localization for Tier-2 Indian cities",
        ],
        studyNotes: [
          "Structure every Market Entry around 4 pillars: (1) Market Attractiveness (TAM/SAM/SOM & growth), (2) Competition (Porter's 5 Forces), (3) Capabilities & Fit (3C), (4) Entry Mode & Financial Payback.",
          "Entry Mode Trade-off: Organic Build (full control, slow GTM), Acquisition/M&A (instant share & channels, integration risk & high CapEx), Joint Venture (shared local expertise & lower CapEx).",
          "Check regulatory approvals (e.g., RDSO, RBI, FSSAI) and local unit-economics feasibility before committing capital.",
        ],
        deliverable: "Structure a market entry recommendation for an EV brand entering MP.",
      },
    ],
  },
  {
    level: "Expert",
    tagline: "Lead full M&A, pricing, industry primers & national case finals.",
    bullets: [
      "Full case practice & synthesis",
      "Industry deep dives & financials",
      "M&A, synergy & case competitions",
    ],
    modules: [
      {
        id: "con-e1",
        title: "Module 7: Industry Deep Dives & Financial Statement Fluency",
        duration: "80 min",
        summary:
          "Read P&L, Balance Sheet, Cash Flows, EBITDA margins, and sector KPIs across Quick-Commerce, Auto, FMCG & BFSI.",
        topics: [
          "Unit economics, contribution margin & working capital cycles",
          "Sector value drivers: FMCG, E-Commerce, Banking, Telecom",
          "Spotting margin traps in financial exhibits",
        ],
        studyNotes: [
          "Connect the 3 Financial Statements: Income Statement measures accrual profit over a period, Balance Sheet shows Assets = Liabilities + Equity at a snapshot, Cash Flow tracks real cash across Operating/Investing/Financing.",
          "Contribution Margin = Price − Variable Cost per unit; Breakeven Orders = Fixed Store Cost / CM per order.",
          "Know sector KPIs cold: Dark-store AOV & inventory days (Q-Commerce), ARPU & churn (Telecom/SaaS), NIM & NPA (Banking), Capacity Utilization & CapEx payback (Industrial/EV).",
        ],
        deliverable: "Compute dark-store breakeven AOV and orders/day from unit economics data.",
      },
      {
        id: "con-e2",
        title: "Module 8: M&A Evaluation, Synergies & Growth Strategy",
        duration: "85 min",
        summary:
          "Evaluate strategic acquisitions: standalone valuation, revenue/cost synergies, cultural risk, and integration roadmap.",
        topics: [
          "Strategic vs Financial buyer (PE) rationale",
          "Cross-sell revenue synergies vs redundant SG&A savings",
          "Post-merger integration & regulatory/antitrust risks",
        ],
        studyNotes: [
          "Value any deal as: Target Standalone Value + Revenue Synergies (new geo/product cross-sell) + Cost Synergies (shared warehouses, procurement scale, duplicate SG&A) − Integration & Cultural Risks.",
          "Distinguish Strategic Buyers (seek long-term synergies & ecosystem moats) from Financial/PE Buyers (focus on EBITDA multiple expansion, cash flow debt paydown, and 3–5 yr exit).",
          "Always test 'Make vs Buy vs Partner'—paying an acquisition premium only makes sense if speed or IP outweighs organic build cost.",
        ],
        deliverable: "Solve 2 M&A cases from IIM Calcutta & IIM Lucknow 2024-25 Casebooks.",
      },
      {
        id: "con-e3",
        title: "Module 9: National Case Competition Winning Decks",
        duration: "90 min",
        summary:
          "Study real winning campus decks from Accenture Strategy, Flipkart WiRED, AbInBev, Samsung E.D.G.E & Marico.",
        topics: [
          "Executive summary architecture that hooks judges in 60 seconds",
          "Primary survey validation & financial impact modeling",
          "Handling Q&A pushback with poise and data",
        ],
        studyNotes: [
          "Winning national competition decks combine primary validation (25–50 targeted user interviews or store visits) with clean secondary benchmarks (RedSeer, Statista, McKinsey).",
          "Every solution needs a quantified P&L / breakeven slide showing exact investment required, expected margin lift, and payback months.",
          "Prepare 5–6 Appendix backup slides for Q&A (sensitivity tables, regulatory timelines, competitor deep-dives) to handle judge pushback seamlessly.",
        ],
        deliverable: "Deconstruct 2 winning decks and prepare a 5-slide executive pitch.",
      },
    ],
  },
];


export const CONSULTING_CHEAT_SHEET: CheatSheetTerm[] = [
  {
    term: "MECE",
    shortDef: "Mutually Exclusive, Collectively Exhaustive — zero overlap, zero gaps.",
    example: "Splitting revenue by Age Groups (0-18, 19-35, 36-60, 60+) covers everyone once.",
    category: "Structuring",
  },
  {
    term: "Issue Tree",
    shortDef: "Hierarchical breakdown of a core question into testable root-cause branches.",
    example: "Profit = (Price × Volume) − (Fixed Costs + Variable Costs).",
    category: "Structuring",
  },
  {
    term: "Hypothesis",
    shortDef: "Informed Day-1 answer tested rapidly against data and case exhibits.",
    example: "'Profits dropped due to rising last-mile delivery costs in Tier-2 cities.'",
    category: "Problem Solving",
  },
  {
    term: "Synergy",
    shortDef: "Combined value created when two firms merge exceeding standalone sum (1 + 1 > 2).",
    example: "Cross-selling cloud payroll to an existing merchant payments customer base.",
    category: "M&A",
  },
  {
    term: "Market Sizing",
    shortDef: "Estimating annual demand or revenue potential using top-down or bottom-up logic.",
    example: "Calculating annual coffee cups sold across Bhopal cafes.",
    category: "Guesstimate",
  },
  {
    term: "So-What",
    shortDef: "Actionable strategic insight extracted from raw data or analysis.",
    example: "Not 'Churn is 18%', but 'Fixing Day-3 onboarding recovers ₹4.2 Cr ARR'.",
    category: "Communication",
  },
  {
    term: "TAM / SAM / SOM",
    shortDef: "Total Addressable, Serviceable Available, and Serviceable Obtainable Market.",
    example: "All India EVs (TAM) → 2-wheeler urban EVs (SAM) → 8% Year-2 capture (SOM).",
    category: "Market Entry",
  },
  {
    term: "Porter's 5 Forces",
    shortDef: "Industry profitability lens: Rivalry, New Entrants, Substitutes, Buyer & Supplier Power.",
    example: "Assessing airline profitability before recommending market entry.",
    category: "Strategy",
  },
  {
    term: "Contribution Margin",
    shortDef: "Unit Selling Price minus Variable Cost per unit — funds fixed costs & profit.",
    example: "₹500 AOV − ₹380 variable COGS & delivery = ₹120 CM per order.",
    category: "Finance",
  },
  {
    term: "Breakeven Point",
    shortDef: "Volume where total contribution margin equals total fixed costs.",
    example: "₹6,00,000 monthly dark-store rent / ₹120 CM = 5,000 orders/month.",
    category: "Finance",
  },
  {
    term: "3C Framework",
    shortDef: "Assessing Company capabilities, Customer needs, and Competitor moves.",
    example: "Evaluating whether a legacy FMCG brand should launch a D2C protein bar.",
    category: "Strategy",
  },
  {
    term: "4P Marketing Mix",
    shortDef: "Product, Price, Place (Distribution), and Promotion positioning checklist.",
    example: "Localizing Kirana distribution (Place) & ₹10 sachet SKUs (Price).",
    category: "GTM",
  },
  {
    term: "Pyramid Principle",
    shortDef: "Lead with the governing recommendation first, then group supporting arguments underneath.",
    example: "Executive synthesis: 'Enter Pune first via JV, capturing ₹45 Cr in 18 months because...'",
    category: "Communication",
  },
  {
    term: "Value Chain",
    shortDef: "End-to-end activities from R&D and sourcing through manufacturing, logistics, and service.",
    example: "Pinpointing spoilage loss inside cold-chain warehousing vs last-mile.",
    category: "Operations",
  },
  {
    term: "Top-Down vs Bottom-Up",
    shortDef: "Population funnel filtering vs aggregating individual unit capacity.",
    example: "Counting hospital beds × occupancy (bottom-up) to cross-check demand.",
    category: "Guesstimate",
  },
  {
    term: "EBITDA",
    shortDef: "Earnings Before Interest, Taxes, Depreciation & Amortization — core operating cash profit.",
    example: "Comparing operational profitability across capital-heavy telecom players.",
    category: "Finance",
  },
];

export const CONSULTING_QUIZ: QuizQuestion[] = [
  {
    id: "con-q1",
    question: "What does MECE stand for in consulting problem structuring?",
    options: [
      "Most Effective Case Evaluation",
      "Mutually Exclusive, Collectively Exhaustive",
      "Market Entry Cost Estimate",
      "Minimum Effort, Complete Execution",
    ],
    correctIndex: 1,
    explanation:
      "MECE ensures your issue tree branches never overlap (Mutually Exclusive) and miss no plausible drivers (Collectively Exhaustive).",
  },
  {
    id: "con-q2",
    question:
      "A retail chain's revenue rose 12% YoY, yet total profits fell 8%. Which branch should you inspect FIRST?",
    options: [
      "Customer acquisition ads",
      "Cost structure (COGS, store rent, fulfillment, discounts) and product mix shift",
      "Launching a new international subsidiary",
      "Changing the company logo",
    ],
    correctIndex: 1,
    explanation:
      "Since Profit = Revenue − Costs and Revenue grew while Profit fell, costs rose faster than revenue or margin-dilutive SKUs shifted the mix.",
  },
  {
    id: "con-q3",
    question:
      "In a dark-store unit economics case, fixed monthly store cost is ₹4,50,000 and contribution margin per order is ₹75. What is the monthly breakeven order volume?",
    options: ["3,000 orders", "4,500 orders", "6,000 orders", "7,500 orders"],
    correctIndex: 2,
    explanation:
      "Breakeven Volume = Fixed Costs / Contribution Margin per unit = ₹4,50,000 / ₹75 = 6,000 orders per month (~200 orders/day).",
  },
  {
    id: "con-q4",
    question:
      "When synthesizing a final case recommendation using the Minto Pyramid Principle, how should you open?",
    options: [
      "Recite all formulas used during the interview",
      "State the clear recommendation upfront, followed by 2–3 supporting pillars and key risks",
      "Start with background history of the industry",
      "Ask the interviewer which option they prefer",
    ],
    correctIndex: 1,
    explanation:
      "Senior executives expect 'Answer-first' synthesis: decision upfront, quantified supporting reasons, and concrete next steps/risk mitigations.",
  },
  {
    id: "con-q5",
    question:
      "For a quick-commerce guesstimate, why do consultants often cross-check a demand estimate with a supply-side constraint?",
    options: [
      "To make the math look harder",
      "Because real-world throughput can be bottlenecked by riders, dark stores, or peak-hour slots",
      "To avoid estimating population",
      "Because supply never affects market size",
    ],
    correctIndex: 1,
    explanation:
      "Checking delivery rider capacity or dark-store orders/hour catches unrealistic demand numbers that physical operations cannot fulfill.",
  },
  {
    id: "con-q6",
    question:
      "Which of Porter's 5 Forces examines whether customers can easily switch to an alternative way of solving the same need (e.g., trains vs flights)?",
    options: [
      "Bargaining Power of Suppliers",
      "Threat of Substitutes",
      "Industry Rivalry",
      "Threat of New Entrants",
    ],
    correctIndex: 1,
    explanation:
      "Threat of Substitutes evaluates cross-category alternatives fulfilling the same underlying customer job.",
  },
  {
    id: "con-q7",
    question:
      "In an M&A case, consolidating two overlapping regional warehouses is an example of what?",
    options: [
      "Revenue synergy",
      "Cost synergy",
      "Cannibalization",
      "Market sizing",
    ],
    correctIndex: 1,
    explanation:
      "Eliminating duplicate facilities, overlapping SG&A, or renegotiating bulk procurement creates cost synergies.",
  },
  {
    id: "con-q8",
    question:
      "Which entry mode offers the FASTEST access to existing distribution channels and local regulatory licenses when entering a new country?",
    options: [
      "Greenfield organic build from scratch",
      "Acquiring a local player or forming a Joint Venture (JV)",
      "Waiting 5 years for organic brand awareness",
      "Exporting only via social media",
    ],
    correctIndex: 1,
    explanation:
      "M&A or Joint Ventures trade higher upfront capital or shared control for immediate distribution, talent, and regulatory footing.",
  },
];
