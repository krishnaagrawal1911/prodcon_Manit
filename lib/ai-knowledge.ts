import {
  ALL_CASE_STUDIES,
  COMPARISON_ROWS,
  RELATED_COMPANIES,
} from "./home-trending-data";
import { PM_CHEAT_SHEET, PM_QUIZ, PM_ROADMAP } from "./pm-data";
import {
  CONSULTING_CHEAT_SHEET,
  CONSULTING_QUIZ,
  CONSULTING_ROADMAP,
} from "./consulting-data";
import {
  AI_PM_GUIDE,
  CONSULTING_DRIVE_RESOURCES,
  FINANCE_MODULES,
  GUESSTIMATE_BENCHMARKS,
  GUESSTIMATE_EXAMPLES,
  INDUSTRY_PRIMERS,
  PM_DRIVE_RESOURCES,
  PPT_SLIDE_TEMPLATES,
  PRD_SECTIONS,
  RESUME_CHECKLIST,
} from "./resources-data";
import { CaseStudy, CheatSheetTerm, RoadmapModule } from "./types";

export interface LocalAiReply {
  answer: string;
  suggestions: string[];
}

interface KnowledgeEntry {
  keywords: string[];
  answer: string;
  suggestions: string[];
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "what",
  "which",
  "who",
  "when",
  "where",
  "why",
  "how",
  "can",
  "could",
  "should",
  "would",
  "do",
  "does",
  "did",
  "tell",
  "me",
  "about",
  "explain",
  "give",
  "show",
  "find",
  "help",
  "for",
  "in",
  "on",
  "of",
  "to",
  "from",
  "with",
  "and",
  "or",
  "my",
  "i",
  "you",
  "we",
  "it",
  "this",
  "that",
  "please",
  "ka",
  "ki",
  "ke",
  "kya",
  "hai",
  "kaise",
  "batao",
  "samjhao",
  "karo",
  "de",
  "do",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+&/\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function scoreTokens(tokens: string[], haystack: string): number {
  if (tokens.length === 0) return 0;
  const hay = haystack.toLowerCase();
  let score = 0;
  for (const tok of tokens) {
    const escaped = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`\\b${escaped}\\b`, "i").test(hay)) {
      score += tok.length >= 5 ? 4 : 3;
    } else if (tok.length >= 4 && hay.includes(tok)) {
      score += 2;
    }
  }
  return score;
}

function formatCaseStudyReply(c: CaseStudy): LocalAiReply {
  const metrics = c.contextMetrics
    .slice(0, 4)
    .map((m) => `• **${m.label}**: ${m.value}`)
    .join("\n");
  const steps = c.walkthroughSteps
    .slice(0, 3)
    .map((s) => `• **${s.stepTitle}**: ${s.detail}`)
    .join("\n");
  const takeaways = c.keyTakeaways.map((t) => `• ${t}`).join("\n");

  return {
    answer: `**${c.title}** (${c.company} • ${c.industry} • ${c.level})

**Framework:** ${c.frameworkUsed}

**Key Context Metrics:**
${metrics}

**Core Walkthrough:**
${steps}

**Key Takeaways:**
${takeaways}`,
    suggestions: [
      c.track === "pm"
        ? "Give me a PM practice drill"
        : "Give me a Consulting practice drill",
      `Explain ${c.frameworkUsed.split("+")[0].trim()}`,
      "Suggest a 4-week study plan",
    ],
  };
}

function formatCheatSheetReply(
  item: CheatSheetTerm,
  trackLabel: "Product Management" | "Consulting"
): LocalAiReply {
  return {
    answer: `**${item.term}** (${trackLabel} • ${item.category})

**Definition:** ${item.shortDef}

**Practical Example:** ${item.example}`,
    suggestions: [
      trackLabel === "Product Management"
        ? "Give me a PM practice drill"
        : "Give me a Consulting practice drill",
      "PM vs Consulting: which should I pick?",
      "Suggest a 4-week study plan",
    ],
  };
}

function formatModuleReply(
  mod: RoadmapModule,
  trackLabel: "Product Management" | "Consulting",
  level: string
): LocalAiReply {
  const notes = mod.studyNotes.map((n) => `• ${n}`).join("\n");
  return {
    answer: `**${mod.title}** (${trackLabel} • ${level} • ${mod.duration})

${mod.summary}

**Key Study Notes:**
${notes}

**Hands-on Deliverable:** ${mod.deliverable}`,
    suggestions: [
      `Suggest a 4-week ${trackLabel} study plan`,
      `Give me a ${trackLabel} practice drill`,
      "Explain MECE & Issue Trees",
    ],
  };
}

function buildStudyPlanReply(q: string): LocalAiReply {
  const wantsPm = /\b(pm|product\w*)\b/i.test(q);
  const wantsConsulting = /\b(consult\w*|strategy|case\w*)\b/i.test(q);

  if (wantsConsulting && !wantsPm) {
    return {
      answer: `**4-Week Consulting Prep Roadmap (PMC Ace):**

• **Week 1 — Structuring & Math:** Master MECE, Issue Trees, and Minto Pyramid (*Consulting Beginner Modules 1–2*), plus memorize India demographic benchmarks.
• **Week 2 — Profitability & Unit Economics:** Drill \`Profit = Revenue − Cost\`, contribution margin, and breakeven cases (*zepto* & *starbucks* cases).
• **Week 3 — Market Entry & Guesstimates:** Practice 3C/4P/Porter's 5 Forces + 5 bottom-up & top-down guesstimates from **Resources Hub**.
• **Week 4 — M&A, Pricing & Synthesis:** Solve expert M&A synergy cases, review IIM A/B/C transcripts in **Drive Vault**, and time 20-min mock synthesis.`,
      suggestions: [
        "Give me a Consulting practice drill",
        "Explain MECE & Issue Trees",
        "How to approach guesstimates?",
      ],
    };
  }

  if (wantsPm && !wantsConsulting) {
    return {
      answer: `**4-Week Product Management Prep Roadmap (PMC Ace):**

• **Week 1 — Product Thinking & Discovery:** Complete *PM Beginner Modules 1–2* (UX/Tech/Business, Double Diamond, JTBD, The Mom Test) and write 1 app teardown.
• **Week 2 — PRDs & Prioritization:** Draft a crisp 1-page PRD (Goals, Non-Goals, Edge Cases) and practice **RICE, MoSCoW & Kano** trade-offs.
• **Week 3 — Metrics, Funnels & RCA:** Master North Star + Guardrail metrics, AARRR, and Android-vs-iOS DAU drop RCA drills (*Spotify* & *Flipkart* cases).
• **Week 4 — Growth, Pricing & AI PM:** Study **Flipkart WiRED PPI**, Experimentation (A/B tests), and AI PM (RAG, Evals, Token unit economics).`,
      suggestions: [
        "Give me a PM practice drill",
        "How do I write a PRD?",
        "How to solve a DAU drop (RCA)?",
      ],
    };
  }

  return {
    answer: `**4-Week Dual PM + Consulting Starter Plan (PMC Ace):**

• **Week 1 — Shared Core:** Learn MECE issue trees + User Discovery (JTBD, Mom Test) — structured problem solving powers both tracks.
• **Week 2 — Execution & Math:** Write a 1-page **PRD** + practice **Profitability & Guesstimates** (India population, urban/rural splits, unit economics).
• **Week 3 — Case Teardowns:** Solve 2 PM teardowns (**Flipkart Discovery**, **Spotify India**) and 2 Consulting cases (**Zepto Unit Economics**, **Market Entry**).
• **Week 4 — Interview Polish:** Take both interactive Quizzes, review **3-Statement Finance**, and polish a quantified 1-page XYZ resume.`,
    suggestions: [
      "4-week Product Management study plan",
      "4-week Consulting study plan",
      "Quiz me on a PM or Consulting concept",
    ],
  };
}

function buildDrillReply(q: string, priorAssistantTexts: string[]): LocalAiReply {
  const wantsConsulting = /\b(consult|profit|market entry|mece|ebitda|guesstimate|finance)\b/i.test(q);
  const wantsPm = /\b(pm|product|prd|rice|rca|dau|metric|circles)\b/i.test(q);
  const wantsFinanceOrGuess = /\b(guesstimate|finance|ebitda|ltv|cac|sizing)\b/i.test(q);

  if (wantsFinanceOrGuess) {
    const unusedFin = FINANCE_MODULES.find(
      (f) => !priorAssistantTexts.some((t) => t.includes(f.title))
    );
    if (unusedFin) {
      return {
        answer: `**Quick Finance & Estimation Drill — ${unusedFin.title} (${unusedFin.badge}):**

**Try answering first:** How does **${unusedFin.title}** connect revenue, costs, or cash flow in a case?

**Summary:** ${unusedFin.summary}

**Key Equations to Know:**
${unusedFin.formulas.map((eq) => `• \`${eq}\``).join("\n")}

Want to test a live guesstimate? Estimate *daily quick-commerce orders in Bhopal*!`,
        suggestions: [
          "Show Bhopal quick-commerce guesstimate",
          "Give me another practice drill",
          "Explain LTV vs CAC",
        ],
      };
    }
  }

  const pool =
    wantsConsulting && !wantsPm
      ? CONSULTING_QUIZ
      : wantsPm && !wantsConsulting
      ? PM_QUIZ
      : [...PM_QUIZ, ...CONSULTING_QUIZ];

  const picked =
    pool.find((item) => !priorAssistantTexts.some((t) => t.includes(item.question))) ||
    pool[priorAssistantTexts.length % pool.length];

  const opts = picked.options
    .map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`)
    .join("\n");

  return {
    answer: `**Practice Interview Drill:**

**Question:** ${picked.question}

${opts}

**Answer:** **${String.fromCharCode(65 + picked.correctIndex)}. ${picked.options[picked.correctIndex]}**
**Why:** ${picked.explanation}`,
    suggestions: [
      "Give me another practice drill",
      "Give me a Consulting practice drill",
      "Quiz me on Guesstimates & Finance",
    ],
  };
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ["hi", "hello", "hey", "hii", "namaste", "help", "what can you do"],
    answer: `Hi! I'm **PMC Ace AI Mentor**. Ask me anything across Product Management & Strategy Consulting — no API key needed for built-in Q&A (or add your Gemini key via the key icon above for open-ended custom prompts):

• **PM Prep:** PRD writing, CIRCLES design, RICE/MoSCoW/Kano, North Star & Guardrails, RCA (DAU drop), A/B testing, Pricing, AI PM.
• **Consulting Prep:** MECE & Issue Trees, Profitability, Market Entry (3C/4P/Porter's), M&A Synergies, Guesstimates, Finance (EBITDA, Cash Flow).
• **Cases & Vault:** Ask about **Zepto**, **Flipkart WiRED PPI**, **Blinkit**, **Spotify**, **Netflix**, **RazorpayX**, **IIM Casebooks**, or ask for a **4-week study plan** / **practice drill**!`,
    suggestions: [
      "Suggest a 4-week study plan",
      "Give me a PM practice drill",
      "Explain Flipkart WiRED PPI case",
      "How to approach guesstimates?",
    ],
  },
  {
    keywords: ["pmc", "pmc ace", "ace", "what is this", "about"],
    answer: `**PMC Ace** is a focused Product Management & Strategy Consulting preparation hub covering two full tracks:

• **Product Management:** Beginner-to-Expert roadmaps (9 modules), 14 real PM case studies (including **Flipkart WiRED PPI Winner**, Spotify, Blinkit, Netflix, Meta), cheat sheets, and interactive quizzes.
• **Management & Strategy Consulting:** 9 structured modules, 10 consulting case studies (**Zepto Unit Economics**, RazorpayX, Airtel, FMCG), guesstimates, and industry primers.
• **Resources Hub & Drive Vault:** 6-slide PPT blueprints, 8-sector industry primers, 3-Statement Finance handbook, PRD/AI PM guides, and curated IIM/B-school casebooks.`,
    suggestions: [
      "PM vs Consulting: which should I pick?",
      "Suggest a 4-week study plan",
      "Which companies hire for PM & Consulting?",
    ],
  },
  {
    keywords: ["pm vs consulting", "difference", "compare", "which track", "which should i pick"],
    answer: `**Product Management vs Consulting — Quick Breakdown:**

${COMPARISON_ROWS.map((r) => `• **${r.dimension}:** *PM* — ${r.pm} | *Consulting* — ${r.consulting}`).join("\n")}

**Bottom line:** Choose **PM** if you want to own one product deeply with engineering & design; choose **Consulting** if you enjoy structured business math, fast-paced industry variety, and executive storytelling. Both share structured problem-solving at their core!`,
    suggestions: [
      "Suggest a 4-week PM study plan",
      "Suggest a 4-week Consulting study plan",
      "Which companies hire for PM & Consulting?",
    ],
  },
  {
    keywords: [
      "what is pm",
      "product manager",
      "product management",
      "double diamond",
      "jtbd",
      "mom test",
      "mvp",
      "pmf",
      "product market fit",
      "discovery",
    ],
    answer: `**Product Management & Discovery Essentials:**
A PM owns the **What** and **Why** at the intersection of **UX (Desirable)**, **Tech (Feasible)**, and **Business (Viable)**.

• **Double Diamond:** Explore *Discover → Define* (Problem Space) thoroughly before jumping into *Develop → Deliver* (Solution Space).
• **Jobs-To-Be-Done (JTBD):** *"When [situation], I want [motivation], so I can [expected outcome]."*
• **The Mom Test:** Ask about past real behavior (*"Walk me through the last time you ordered groceries"*) rather than hypotheticals (*"Would you use X?"*).
• **MVP & PMF:** Test your riskiest assumption with the smallest build; Product-Market Fit shows up as flattening retention cohorts and organic referrals.`,
    suggestions: [
      "How do I write a PRD?",
      "Explain CIRCLES product design framework",
      "Explain RICE prioritization",
    ],
  },
  {
    keywords: ["circles", "product design", "design question", "improve product", "favorite product"],
    answer: `**Cracking Product Design Interviews with CIRCLES:**

1. **C — Comprehend:** Clarify goal, platform, geography, and constraints (*"Are we optimizing engagement or monetization in India?"*).
2. **I — Identify Personas:** Pick 2–3 distinct cohorts (avoid vague "all users") and select 1 underserved priority segment.
3. **R — Report Needs:** Map user journey & 3–4 sharp pain points.
4. **C — Cut (Prioritize):** Pick the highest-severity pain point.
5. **L — List Solutions:** Brainstorm 3 creative ideas (1 safe, 1 bold/AI-powered, 1 ecosystem play).
6. **E — Evaluate Trade-offs:** Compare impact vs effort/risks (e.g., RICE) and define **North Star + Guardrail metrics**.
7. **S — Summarize:** Restate chosen persona, top solution, and rollout MVP.`,
    suggestions: [
      "Explain Netflix for Senior Citizens case",
      "Explain Meta Park Connect case",
      "Explain RICE prioritization",
    ],
  },
  {
    keywords: ["prd", "requirements", "user story", "user stories", "non-goals", "acceptance criteria"],
    answer: `**How to Write a Crisp 1-Page PRD (Product Requirements Document):**

${PRD_SECTIONS.map((s) => `• **${s.step}:** ${s.detail}`).join("\n")}`,
    suggestions: [
      "Explain RICE and MoSCoW",
      "What are guardrail metrics?",
      "AI Product Management basics",
    ],
  },
  {
    keywords: ["rice", "moscow", "kano", "ice", "prioritize", "prioritization", "backlog"],
    answer: `**Top Prioritization Frameworks for PMs:**

• **RICE Score** = \`(Reach × Impact × Confidence) / Effort\` — best for ranking quantitative roadmap ideas objectively.
• **MoSCoW** = *Must-have, Should-have, Could-have, Won't-have* — ideal for locking strict MVP sprint boundaries.
• **Kano Model** = Splits features into *Basic (Must-be)* (failure causes anger), *Performance (Linear)*, and *Delighters (Unexpected wow)*.
• **ICE Score** = \`Impact × Confidence × Ease\` — faster lightweight scoring for growth experiments.`,
    suggestions: [
      "How do I write a PRD?",
      "How to solve a DAU drop (RCA)?",
      "Give me a PM practice drill",
    ],
  },
  {
    keywords: [
      "north star",
      "metric",
      "metrics",
      "guardrail",
      "aarrr",
      "heart",
      "ab test",
      "a/b",
      "experiment",
      "retention",
      "churn",
      "cohort",
      "funnel",
      "conversion",
    ],
    answer: `**PM Metrics, Funnels & Experimentation:**

• **North Star Metric (NSM):** Single metric capturing real user value (Spotify: *Time Spent Listening*; Zepto: *Weekly Orders Delivered*). Always pair with **Guardrail Metrics** (uninstalls, crash rate, refund rate, latency).
• **AARRR Funnel:** Acquisition → Activation (*Aha! moment*) → Retention (D1/D7/D30 cohort curve) → Referral → Revenue.
• **HEART Framework:** Happiness, Engagement, Adoption, Retention, Task Success.
• **A/B Testing:** Define hypothesis, primary + guardrail metric, sample size & duration (min 1–2 full weekly cycles), and avoid peeking early (Novelty effect).`,
    suggestions: [
      "How to solve a DAU drop (RCA)?",
      "Explain Spotify India conversion case",
      "Give me a PM practice drill",
    ],
  },
  {
    keywords: ["rca", "root cause", "dau", "drop", "decline", "dropped"],
    answer: `**Step-by-Step Root Cause Analysis (RCA) — "Metric Dropped X%":**

1. **Clarify & Scope:** Exact metric definition, absolute vs %, timeframe (sudden vs gradual), platform (Android/iOS/Web), geography, and user segment (new vs repeat).
2. **Data Integrity Check:** Rule out logging/telemetry outages or denominator changes first.
3. **Internal Factors:** Recent app release, crash spikes, OTP/UPI payment gateway failures, broken search/recommendation ranker, pricing or UI changes.
4. **External Factors:** Seasonality/festivals/exams, competitor promo blitz, regulatory bans, ISP/network outages.
5. **Hypothesize & Validate:** Inspect funnel step-by-step (*Open → Search → Cart → Checkout*) to isolate the exact breaking step before proposing fixes.`,
    suggestions: [
      "Explain Flipkart Product Discovery case",
      "What are guardrail metrics?",
      "Give me a PM practice drill",
    ],
  },
  {
    keywords: ["pricing", "monetize", "monetization", "freemium", "subscription", "gtm", "go to market", "launch"],
    answer: `**Product Pricing, Monetization & Go-To-Market (GTM):**

• **3 Core Pricing Lenses:** *Cost-plus* (margin floor), *Competitor-anchored* (market ceiling), and *Value-based* (willingness to pay — best for SaaS & tech).
• **Models:** Freemium (Spotify/Notion), Tiered SaaS (per seat/usage), Take-rate / Commission (marketplaces like Swiggy/Zomato), Subscriptions / Loyalty (Zomato Gold).
• **GTM Launch Checklist:** Target Beachhead ICP → Positioning & Messaging → Acquisition Channels (Organic, Referral, Paid, Partnerships) → Beta Rollout → Launch North Star + CAC Payback tracking.`,
    suggestions: [
      "Explain Spotify India conversion case",
      "Explain Market Entry & 3C/4P",
      "Explain LTV vs CAC",
    ],
  },
  {
    keywords: ["ai", "ai pm", "llm", "rag", "eval", "evals", "fine-tuning", "agent", "genai", "api", "system design", "tech for pm", "token"],
    answer: `**AI Product Management & Tech Fundamentals:**

${AI_PM_GUIDE.map((item) => `• **${item.pillar}:** ${item.points.join(" ")}`).join("\n")}

• **Tech Basics for PM Interviews:** Know 3-tier architecture (Client ↔ API Gateway ↔ Service/DB), REST vs WebSockets, Latency vs Throughput, Caching (Redis), and SQL vs NoSQL trade-offs.`,
    suggestions: [
      "How do I write a PRD?",
      "Explain FMCG AI & Digital Supply Chain case",
      "Show PM Drive books & guides",
    ],
  },
  {
    keywords: ["mece", "issue tree", "pyramid", "so-what", "so what", "structure", "structuring", "hypothesis"],
    answer: `**MECE, Issue Trees & Minto Pyramid Principle:**

• **MECE** (*Mutually Exclusive, Collectively Exhaustive*): Zero overlap between branches, zero gaps in total coverage. Example: \`0–18 | 19–35 | 36–60 | 60+\` is MECE; \`Students | Techies | Metro Users\` overlaps!
• **Issue Tree:** Breaks an ambiguous problem into math or logical drivers (e.g., \`Profit = Revenue − Costs\`).
• **Hypothesis-Driven Solving:** State your working hypothesis early, test the biggest branch first, and prune dead branches cleanly.
• **Minto Pyramid Principle:** Lead executive synthesis with your **Recommendation ("Answer First")**, backed by 2–3 quantified pillars and key risks.`,
    suggestions: [
      "How to solve a profitability case?",
      "How to approach guesstimates?",
      "Give me a Consulting practice drill",
    ],
  },
  {
    keywords: ["profitability", "profit", "cost", "revenue", "breakeven", "contribution margin", "unit economics", "aov", "payback"],
    answer: `**Profitability & Unit Economics Framework:**

Start with: **Profit = (Price × Volume) − (Fixed Costs + Variable Costs)**
• **Revenue Drivers:** Check price realization, order frequency, discount leakage, and **product/channel mix shift** (high-volume low-margin SKUs diluting profit).
• **Cost Drivers:** Fixed (store/dark-store rent, core tech, corporate SG&A) vs Variable (COGS, packaging, rider payout, payment MDR, returns).
• **Core Unit Metrics:**
  - \`Contribution Margin (CM) = Net Revenue/order − Variable Cost/order\`
  - \`Breakeven Volume = Fixed Costs / CM\`
  - \`CAC Payback (months) = CAC / (Monthly ARPU × Gross Margin %)\``,
    suggestions: [
      "Explain Zepto Unit Economics case",
      "Explain 3-Statement Finance basics",
      "Give me a Consulting practice drill",
    ],
  },
  {
    keywords: ["guesstimate", "market sizing", "tam", "sam", "som", "estimate", "sizing", "bhopal", "delhi"],
    answer: `**How to Ace Guesstimates & Market Sizing:**

**1. Key India Benchmarks to Memorize:**
${GUESSTIMATE_BENCHMARKS.slice(0, 6).map((b) => `• **${b.label}:** ${b.value} (${b.note})`).join("\n")}

**2. 4-Step Execution:** Clarify geography/timeframe/units → Pick **Top-Down** (Population funnel) or **Bottom-Up** (Supply capacity bottleneck) → State round assumptions explicitly → Sanity-check per-capita output!

**3. Worked Examples Available in Resources Hub:**
${GUESSTIMATE_EXAMPLES.map((g) => `• **${g.title}** (*${g.approach}*): ${g.steps[g.steps.length - 1]}`).join("\n")}`,
    suggestions: [
      "Show Bhopal quick-commerce guesstimate",
      "Explain Market Entry & 3C/4P",
      "Quiz me on Guesstimates & Finance",
    ],
  },
  {
    keywords: [
      "market entry",
      "3c",
      "4p",
      "porter",
      "five forces",
      "m&a",
      "synergy",
      "merger",
      "acquisition",
      "bcg matrix",
      "ansoff",
      "swot",
      "value chain",
    ],
    answer: `**Market Entry, M&A & Strategy Frameworks:**

• **Market Entry 4-Pillar Check:**
  1. *Market Attractiveness:* TAM/SAM/SOM, growth %, margin pool.
  2. *Competition (Porter's 5 Forces):* Rivalry, New Entrants, Substitutes, Buyer Power, Supplier Power.
  3. *Capabilities (3C):* Company strengths, Customer pain, Competitor white spaces.
  4. *Entry Mode & GTM (4P):* Build organically vs Acquire vs JV/Partnership + Product, Price, Place, Promotion.
• **M&A Cases:** \`Deal Value = Standalone Value + Revenue Synergies (cross-sell/geo) + Cost Synergies (shared supply chain/SG&A) − Integration & Cultural Risk\`.
• **Growth Matrices:** *Ansoff* (Market Penetration, Market Dev, Product Dev, Diversification) & *BCG* (Stars, Cash Cows, Question Marks, Dogs).`,
    suggestions: [
      "Explain RazorpayX B2B expansion case",
      "Explain MECE & Issue Trees",
      "Give me a Consulting practice drill",
    ],
  },
  {
    keywords: ["finance", "p&l", "income statement", "balance sheet", "cash flow", "ebitda", "working capital", "ltv", "cac", "roe", "roce", "dcf"],
    answer: `**3-Statement Finance & Ratios Essentials:**

${FINANCE_MODULES.map(
  (f) => `• **${f.title}:** ${f.summary} (Key: \`${f.formulas[0]}\`)`
).join("\n")}

**Must-Know Ratios:**
• \`LTV = (ARPU × Gross Margin %) / Monthly Churn\` (Healthy target: **LTV:CAC ≥ 3:1**)
• \`Free Cash Flow = Operating Cash Flow − CapEx\`
• \`Working Capital = Current Assets − Current Liabilities\``,
    suggestions: [
      "Quiz me on Guesstimates & Finance",
      "How to solve a profitability case?",
      "Explain Zepto Unit Economics case",
    ],
  },
  {
    keywords: ["pei", "behavioral", "star", "why consulting", "why pm", "tell me about yourself", "strength", "weakness", "conflict", "leadership"],
    answer: `**Behavioral / PEI & Fit Interview Guide (STAR-L):**

• **Structure Every Story with STAR-L:** *Situation* (20s) → *Task* (your specific ownership) → *Action* (what *you* did, trade-offs, stakeholder alignment) → *Result* (quantified impact) → *Learning*.
• **"Why PM?"** Highlight user empathy, structured prioritization, shipping/building ownership, and analytical product curiosity (reference a product teardown you wrote!).
• **"Why Consulting?"** Highlight structured problem solving (MECE), steep multi-industry learning curve, client impact, and teamwork under tight deadlines.
• **Prep 4 Core Stories:** Leadership/Initiative, Conflict Resolution, Failure & Recovery, and Measurable Analytical Impact.`,
    suggestions: [
      "How to make an interview-ready resume?",
      "Suggest a 4-week study plan",
      "Which companies hire for PM & Consulting?",
    ],
  },
  {
    keywords: ["resume", "cv", "ats", "ppt", "deck", "slide", "action title", "competition"],
    answer: `**Resume & Case Competition PPT Blueprint:**

**1-Page Resume Rules:**
${RESUME_CHECKLIST.dos.slice(0, 3).map((d) => `• ${d}`).join("\n")}

**6-Slide Competition Deck Structure:**
${PPT_SLIDE_TEMPLATES.map((s) => `• **${s.slide}:** ${s.purpose}`).join("\n")}`,
    suggestions: [
      "Explain Flipkart WiRED PPI case",
      "Show PM & Consulting Drive books",
      "Behavioral / PEI interview guide",
    ],
  },
  {
    keywords: ["company", "companies", "hiring", "recruiters", "google", "mckinsey", "bain", "bcg", "atlassian", "amazon"],
    answer: `**Top Companies & Interview Focus:**

${RELATED_COMPANIES.map(
  (g) =>
    `**${g.label}:**\n` +
    g.companies.map((c) => `• **${c.name}** — ${c.focus}`).join("\n")
).join("\n\n")}`,
    suggestions: [
      "Suggest a 4-week study plan",
      "Explain Flipkart WiRED PPI case",
      "Give me a PM practice drill",
    ],
  },
  {
    keywords: ["book", "books", "casebook", "iim", "drive", "pdf", "resources", "material"],
    answer: `**Top Books & Casebooks in PMC Ace Drive Vault:**

**Product Management:**
${PM_DRIVE_RESOURCES.slice(0, 5).map((r) => `• **${r.title}** (*${r.category}*) — ${r.summary}`).join("\n")}

**Consulting:**
${CONSULTING_DRIVE_RESOURCES.slice(0, 5).map((r) => `• **${r.title}** (*${r.category}*) — ${r.summary}`).join("\n")}

Open any of these directly from **Resources Hub → Google Drive Prep Vault** or the PM/Consulting track pages!`,
    suggestions: [
      "Suggest a 4-week study plan",
      "Explain MECE & Issue Trees",
      "How do I write a PRD?",
    ],
  },
];

function searchDynamicSiteContent(question: string): {
  score: number;
  reply: LocalAiReply;
} | null {
  const tokens = tokenize(question);
  if (tokens.length === 0) return null;

  let bestScore = 0;
  let bestReply: LocalAiReply | null = null;

  // 1. Search Case Studies (24 cases)
  for (const c of ALL_CASE_STUDIES) {
    const titleScore = scoreTokens(tokens, `${c.company} ${c.title} ${c.badge}`);
    const bodyScore = scoreTokens(
      tokens,
      `${c.subtitle} ${c.industry} ${c.frameworkUsed} ${c.problemStatement}`
    );
    const total = titleScore * 2 + bodyScore;
    if (total > bestScore) {
      bestScore = total;
      bestReply = formatCaseStudyReply(c);
    }
  }

  // 2. Search Cheat Sheet Terms
  const allTerms: Array<{
    term: CheatSheetTerm;
    track: "Product Management" | "Consulting";
  }> = [
    ...PM_CHEAT_SHEET.map((term) => ({
      term,
      track: "Product Management" as const,
    })),
    ...CONSULTING_CHEAT_SHEET.map((term) => ({
      term,
      track: "Consulting" as const,
    })),
  ];
  for (const entry of allTerms) {
    const nameScore = scoreTokens(tokens, entry.term.term) * 3;
    const defScore = scoreTokens(
      tokens,
      `${entry.term.shortDef} ${entry.term.example} ${entry.term.category}`
    );
    const total = nameScore + defScore;
    if (total > bestScore) {
      bestScore = total;
      bestReply = formatCheatSheetReply(entry.term, entry.track);
    }
  }

  // 3. Search Industry Primers
  const wantsIndustry = /\b(industry|sector|primer|market size)\b/i.test(question);
  for (const p of INDUSTRY_PRIMERS) {
    const sectorHits = scoreTokens(tokens, p.sector);
    const total =
      sectorHits * (wantsIndustry ? 4 : 3) +
      scoreTokens(tokens, `${p.marketSize} ${p.valueChain} ${p.keyPlayers} ${p.driversAndRisks}`);
    if (sectorHits > 0 && total > bestScore) {
      bestScore = total;
      bestReply = {
        answer: `**Industry Primer — ${p.sector}**

• **Market Size & Growth:** ${p.marketSize}
• **Value Chain:** ${p.valueChain}
• **Key Players:** ${p.keyPlayers}
• **Drivers & Risks:** ${p.driversAndRisks}`,
        suggestions: [
          "Explain Market Entry & 3C/4P",
          "How to approach guesstimates?",
          "Give me a Consulting practice drill",
        ],
      };
    }
  }

  // 4. Search Roadmap Modules
  const allModules: Array<{
    mod: RoadmapModule;
    track: "Product Management" | "Consulting";
    level: string;
  }> = [
    ...PM_ROADMAP.flatMap((tier) =>
      tier.modules.map((mod) => ({
        mod,
        track: "Product Management" as const,
        level: tier.level,
      }))
    ),
    ...CONSULTING_ROADMAP.flatMap((tier) =>
      tier.modules.map((mod) => ({
        mod,
        track: "Consulting" as const,
        level: tier.level,
      }))
    ),
  ];
  for (const entry of allModules) {
    const total =
      scoreTokens(tokens, entry.mod.title) * 2 +
      scoreTokens(
        tokens,
        `${entry.mod.summary} ${entry.mod.topics.join(" ")} ${entry.mod.studyNotes.join(" ")}`
      );
    if (total > bestScore) {
      bestScore = total;
      bestReply = formatModuleReply(entry.mod, entry.track, entry.level);
    }
  }

  // 5. Search Guesstimate Examples directly
  for (const g of GUESSTIMATE_EXAMPLES) {
    const total = scoreTokens(tokens, `${g.title} ${g.approach} ${g.steps.join(" ")}`) * 2;
    if (total > bestScore) {
      bestScore = total;
      bestReply = {
        answer: `**Worked Guesstimate — ${g.title}** (*${g.approach}*)

${g.steps.map((s, idx) => `${idx + 1}. ${s}`).join("\n")}`,
        suggestions: [
          "How to approach guesstimates?",
          "Give me a Consulting practice drill",
          "Explain 3-Statement Finance basics",
        ],
      };
    }
  }

  return bestReply && bestScore >= 4 ? { score: bestScore, reply: bestReply } : null;
}

export function answerBasicQuestion(
  question: string,
  priorAssistantTexts: string[] = []
): LocalAiReply {
  const q = question.toLowerCase().trim();

  // Priority 1: Study Plan / Starter Path / Practice Drills
  if (
    /\b(study plan|4-week|4 week|prep plan|where should a beginner start|beginner start|roadmap plan)\b/i.test(
      q
    )
  ) {
    return buildStudyPlanReply(q);
  }

  if (/\b(drill|drills|quiz me|practice question|test me|give me another|mock question)\b/i.test(q)) {
    return buildDrillReply(q, priorAssistantTexts);
  }

  // Priority 2: Score Curated Knowledge Base
  let bestKbEntry: KnowledgeEntry | null = null;
  let bestKbScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (kw.includes(" ")) {
        if (q.includes(kw)) score += kw.split(" ").length * 3;
      } else if (new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(q)) {
        score += 4;
      } else if (q.includes(kw) && kw.length >= 4) {
        score += 2;
      }
    }
    if (score > bestKbScore) {
      bestKbScore = score;
      bestKbEntry = entry;
    }
  }

  // Priority 3: Score Dynamic Site Content (Cases, Terms, Primers, Modules, Guesstimates)
  const dynamicMatch = searchDynamicSiteContent(question);

  // Pick whichever is more specific (prefer dynamic case/term match when user names a specific company/term)
  if (dynamicMatch && (!bestKbEntry || dynamicMatch.score > bestKbScore + 2)) {
    return dynamicMatch.reply;
  }

  if (bestKbEntry && bestKbScore >= 2) {
    return {
      answer: bestKbEntry.answer,
      suggestions: bestKbEntry.suggestions,
    };
  }

  if (dynamicMatch) {
    return dynamicMatch.reply;
  }

  // Smart fallback with topic ideas & Gemini key hint
  return {
    answer: `I didn't find an exact match for **"${question.trim()}"** in the built-in offline library, but here is what I can walk you through right away:

• **Specific Cases:** Ask about *Zepto*, *Flipkart WiRED PPI*, *Blinkit*, *Spotify*, *RazorpayX*, *Netflix*, *Meta*, *Starbucks*, or *FMCG Analytics*.
• **PM Topics:** *PRD writing*, *CIRCLES design*, *RICE / Kano / MoSCoW*, *North Star & Guardrail metrics*, *RCA (DAU drop)*, *A/B Testing*, *Pricing*, *AI PM*.
• **Consulting & Finance:** *MECE & Issue Trees*, *Profitability*, *Market Entry (3C/4P/Porter's)*, *M&A*, *Guesstimates*, *EBITDA / Cash Flow / LTV:CAC*.
• **Open-Ended Custom Prompts:** Click the **key icon** in the top bar of this chat to paste a free Gemini API key for live open-ended answers on any custom prompt!`,
    suggestions: [
      "Suggest a 4-week study plan",
      "Give me a PM practice drill",
      "Explain Flipkart WiRED PPI case",
      "How to approach guesstimates?",
    ],
  };
}
