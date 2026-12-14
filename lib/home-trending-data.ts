import { CaseStudy, CompanyGroup } from "./types";

export const COMPARISON_ROWS = [
  {
    dimension: "Focus",
    pm: "Build, ship & grow one product end-to-end",
    consulting: "Solve strategic & operational problems across clients",
  },
  {
    dimension: "Core Skill",
    pm: "Product sense, user empathy, prioritization & execution",
    consulting: "MECE structuring, case solving, analytics & synthesis",
  },
  {
    dimension: "Interview",
    pm: "Product design, RCA, metrics, strategy & behavioral",
    consulting: "Profitability, market entry, guesstimates & PEI / fit",
  },
  {
    dimension: "Day to Day",
    pm: "PRDs, roadmaps, A/B experiments, engineering & design syncs",
    consulting: "Issue trees, Excel models, insight decks & client workshops",
  },
  {
    dimension: "Campus Prep",
    pm: "Product teardowns, PRD sprints, APM casebooks & SQL/AI PM",
    consulting: "IIM casebooks, live mock cases, guesstimates & case comps",
  },
];

export const RELATED_COMPANIES: CompanyGroup[] = [
  {
    label: "Product / Tech",
    track: "pm",
    companies: [
      { name: "Google", focus: "APM & Core Search / AI PM" },
      { name: "Flipkart", focus: "APM & Supply Chain Product" },
      { name: "Razorpay", focus: "Fintech & B2B Payments PM" },
      { name: "Zepto", focus: "Quick-Commerce Growth PM" },
      { name: "Microsoft", focus: "Cloud, Copilot & SaaS PM" },
      { name: "Atlassian", focus: "B2B SaaS & PLG Product" },
      { name: "Swiggy", focus: "Marketplace & Logistics PM" },
      { name: "Amazon", focus: "PMT & Consumer Tech" },
    ],
  },
  {
    label: "Consulting",
    track: "consulting",
    companies: [
      { name: "McKinsey & Co.", focus: "Global Management Strategy" },
      { name: "BCG", focus: "Digital, Strategy & Growth" },
      { name: "Bain & Company", focus: "PE, Commercial & Performance" },
      { name: "Accenture Strategy", focus: "Tech & Ops Transformation" },
      { name: "Deloitte", focus: "Strategy, Risk & M&A Advisory" },
      { name: "Kearney", focus: "Operations & Supply Chain" },
      { name: "PwC", focus: "Deals, Finance & Advisory" },
      { name: "Alvarez & Marsal", focus: "Turnaround & Performance" },
    ],
  },
];

export const ALL_CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-zepto-unit-economics",
    slug: "zepto-quick-commerce-unit-economics",
    track: "consulting",
    level: "Expert",
    badge: "Consulting Case",
    industry: "Quick-Commerce",
    company: "Zepto",
    title: "Zepto Quick-Commerce Unit Economics & Dark Store Profitability",
    subtitle:
      "Achieving contribution margin breakeven in 10-minute grocery delivery across Tier-1 Indian metros.",
    readTime: "14 min read",
    month: "Dec 2026",
    featured: true,
    problemStatement:
      "A leading 10-minute delivery player operates 350+ dark stores across Tier-1 cities. While gross order volume is growing 18% QoQ, dark-store EBITDA remains negative in 40% of micro-markets. Diagnose the unit-economics gap and outline a path to store-level breakeven.",
    contextMetrics: [
      { label: "Avg Order Value (AOV)", value: "₹460" },
      { label: "Gross Margin", value: "21.5%" },
      { label: "Delivery & Picking Cost", value: "₹68 / order" },
      { label: "Dark Store Fixed Cost", value: "₹5.4L / month" },
    ],
    frameworkUsed: "Unit Economics Tree + Dark-Store Breakeven Sensitivity",
    walkthroughSteps: [
      {
        stepTitle: "1. Decompose Per-Order Contribution Margin",
        detail:
          "Gross margin at ₹460 AOV × 21.5% = ₹98.9. Add delivery & handling fees (₹18) and ad-monetization (₹14) = ₹130.9 gross revenue pool. Subtract last-mile rider payout (₹49), picker labor (₹19), shrinkage/wastage (₹14), and payment gateway fee (₹7) = ₹41.9 CM1 per order.",
      },
      {
        stepTitle: "2. Calculate Store Breakeven Order Density",
        detail:
          "With ₹5,40,000 monthly dark-store fixed overhead (rent, utilities, manager), current breakeven requires 5,40,000 / 41.9 ≈ 12,888 orders/month (~430 orders/day). Underperforming stores average only 290 orders/day.",
      },
      {
        stepTitle: "3. Three High-Leverage Margin Levers",
        detail:
          "(a) Increase AOV from ₹460 to ₹550 via private-label staples & non-grocery electronics/beauty (+38% gross margin SKUs). (b) Reduce perishable spoilage from 3% to 1.4% via dynamic markdowns. (c) Batch 2-order drops in dense apartment clusters to trim rider cost by ₹9/order.",
      },
    ],
    keyTakeaways: [
      "Private labels & high-margin non-grocery categories lift gross margin by 350–450 bps.",
      "Order density per sq. km matters more than raw city expansion for store payback.",
      "Increasing CM per order from ₹42 to ₹75 cuts daily breakeven from 430 to 240 orders.",
    ],
    driveResourceIds: [
      "1pPjpUuyj0R-vZ-Ppkt7IJfzg2HvVBzXn",
      "1xlC-qdXPgYZD2xdroiM-sjqFEZninkbL",
    ],
  },
  {
    id: "case-spotify-india-freemium",
    slug: "spotify-india-freemium-conversion",
    track: "pm",
    level: "Intermediate",
    badge: "PM Teardown",
    industry: "Consumer Tech",
    company: "Spotify India",
    title: "Spotify India: Converting Free Listeners into Paid Subscribers",
    subtitle:
      "Solving the 3.8% premium conversion bottleneck in an ad-supported, price-sensitive audio market.",
    readTime: "11 min read",
    month: "Dec 2026",
    problemStatement:
      "Spotify enjoys strong top-of-funnel adoption among Indian college students, yet paid subscription conversion trails global benchmarks in a market accustomed to free streaming and ad-heavy rivals. Identify friction points and prioritize high-ROI conversion experiments.",
    contextMetrics: [
      { label: "Free-to-Paid Conversion", value: "3.8%" },
      { label: "Student Plan Price", value: "₹59 / mo" },
      { label: "Top Friction", value: "Autopay drop-off" },
      { label: "Target Lift", value: "+140 bps" },
    ],
    frameworkUsed: "AARRR Funnel + JTBD Segmentation + RICE Prioritization",
    walkthroughSteps: [
      {
        stepTitle: "1. Segment Free Listeners by Behavioral Intent",
        detail:
          "Split free users into: (a) Commuters & Hostelers needing offline downloads, (b) Playlist Curators frustrated by shuffle/skips, and (c) Casual Background Listeners.",
      },
      {
        stepTitle: "2. Diagnose Checkout & Value-Perception Drop-offs",
        detail:
          "Recurring card mandates fail frequently in India; users also hesitate to commit monthly when they only want ad-free listening during exams, travel, or gym sessions.",
      },
      {
        stepTitle: "3. Prioritize Micro-Sachets & UPI Autopay UX",
        detail:
          "Introduce ₹7/day and ₹25/week UPI sachet passes alongside frictionless 1-tap UPI Autopay, paired with contextual upgrade nudges right when a commuter loses network connectivity.",
      },
    ],
    keyTakeaways: [
      "Localized sachet pricing mirrors Indian telecom & FMCG purchasing habits.",
      "Contextual paywalls at moments of high intent outperform generic banner ads 3×.",
      "Track involuntary churn separately from voluntary cancellation.",
    ],
    driveResourceIds: [
      "1hhItwceWPMdot9UI10_wWvDyAwvuyq22",
      "1DAfoPzrzQKjrL9Zci0i9rFqlGTWxEftj",
    ],
  },
  {
    id: "case-razorpayx-cfo-suite",
    slug: "razorpayx-mid-market-cfo-suite",
    track: "pm",
    level: "Expert",
    badge: "ProdCon Competition Deck",
    industry: "Fintech",
    company: "RazorpayX",
    title: "RazorpayX: Expanding Beyond Payments into Mid-Market CFO Suite",
    subtitle:
      "Cross-selling automated payroll, vendor payouts, and corporate cards to 40,000+ scaling startups.",
    readTime: "15 min read",
    month: "Nov 2026",
    problemStatement:
      "Payment gateway margins are commoditizing due to zero-MDR UPI rails. Design a B2B SaaS expansion strategy for RazorpayX to win CFO workflows—automated GST vendor payouts, TDS compliance, and corporate spend cards—across mid-market Indian firms.",
    contextMetrics: [
      { label: "Merchant Base", value: "40,000+ SMEs" },
      { label: "Target NRR", value: "128%" },
      { label: "Attach Rate Goal", value: "2.4 modules" },
      { label: "Payback Target", value: "< 7 mos" },
    ],
    frameworkUsed: "B2B Land-and-Expand + Ecosystem Flywheel + Pricing Tiers",
    walkthroughSteps: [
      {
        stepTitle: "1. Identify High-Frequency CFO Pain Points",
        detail:
          "Mid-market finance teams juggle disconnected ERP exports, manual NEFT batch uploads, TDS reconciliation errors, and delayed employee reimbursements.",
      },
      {
        stepTitle: "2. Bundle Compliance with Embedded Banking",
        detail:
          "Anchor adoption on zero-effort OCR invoice ingestion → automated maker-checker approval → 1-click TDS deduction & payout execution.",
      },
      {
        stepTitle: "3. Monetize Float, SaaS Tiers & Card Interchange",
        detail:
          "Offer free core current account banking to lower friction, while monetizing advanced ERP sync (Tally/Zoho/SAP), corporate card interchange, and automated payroll seats.",
      },
    ],
    keyTakeaways: [
      "Workflow lock-in (ERP + TDS compliance) raises switching costs far more than payment APIs.",
      "Cross-selling from existing Payment Gateway merchants reduces CAC by >55%.",
    ],
    driveResourceIds: [
      "1Phb397gs8xmCKyCFiWP6xhJEnXKLleIp",
      "116Qe5115huotA0x6DtYKL7ZEduptVzjO",
    ],
  },
  {
    id: "case-food-delivery-improvement",
    slug: "improve-food-delivery-app-beginner",
    track: "pm",
    level: "Beginner",
    badge: "PM Product Design",
    industry: "Consumer Tech",
    company: "Zomato / Swiggy",
    title: "Improve a Food Delivery App for College Hostelers",
    subtitle:
      "Identify campus user pain points, prioritize feature ideas, and define success metrics.",
    readTime: "8 min read",
    month: "Nov 2026",
    problemStatement:
      "Design product improvements for a food delivery app tailored to college campuses like MANIT Bhopal, where students frequently order late-night group meals to hostel gates.",
    contextMetrics: [
      { label: "Target Persona", value: "Hostel Students" },
      { label: "Avg Group Size", value: "3–5 friends" },
      { label: "Key Friction", value: "Gate handoff & split pay" },
    ],
    frameworkUsed: "CIRCLES Method + RICE Scoring",
    walkthroughSteps: [
      {
        stepTitle: "1. Map the Campus Ordering Journey",
        detail:
          "Students pass a single phone around a hostel room to pick items, pay upfront, chase friends on UPI later, and walk 300m to the main gate when riders cannot locate hostel blocks.",
      },
      {
        stepTitle: "2. Brainstorm & Score 3 Concrete Features",
        detail:
          "(1) Shared Group Cart with instant auto-split UPI requests at checkout. (2) Verified Campus Drop Pins (Hostel 1–10 gates, SAC, LRC). (3) Scheduled Batch Delivery at fixed hostel slots with zero delivery fee.",
      },
      {
        stepTitle: "3. Define North Star & Guardrails",
        detail:
          "Success metric: Weekly orders per active campus user & group-cart conversion %. Guardrail: rider wait time at gate must remain under 4 minutes.",
      },
    ],
    keyTakeaways: [
      "Always anchor product design ideas in real behavioral friction observed in a specific segment.",
      "Batch campus deliveries unlock both student savings and rider utilization.",
    ],
    driveResourceIds: [
      "14cZM0VCYz7dxRl_PLxygJbSFXDa0pNJR",
      "19m4XZCykk0LNaM4mG_gBGmhLAvcFJlEY",
    ],
  },
  {
    id: "case-retail-profitability",
    slug: "profitability-decline-retailer",
    track: "consulting",
    level: "Beginner",
    badge: "Consulting Case",
    industry: "FMCG & Retail",
    company: "Regional Grocery Chain",
    title: "Profitability Decline at a Tier-2 Retail Chain",
    subtitle:
      "Find out why net margins dropped 400 bps despite steady store footfall, and fix it.",
    readTime: "9 min read",
    month: "Oct 2026",
    problemStatement:
      "A 45-store supermarket chain across Madhya Pradesh saw revenues stay flat at ₹280 Cr while net profits dropped 35% over 4 quarters. Diagnose the cause and recommend turnaround actions.",
    contextMetrics: [
      { label: "Stores", value: "45 outlets" },
      { label: "Revenue", value: "₹280 Cr (Flat)" },
      { label: "Profit Drop", value: "-35% YoY" },
    ],
    frameworkUsed: "Profit = Revenue − Cost Issue Tree",
    walkthroughSteps: [
      {
        stepTitle: "1. Isolate Revenue vs Cost Movements",
        detail:
          "Footfall and basket size held steady, confirming revenue isn't the root issue. Moving to the Cost branch reveals COGS spiked 4% and store-level shrinkage doubled.",
      },
      {
        stepTitle: "2. Dig Into COGS & Shrinkage Drivers",
        detail:
          "Supplier rebates fell after switching from regional distributors to fragmented spot-buying, while dairy/produce spoilage climbed due to broken cold-storage timers.",
      },
      {
        stepTitle: "3. Execute Turnaround Roadmap",
        detail:
          "Re-consolidate top 30 SKUs under quarterly volume contracts (-2.5% COGS) and introduce automated shelf-life alerts + evening markdown bins (-45% produce waste).",
      },
    ],
    keyTakeaways: [
      "Verify whether revenue actually fell before diving into costs—don't guess blindly.",
      "Quantify both savings impact and implementation timeline.",
    ],
    driveResourceIds: [
      "1sptoskfDvR_6Eeecyp_JCbY6oLOZiRiY",
      "1BAjdG1DUGDP0aQeeMAjtUiVcWrQPcpN1",
    ],
  },
  {
    id: "case-kirloskar-ev-market-entry",
    slug: "market-entry-ev-kirloskar",
    track: "consulting",
    level: "Intermediate",
    badge: "Competition Deck",
    industry: "Mobility & Auto",
    company: "Kirloskar / EV Mobility",
    title: "Market Entry & GTM Strategy for Commercial EV Components",
    subtitle:
      "Size the electric 3-wheeler/LCV opportunity in India and evaluate Build vs Partner entry options.",
    readTime: "12 min read",
    month: "Oct 2026",
    problemStatement:
      "An established Indian industrial engineering brand wants to enter the commercial electric vehicle (e-3W & e-LCV) drivetrain market. Size the 2027 addressable market and recommend the optimal market entry strategy.",
    contextMetrics: [
      { label: "e-3W Penetration", value: "54%+" },
      { label: "Target Segment", value: "Cargo LCV" },
      { label: "Entry Horizon", value: "24 months" },
    ],
    frameworkUsed: "Bottom-Up Market Sizing + Build/Buy/Partner Matrix",
    walkthroughSteps: [
      {
        stepTitle: "1. Size TAM & SAM for Last-Mile EV Powertrains",
        detail:
          "Estimate annual commercial 3W + LCV sales (~9.5L units) × EV adoption trajectory (~40% blended) × powertrain BOM value (₹65,000) ≈ ₹2,470 Cr SAM.",
      },
      {
        stepTitle: "2. Evaluate Entry Options",
        detail:
          "Pure organic R&D takes 30+ months and misses FAME/PM E-DRIVE demand peaks. A Joint Venture with an Asian motor IP partner cuts time-to-market to 11 months while leveraging local manufacturing.",
      },
      {
        stepTitle: "3. Anchor B2B Fleet Partnerships",
        detail:
          "Co-develop thermal-hardened drivetrains tailored for Indian summer payloads and sign pilot supply MOUs with 2 top e-commerce fleet operators.",
      },
    ],
    keyTakeaways: [
      "Combine market sizing numbers directly with competitive timing constraints.",
      "JV/licensing accelerates engineering time-to-market when regulatory subsidies have sunset windows.",
    ],
    driveResourceIds: [
      "1cwUajXPWqeh5Q9rEOOTLf9Ly0YMcxqn_",
      "1kcbOoWuXCUQTviIQ2ZNyQqZOxU6nyJxa",
    ],
  },
  {
    id: "case-flipkart-supply-chain",
    slug: "flipkart-wired-supply-chain",
    track: "consulting",
    level: "Expert",
    badge: "Competition Deck",
    industry: "E-Commerce",
    company: "Flipkart WiRED",
    title: "Flipkart WiRED 8.0: Tier-2/3 Supply Chain Optimization & Reverse Logistics",
    subtitle:
      "Cutting RTO losses and improving regional fulfillment speed across Central India.",
    readTime: "13 min read",
    month: "Sep 2026",
    problemStatement:
      "Return-to-Origin (RTO) rates on Cash-on-Delivery (COD) orders in Tier-2/3 cities like Bhopal, Indore, and Nagpur erode e-commerce contribution margin. Design a supply-chain & product intervention to cut RTO by 25%.",
    contextMetrics: [
      { label: "COD Share", value: "62%" },
      { label: "Avg RTO Cost", value: "₹145 / return" },
      { label: "Target Reduction", value: "-25% RTO" },
    ],
    frameworkUsed: "Value Chain Diagnostic + Predictive Risk Scoring",
    walkthroughSteps: [
      {
        stepTitle: "1. Break Down Pre-Dispatch vs Last-Mile RTO Causes",
        detail:
          "45% stems from impulse COD orders with unverified phone numbers; 35% from delivery timing mismatches when customers are away at work.",
      },
      {
        stepTitle: "2. Deploy ML Risk Scoring & WhatsApp Slot Confirmation",
        detail:
          "Flag high-risk COD orders for micro-token prepaid nudge (₹49 UPI booking deposit) or automated morning WhatsApp delivery-window confirmation.",
      },
      {
        stepTitle: "3. Hyperlocal Kirana Pickup Nodes",
        detail:
          "Offer ₹25 cashback if customers pick up failed first-attempt parcels at partner Kirana hubs within 500m, slashing second-attempt van fuel cost.",
      },
    ],
    keyTakeaways: [
      "Supply chain wins pair operational network redesign with smart checkout product nudges.",
    ],
    driveResourceIds: [
      "1XMQiS6_qC90iNhjbbRqbn4kC0VPTY92A",
      "1X6WKqV1ZmJzfBBNKW8vGyrq9xwuvYGyN",
    ],
  },
  {
    id: "case-google-maps-improvement",
    slug: "google-maps-indian-campus-navigation",
    track: "pm",
    level: "Intermediate",
    badge: "PM Case Study",
    industry: "Consumer Tech",
    company: "Google Maps",
    title: "Google Maps: Solving Last-50m Campus & Narrow-Lane Navigation",
    subtitle:
      "Enhancing two-wheeler & pedestrian accuracy in dense Indian neighborhoods and college campuses.",
    readTime: "10 min read",
    month: "Aug 2026",
    problemStatement:
      "Users navigating to large university campuses (like MANIT's 650-acre campus) or dense old-city lanes often get routed to closed service gates or dead-end alleys. Propose a product solution.",
    contextMetrics: [
      { label: "2W Share", value: "68% users" },
      { label: "Core Pain", value: "Closed gate routing" },
      { label: "Key Metric", value: "Arrival Accuracy" },
    ],
    frameworkUsed: "User Journey Mapping + Crowdsourced Verification Loop",
    walkthroughSteps: [
      {
        stepTitle: "1. Identify Root Data Gaps",
        detail:
          "Static road graphs miss time-of-day gate closures, pedestrian-only campus shortcuts, and landmark-based micro-directions.",
      },
      {
        stepTitle: "2. Design Campus Verified Entrances & Landmark Voice Prompts",
        detail:
          "Allow verified institutional maintainers & Local Guides to tag active gate hours, paired with 'Turn left after Kali Mata Mandir' landmark audio cues.",
      },
    ],
    keyTakeaways: [
      "Hyperlocal context (landmarks + gate schedules) outperforms raw GPS coordinates in India.",
    ],
    driveResourceIds: [
      "1WIGuNDc6FHn7iKQE3a8i680-xouEUhH5",
      "1iRf7OULM1gloqPegZ8TWg9LXr_6RgFG7",
    ],
  },
];

export const ARCHIVE_MONTHS = [
  "All Months",
  "Dec 2026",
  "Nov 2026",
  "Oct 2026",
  "Sep 2026",
  "Aug 2026",
];

export const FINANCE_MODULES = [
  {
    title: "3 Financial Statements in 15 Minutes",
    badge: "Core Foundation",
    summary:
      "How the Income Statement (P&L), Balance Sheet, and Cash Flow Statement connect — plus why profitable startups can still run out of cash.",
    formulas: [
      "Gross Margin = (Revenue − COGS) / Revenue",
      "EBITDA = Operating Income + Depreciation + Amortization",
      "Free Cash Flow = Operating Cash Flow − CapEx",
    ],
  },
  {
    title: "Unit Economics & SaaS / Consumer Metrics",
    badge: "Case Favorite",
    summary:
      "Essential ratios tested in PM, Growth, and Consulting interviews across D2C, Quick-Commerce, and B2B SaaS.",
    formulas: [
      "LTV = (ARPU × Gross Margin %) / Monthly Churn Rate",
      "CAC Payback = CAC / (ARPU × Gross Margin %)",
      "Net Revenue Retention (NRR) = (Start MRR + Expansion − Churn) / Start MRR",
    ],
  },
  {
    title: "Valuation & Capital Budgeting Basics",
    badge: "M&A & Finance",
    summary:
      "Evaluate acquisition targets, payback periods, and project ROI during strategy and M&A rounds.",
    formulas: [
      "EV / EBITDA Multiple = Enterprise Value / EBITDA",
      "NPV = Σ [Cash Flow_t / (1 + r)^t] − Initial Investment",
      "ROI = (Net Gain from Investment / Cost) × 100%",
    ],
  },
];

export const RESUME_CHECKLIST = {
  dos: [
    "Use crisp XYZ bullets: 'Accomplished [X] as measured by [Y], by doing [Z]'",
    "Quantify impact with %, ₹/$ revenue, users impacted, or hours saved",
    "Highlight Product/Case competitions (Flipkart WiRED, Accenture, ProdCon Consilium) & leadership spikes",
    "Keep formatting strictly 1 page, clean sans-serif font, consistent alignment, PDF export",
    "Tailor top keywords to track: PRDs, SQL, Figma, A/B Testing (PM) or Market Sizing, Financial Modeling, Excel (Consulting)",
  ],
  donts: [
    "Avoid vague responsibilities like 'Worked on team project' or 'Responsible for marketing'",
    "Never include multi-column flashy skill progress bars that break ATS parsers",
    "Avoid crowding margins (<0.4 in) or tiny sub-9pt text",
    "Don't list generic buzzwords without concrete proof or portfolio links",
  ],
};
