export interface LocalAiReply {
  answer: string;
  suggestions: string[];
}

interface KnowledgeEntry {
  keywords: string[];
  answer: string;
  suggestions: string[];
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ["prodcon", "manit", "club", "bhopal", "join", "what is this", "about"],
    answer: `**ProdCon MANIT** is the official Product Management & Consulting Club of Maulana Azad National Institute of Technology (NIT Bhopal).

We help MANIT students become placement- and competition-ready across two core tracks:
• **Product Management**: Beginner-to-Expert roadmaps, PRD & prioritization playbooks, product teardowns (Spotify, Blinkit, Flipkart), and interactive quizzes.
• **Management & Strategy Consulting**: MECE structuring, profitability & market-entry frameworks, guesstimates, and strategy case studies.

Start from the **Beginner Roadmap** on either track or explore **Trending Cases**!`,
    suggestions: [
      "PM vs Consulting: which should I pick?",
      "Where should a beginner start?",
      "Explain MECE & Issue Trees",
    ],
  },
  {
    keywords: ["pm vs consulting", "difference", "compare", "which track", "better"],
    answer: `**Product Management vs Consulting — Quick Breakdown:**

1. **Core Focus**: PMs build, ship, and grow *one* product end-to-end with engineers & designers. Consultants solve diverse strategic/operational problems across *multiple clients*.
2. **Core Skills**: PM relies on user empathy, prioritization (RICE/MoSCoW), metrics/RCA, and PRDs. Consulting relies on MECE issue trees, profitability/market entry math, and executive storytelling.
3. **Interviews**: PM interviews test Product Design, Root Cause Analysis (RCA), Metrics & Strategy. Consulting interviews test Profitability, Market Entry, Guesstimates, and Fit/PEI.
4. **Can you prep both at MANIT?** Yes! Problem structuring and user-centric thinking overlap heavily — check the **PM vs Consulting** table on the Home page.`,
    suggestions: [
      "Explain MECE & Issue Trees",
      "What is RICE prioritization?",
      "How do I start guesstimates?",
    ],
  },
  {
    keywords: ["what is pm", "product manager", "product management", "beginner pm", "start pm"],
    answer: `**Product Management 101:**
A Product Manager sits at the intersection of **Users (UX)**, **Business**, and **Technology** — responsible for deciding *what* to build and *why*, and aligning teams to deliver measurable user value.

**Recommended 3-Step Starter Path at ProdCon:**
1. Work through **Beginner Level** in the PM Roadmap (PM role, product lifecycle, user stories).
2. Practice writing a 1-page **PRD** (Problem, Goals, User Stories, Edge Cases, Success Metrics).
3. Teardown an Indian app you use daily (Blinkit, Spotify, Zomato) in our Case Studies section.`,
    suggestions: [
      "How do I write a PRD?",
      "Explain RICE and MoSCoW",
      "What is a North Star Metric?",
    ],
  },
  {
    keywords: ["prd", "requirements", "user story", "user stories", "agile", "mvp"],
    answer: `**How to Write a Crisp PRD (Product Requirements Document):**
A strong PRD keeps engineers, designers, and stakeholders aligned on scope and outcomes:
1. **Context & Problem Statement**: What user pain are we solving and why now?
2. **Goals & Success Metrics**: North Star metric + guardrail metrics.
3. **Non-Goals (Out of Scope)**: Crucial to prevent scope creep!
4. **User Personas & Stories**: *"As a [hostel student], I want [group UPI split] so that [I don't chase friends manually]."*
5. **User Flow, Wireframes & Edge Cases**: Empty states, failed payments, latency fallbacks.
6. **MVP Cut & Rollout Plan**: Smallest testable version to validate the core hypothesis.`,
    suggestions: [
      "Explain RICE prioritization",
      "What are guardrail metrics?",
      "How to solve a DAU drop (RCA)?",
    ],
  },
  {
    keywords: ["rice", "moscow", "kano", "prioritize", "prioritization"],
    answer: `**Top 3 Prioritization Frameworks for PMs:**
• **RICE Score** = \`(Reach × Impact × Confidence) / Effort\` — best when comparing many roadmap features quantitatively.
• **MoSCoW** = *Must-have, Should-have, Could-have, Won't-have* — ideal for locking MVP sprint scope under tight deadlines.
• **Kano Model** = Categorizes features into *Basic (Must-be)*, *Performance (More is better)*, and *Delighters (Unexpected wow)*.`,
    suggestions: [
      "How to solve a DAU drop (RCA)?",
      "What is a North Star Metric?",
      "How do I write a PRD?",
    ],
  },
  {
    keywords: ["north star", "metric", "metrics", "aarrr", "heart", "rca", "dau", "drop", "churn", "retention", "ltv", "cac"],
    answer: `**PM Metrics & Root Cause Analysis (RCA) Essentials:**
• **North Star Metric**: One metric capturing core value delivered (e.g., *Time Spent Listening* on Spotify, *Weekly Orders Delivered* on Zepto). Always pair with **Guardrail Metrics** (churn, app crashes, refund rate).
• **AARRR Funnel**: Acquisition → Activation → Retention → Referral → Revenue.
• **Solving an RCA ("DAU dropped 15%")**:
  1. Clarify scope (platform, region, user cohort, timeframe).
  2. Check **Internal Factors** first: recent app release, crash spikes, OTP/payment outage, broken tracking.
  3. Check **External Factors**: seasonality/exams, competitor promo, ISP/regulatory issues.`,
    suggestions: [
      "Explain Spotify India conversion case",
      "Explain LTV vs CAC",
      "What is Product-Market Fit?",
    ],
  },
  {
    keywords: ["mece", "issue tree", "pyramid", "so-what", "so what", "structure", "structuring"],
    answer: `**MECE & Issue Trees (Consulting Core):**
• **MECE** = *Mutually Exclusive, Collectively Exhaustive* — zero overlaps between branches, zero gaps in coverage.
  - *Example*: Splitting customers by age \`0–18 | 19–35 | 36–60 | 60+\` is MECE. Splitting by *"Students | Techies | Metro Residents"* is NOT MECE (people overlap!).
• **Issue Tree**: Breaks an ambiguous problem into measurable drivers (e.g., \`Profit = Revenue − Cost\`).
• **Minto Pyramid Principle**: Lead with your **recommendation ("So-What") first**, then present 2–3 supporting pillars backed by data.`,
    suggestions: [
      "How to solve a profitability case?",
      "How to approach guesstimates?",
      "Explain Market Entry & 3C/4P",
    ],
  },
  {
    keywords: ["profitability", "profit", "cost", "revenue", "breakeven", "contribution margin", "unit economics", "zepto"],
    answer: `**Profitability & Unit Economics Framework:**
Start with: **Profit = Revenue − Costs**
1. **Revenue** = \`Price × Volume\` (segment by product line, geography, or channel to check *mix shift*).
2. **Costs** = \`Fixed Costs\` (rent, salaries, tech) + \`Variable Costs\` (COGS, packaging, rider payout, discounts).
3. **Unit Economics**:
   - \`Contribution Margin = Selling Price − Variable Cost per unit\`
   - \`Breakeven Orders = Fixed Costs / Contribution Margin\`

Check our featured **Zepto Quick-Commerce Unit Economics** case study on the Trending Cases page!`,
    suggestions: [
      "Explain Market Entry & 3C/4P",
      "How do I read a P&L statement?",
      "Explain MECE & Issue Trees",
    ],
  },
  {
    keywords: ["guesstimate", "market sizing", "tam", "sam", "som", "estimate"],
    answer: `**How to Ace Guesstimates in 4 Steps:**
1. **Clarify Scope**: Geography (India vs Bhopal), timeframe (daily vs annual), units (₹ revenue vs volume).
2. **Choose Top-Down or Bottom-Up**:
   - *Top-Down*: Population (1.4B India / ~25L Bhopal) → Urban/Rural → Target Age → Income Tier → Adoption % × Frequency.
   - *Bottom-Up*: Supply bottleneck (e.g., # of dark stores × orders/hour × operating hours).
3. **State Assumptions Clearly**: Round numbers cleanly (e.g., 140 Cr, 70% rural / 30% urban) and explain *why*.
4. **Sanity Check**: Verify per-capita output makes intuitive sense!`,
    suggestions: [
      "Explain TAM, SAM, SOM",
      "Market Entry framework (3C/4P)",
      "How to solve a profitability case?",
    ],
  },
  {
    keywords: ["market entry", "3c", "4p", "porter", "five forces", "m&a", "synergy", "merger"],
    answer: `**Market Entry & Strategy Frameworks:**
• **Market Entry 4-Pillar Check**:
  1. *Market Attractiveness*: TAM/SAM/SOM, growth rate, profitability.
  2. *Competitive Landscape*: Porter's 5 Forces (Rivalry, New Entrants, Substitutes, Buyer/Supplier Power).
  3. *Capabilities (3C)*: Company strengths, Customer pain, Competitor gaps.
  4. *Entry Mode*: Build organically vs Acquire (M&A) vs Joint Venture / Partnership.
• **M&A Cases**: Evaluate Standalone Value + **Revenue Synergies** (cross-sell) + **Cost Synergies** (shared supply chain/SG&A) − Integration Risks.`,
    suggestions: [
      "What is a So-What insight?",
      "Explain MECE & Issue Trees",
      "How to approach guesstimates?",
    ],
  },
  {
    keywords: ["resume", "cv", "ppt", "deck", "competition", "finance", "ebitda"],
    answer: `**Interview, Resume & Case Deck Prep at ProdCon:**
• **Resume**: Keep it strictly 1 page, use XYZ bullets (*"Accomplished X as measured by Y by doing Z"*), quantify every metric, and highlight case competitions or product builds. See the full Do's & Don'ts checklist in **Resources Hub**.
• **PPT & Decks**: Follow the Pyramid Principle with action titles on every slide, structured issue trees, and quantified financial impact.
• **Finance Basics**: Master Gross Margin, EBITDA, Cash Flow, and LTV/CAC under the Finance section in **Resources Hub**.`,
    suggestions: [
      "What is EBITDA?",
      "Explain LTV vs CAC",
      "Explain MECE & Issue Trees",
    ],
  },
  {
    keywords: ["ai", "llm", "agent", "genai", "prompt"],
    answer: `**AI Product Management Fundamentals:**
AI PM focuses on data pipelines, model selection (RAG vs fine-tuning), offline/online **evals**, latency-cost trade-offs, and safe UX fallbacks for non-deterministic outputs.

Check **Module 7 (Product Strategy & AI Product Management)** inside the Expert PM Roadmap for hands-on exercises!`,
    suggestions: [
      "How do I write a PRD?",
      "Explain RICE prioritization",
      "What is a North Star Metric?",
    ],
  },
];

export function answerBasicQuestion(question: string): LocalAiReply {
  const q = question.toLowerCase().trim();

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) {
        score += kw.split(" ").length * 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return {
      answer: bestEntry.answer,
      suggestions: bestEntry.suggestions,
    };
  }

  return {
    answer: `Great question! As **ProdCon AI Mentor (MANIT Bhopal)**, I can help you with core Product Management and Consulting concepts right away:

• **Product Management**: *What is PM*, *PRD writing*, *RICE / MoSCoW / Kano*, *North Star & AARRR metrics*, *RCA (DAU drop)*, *AI PM*.
• **Consulting**: *MECE & Issue Trees*, *Profitability & Unit Economics*, *Market Entry (3C/4P/Porter's 5 Forces)*, *Guesstimates & TAM/SAM/SOM*, *M&A Synergies*.
• **MANIT Prep**: *Resume tips*, *PPT deck structure*, *Finance fundamentals (EBITDA, LTV/CAC)*.`,
    suggestions: [
      "What is ProdCon MANIT?",
      "Explain MECE & Issue Trees",
      "How do I write a PRD?",
      "How to approach guesstimates?",
    ],
  };
}
