import { CheatSheetTerm, QuizQuestion, RoadmapTier } from "./types";

export const PM_ROADMAP: RoadmapTier[] = [
  {
    level: "Beginner",
    tagline: "Core foundations from user empathy to your very first PRD.",
    bullets: [
      "What is a Product Manager?",
      "Product lifecycle & discovery",
      "User stories & Agile basics",
    ],
    modules: [
      {
        id: "pm-b1",
        title: "Module 1: What is a Product Manager?",
        duration: "45 min",
        summary:
          "Understand the intersection of User Experience, Business Strategy, and Engineering — and how PMs lead without formal authority.",
        topics: [
          "The PM role vs Project Manager vs Product Owner",
          "Product thinking & user empathy interviews",
          "Identifying real user pain points vs feature requests",
        ],
        studyNotes: [
          "A Product Manager owns the 'What' and 'Why' at the intersection of UX (desirable), Tech (feasible), and Business (viable)—unlike Project Managers who focus on timelines/delivery.",
          "Always separate symptoms/feature requests ('Add a dark mode button') from underlying user pain ('Students read late at night in hostels and strain their eyes').",
          "Use The Mom Test during discovery: ask about past behavior ('Walk me through the last time you ordered food with friends') instead of hypothetical opinions ('Would you use feature X?').",
        ],
        deliverable: "Write a 1-page teardown of an app you use daily at MANIT (e.g., UPI, Zomato, or Swiggy).",
      },
      {
        id: "pm-b2",
        title: "Module 2: Product Lifecycle & Discovery",
        duration: "60 min",
        summary:
          "Learn how products move from 0→1 discovery and MVP validation through growth, maturity, and iteration.",
        topics: [
          "Double Diamond discovery framework",
          "MVP scoping & hypothesis testing",
          "User personas & Jobs-To-Be-Done (JTBD)",
        ],
        studyNotes: [
          "Double Diamond splits work into Discover → Define (Problem Space) and Develop → Deliver (Solution Space)—never jump to wireframes before validating the problem.",
          "Jobs-To-Be-Done (JTBD): 'When [situation], I want to [motivation], so I can [expected outcome].' Focus on the progress the user wants, not demographics alone.",
          "An MVP (Minimum Viable Product) tests your riskiest assumption with minimal engineering—sometimes a WhatsApp concierge flow or clickable prototype beats 4 weeks of coding.",
        ],
        deliverable: "Define 2 user personas and an MVP feature cut for a campus carpool app.",
      },
      {
        id: "pm-b3",
        title: "Module 3: User Stories, PRDs & Agile Basics",
        duration: "75 min",
        summary:
          "Write crisp Product Requirements Documents (PRDs), user stories, acceptance criteria, and sprint rituals.",
        topics: [
          "Anatomy of a high-impact PRD",
          "Writing 'As a [user], I want [action] so that [value]' stories",
          "Scrum ceremonies, backlog grooming & edge cases",
        ],
        studyNotes: [
          "Every high-signal PRD covers 6 blocks: Context & 'Why Now', Goals + North Star + Guardrail Metrics, Explicit Non-Goals, Personas & User Stories, Flows & Edge Cases, and Rollout/Experiment Plan.",
          "Explicit Non-Goals prevent mid-sprint scope creep by aligning PM, Design, and Engineering on what is intentionally deferred to v2.",
          "Edge cases separate junior PMs from great ones: always specify empty states, slow 3G/offline retries, payment failures, and permission denials.",
        ],
        deliverable: "Draft a mini-PRD for adding group order splitting inside a food delivery app.",
      },
    ],
  },
  {
    level: "Intermediate",
    tagline: "Prioritize ruthlessly, diagnose metric drops, and ship roadmaps.",
    bullets: [
      "Prioritization: RICE, MoSCoW",
      "Metrics, funnels & KPIs",
      "Roadmaps & Tech for PMs",
    ],
    modules: [
      {
        id: "pm-i1",
        title: "Module 4: Prioritization Frameworks (RICE, MoSCoW, Kano)",
        duration: "50 min",
        summary:
          "Say no gracefully using quantitative scoring models that align engineering effort with business impact.",
        topics: [
          "RICE scoring: Reach × Impact × Confidence / Effort",
          "MoSCoW & Value-vs-Effort 2×2 matrix",
          "Kano model: Basic, Performance, Delighter features",
        ],
        studyNotes: [
          "RICE = (Reach × Impact × Confidence%) / Effort (person-months). Use Impact scales like 3 (massive), 2 (high), 1 (medium), 0.5 (low) and Confidence 100%/80%/50%.",
          "Kano Model maps features into Basic Threshold (expected table stakes like UPI reliability), Performance (linear satisfaction like faster delivery), and Excitement/Delighters.",
          "Without an explicit product vision, prioritization frameworks fail—teams end up scoring vanity features requested by the loudest stakeholder.",
        ],
        deliverable: "Score 6 backlog features for an ed-tech platform using RICE.",
      },
      {
        id: "pm-i2",
        title: "Module 5: Metrics, North Star & Root Cause Analysis",
        duration: "75 min",
        summary:
          "Design Pirate Metrics (AARRR), Google HEART, and solve 'DAU dropped 15%' interview problems systematically.",
        topics: [
          "North Star Metric & counter-metrics (guardrails)",
          "AARRR funnel diagnostics & cohort retention",
          "Internal vs external RCA checklist (UI bug, seasonality, competitor)",
        ],
        studyNotes: [
          "A strong North Star Metric reflects core user value delivered AND drives long-term revenue (e.g., Time Spent Listening for Spotify; Weekly Delivered Orders for Blinkit).",
          "In Root Cause Analysis (RCA), always slice by Platform (iOS/Android/Web), Geography, User Cohort (New vs Returning), and Funnel Step before brainstorming fixes.",
          "Check Internal factors (recent deploy, crash spike, OTP/payment gateway outage, telemetry logging bug) before External factors (exams, festivals, rival promo).",
        ],
        deliverable: "Build a metric tree and RCA flowchart for a sudden drop in Spotify podcast plays.",
      },
      {
        id: "pm-i3",
        title: "Module 6: Roadmaps, Wireframes & Tech for PMs",
        duration: "80 min",
        summary:
          "Understand APIs, databases, system latency, A/B experimentation, and outcome-driven product roadmaps.",
        topics: [
          "Now / Next / Later outcome roadmaps",
          "Low-fidelity wireframing & user flow states",
          "REST APIs, caching, SQL basics & A/B significance",
        ],
        studyNotes: [
          "Outcome roadmaps ('Now / Next / Later' organized around KPI goals like reducing checkout abandonment) beat rigid Gantt feature-date charts.",
          "Tech literacy for PMs: understand client-server REST calls (GET/POST, status codes 2xx/4xx/5xx), caching (Redis) to cut latency, and SQL joins/group-by for self-serve funnel queries.",
          "In A/B testing, define sample size, primary metric, p-value (<0.05), and experiment duration (at least 1–2 weekly cycles) before launching.",
        ],
        deliverable: "Sketch a 3-screen wireframe flow and define API touchpoints for a feature.",
      },
    ],
  },
  {
    level: "Expert",
    tagline: "Master product strategy, AI PM workflows, GTM, and APM interviews.",
    bullets: [
      "Product strategy & AI PM",
      "Go-to-market & pricing",
      "Product sense & APM interviews",
    ],
    modules: [
      {
        id: "pm-e1",
        title: "Module 7: Product Strategy & AI Product Management",
        duration: "90 min",
        summary:
          "Build defensible moats, evaluate build-vs-buy, and design LLM/agentic features with evals and guardrails.",
        topics: [
          "Network effects, switching costs & ecosystem moats",
          "AI PM stack: RAG vs fine-tuning, evals, latency & hallucinations",
          "Evaluating GenAI ROI for consumer & B2B SaaS",
        ],
        studyNotes: [
          "AI PMs operate across 3 tracks: AI-Enabled PM (using AI workflows), Applied AI PM (building LLM/RAG features inside products), and Core AI PM (training models/infra).",
          "Start with Prompting → RAG (Retrieval-Augmented Generation for fresh private docs with source citations) before investing in costly Fine-Tuning.",
          "Build Evals early (golden test dataset checking accuracy, groundedness, latency, and token cost per task) and design graceful fallback UX for probabilistic failures.",
        ],
        deliverable: "Design an AI feature PRD including offline eval metrics and fallback UX.",
      },
      {
        id: "pm-e2",
        title: "Module 8: Go-To-Market (GTM) & Pricing Strategy",
        duration: "65 min",
        summary:
          "Plan phased launches, tier monetization (Freemium, Usage-based, Bundling), and CAC/LTV economics.",
        topics: [
          "Value-based vs cost-plus vs competitor pricing",
          "Beta → Waitlist → Tier-1 launch playbooks",
          "Payback period, LTV:CAC & expansion MRR",
        ],
        studyNotes: [
          "Value-based pricing captures a fair share of customer ROI (e.g., 10–20% of hours/rupees saved) instead of anchoring blindly on server cost.",
          "SaaS health rule of thumb: LTV:CAC ≥ 3:1 and CAC Payback < 12 months; Net Revenue Retention (NRR) > 110% signals strong expansion moat.",
          "In India's price-sensitive consumer markets, micro-sachets (weekly/daily passes) + UPI Autopay often unlock higher conversion than annual-only plans.",
        ],
        deliverable: "Create a 90-day GTM launch and pricing matrix for RazorpayX's mid-market suite.",
      },
      {
        id: "pm-e3",
        title: "Module 9: Product Sense & Case Interview Mastery",
        duration: "90 min",
        summary:
          "Practice timed 30-minute product design, guesstimate, and execution rounds from top APM/PM casebooks.",
        topics: [
          "CIRCLES method without sounding robotic",
          "Flipkart APM, Google, Meta & IIM PM case drills",
          "Structuring crisp trade-off & product critique answers",
        ],
        studyNotes: [
          "CIRCLES (Comprehend, Identify users, Report needs, Cut, List solutions, Evaluate trade-offs, Summarize) works best when conversational—always pause to align with the interviewer on target persona first.",
          "When proposing solutions, pitch 3 distinct ideas: 1 high-confidence MVP fix, 1 growth/engagement lever, and 1 bold moonshot—then explicitly pick one to build first.",
          "End every Product Design case with exact launch metrics, a counter-metric (guardrail), and key execution risks.",
        ],
        deliverable: "Solve 3 timed prompts from the IIMC, MDI & XLRI PM Casebooks.",
      },
    ],
  },
];


export const PM_CHEAT_SHEET: CheatSheetTerm[] = [
  {
    term: "MVP",
    shortDef: "Minimum Viable Product — smallest build that tests a core hypothesis.",
    example: "Launching a Google Form + WhatsApp MVP before coding a full marketplace.",
    category: "Discovery",
  },
  {
    term: "RICE",
    shortDef: "Prioritization score: (Reach × Impact × Confidence) / Effort.",
    example: "Scoring 4 roadmap ideas to decide Q1 engineering sprint order.",
    category: "Prioritization",
  },
  {
    term: "North Star",
    shortDef: "Single core metric capturing long-term value delivered to users.",
    example: "Airbnb: Nights Booked; Spotify: Time Spent Listening.",
    category: "Metrics",
  },
  {
    term: "PRD",
    shortDef: "Product Requirements Document aligning PM, Design, and Engineering.",
    example: "Includes problem, goals, non-goals, user flows, edge cases, and KPIs.",
    category: "Execution",
  },
  {
    term: "A/B Test",
    shortDef: "Controlled randomized experiment comparing Variant A vs Variant B.",
    example: "Testing checkout button copy with 50/50 split for statistical significance.",
    category: "Experimentation",
  },
  {
    term: "Churn",
    shortDef: "Percentage of active users or subscribers who stop using the product.",
    example: "Monthly SaaS churn = Lost Customers / Start-of-Month Customers.",
    category: "Metrics",
  },
  {
    term: "PMF",
    shortDef: "Product-Market Fit — strong organic demand and flattening retention curves.",
    example: "Sean Ellis rule: ≥40% of users say they'd be 'very disappointed' if product disappeared.",
    category: "Strategy",
  },
  {
    term: "HEART",
    shortDef: "Google UX metric framework: Happiness, Engagement, Adoption, Retention, Task Success.",
    example: "Evaluating a redesigned search bar across satisfaction & completion speed.",
    category: "Metrics",
  },
  {
    term: "JTBD",
    shortDef: "Jobs-To-Be-Done — focusing on the underlying outcome users 'hire' a product for.",
    example: "Students don't want a PDF viewer; they want to revise 3 chapters in 20 minutes.",
    category: "Discovery",
  },
  {
    term: "MoSCoW",
    shortDef: "Categorizing scope into Must-have, Should-have, Could-have, Won't-have.",
    example: "Locking Must-haves before a campus hackathon or sprint freeze.",
    category: "Prioritization",
  },
  {
    term: "DAU / MAU",
    shortDef: "Stickiness ratio measuring how often monthly active users return daily.",
    example: "WhatsApp sits >70%; B2B workflow tools often target 30–50%.",
    category: "Metrics",
  },
  {
    term: "Kano Model",
    shortDef: "Classifies features into Must-be (Basic), Performance, and Delighters.",
    example: "Fast checkout is Performance; surprise free sample on 10th order is Delighter.",
    category: "Prioritization",
  },
  {
    term: "CAC / LTV",
    shortDef: "Customer Acquisition Cost vs Lifetime Value — healthy SaaS/consumer ratio ≥ 1:3.",
    example: "If CAC is ₹400 and LTV is ₹1,800, unit economics support paid growth.",
    category: "Business",
  },
  {
    term: "Guardrail Metric",
    shortDef: "Counter-metric ensuring optimizing one goal doesn't break user trust or quality.",
    example: "Tracking page latency & unsubscribe rate while pushing notification click-throughs.",
    category: "Metrics",
  },
  {
    term: "AARRR",
    shortDef: "Pirate Metrics funnel: Acquisition, Activation, Retention, Referral, Revenue.",
    example: "Pinpointing drop-off between sign-up (Acquisition) and first order (Activation).",
    category: "Growth",
  },
  {
    term: "CIRCLES",
    shortDef: "Product design interview loop: Comprehend, Identify, Report, Cut, List, Evaluate, Summarize.",
    example: "Structuring 'Design an alarm clock for visually impaired travelers'.",
    category: "Interviews",
  },
];

export const PM_QUIZ: QuizQuestion[] = [
  {
    id: "pm-q1",
    question:
      "Which prioritization framework scores features by Reach, Impact, Confidence, and Effort?",
    options: ["MoSCoW", "RICE", "Kano Model", "SWOT"],
    correctIndex: 1,
    explanation:
      "RICE calculates a normalized priority score as (Reach × Impact × Confidence) / Effort so high-reach, low-effort wins surface cleanly.",
  },
  {
    id: "pm-q2",
    question:
      "Your food delivery app's DAU suddenly dropped 15% on Android yesterday while iOS stayed flat. What is your FIRST step in an RCA interview?",
    options: [
      "Propose a 20% discount campaign to win users back",
      "Redesign the home screen onboarding flow",
      "Check telemetry for a recent Android app release, crash spike, or payment gateway outage",
      "Benchmark competitor Swiggy's social media ads",
    ],
    correctIndex: 2,
    explanation:
      "Platform-specific sudden drops (Android-only) strongly signal an internal technical/release issue (SDK bug, crash, or login failure). Always isolate before proposing fixes.",
  },
  {
    id: "pm-q3",
    question:
      "Which metric is the strongest North Star Metric for Spotify (a music streaming platform)?",
    options: [
      "Total registered accounts",
      "App Store star rating",
      "Time spent listening per active user",
      "Number of songs uploaded to catalog",
    ],
    correctIndex: 2,
    explanation:
      "Time spent listening captures real user value delivered AND drives both ad inventory and premium conversion.",
  },
  {
    id: "pm-q4",
    question:
      "If you add aggressive push notifications to boost DAU, which guardrail metric should you watch most closely?",
    options: [
      "Server CPU clock speed",
      "Notification opt-out rate & app uninstalls",
      "Total lines of code shipped",
      "Office headcount growth",
    ],
    correctIndex: 1,
    explanation:
      "Guardrail metrics protect long-term user experience. Aggressive notifications often spike short-term opens while harming opt-outs and uninstalls.",
  },
  {
    id: "pm-q5",
    question:
      "In the AARRR Pirate Metrics funnel, what does 'Activation' mean for a quick-commerce app like Blinkit?",
    options: [
      "User sees an Instagram ad",
      "User completes their first successful delivery within 15 minutes",
      "User shares a referral code with friends",
      "User downloads the APK",
    ],
    correctIndex: 1,
    explanation:
      "Activation is the 'Aha! moment' where a new user first experiences the core value proposition — for quick-commerce, getting their first fast delivery.",
  },
  {
    id: "pm-q6",
    question:
      "In the Kano Model, what happens if a 'Basic / Must-be' feature (like reliable UPI checkout) fails?",
    options: [
      "Users remain neutral",
      "Users experience extreme dissatisfaction, even though working well earns little extra praise",
      "It turns into a viral delighter",
      "Retention increases automatically",
    ],
    correctIndex: 1,
    explanation:
      "Basic expectations are table stakes: users assume they work, so bugs cause severe drop-off, while perfection merely meets baseline expectations.",
  },
  {
    id: "pm-q7",
    question:
      "Why do strong PRDs explicitly include a 'Non-Goals / Out of Scope' section?",
    options: [
      "To make the document longer for stakeholders",
      "To prevent scope creep and align engineering on what is NOT being built in this milestone",
      "Because Agile prohibits user stories",
      "To hide technical debt",
    ],
    correctIndex: 1,
    explanation:
      "Explicit non-goals avoid late surprises during sprint execution and keep teams focused on the core hypothesis.",
  },
  {
    id: "pm-q8",
    question:
      "What is a healthy baseline LTV:CAC ratio commonly targeted by scalable SaaS/subscription products?",
    options: ["0.5 : 1", "1 : 1", "3 : 1 or higher", "1 : 10"],
    correctIndex: 2,
    explanation:
      "An LTV:CAC ratio of at least 3:1 indicates each rupee spent acquiring a customer returns sustainable margin after servicing and overhead.",
  },
];
