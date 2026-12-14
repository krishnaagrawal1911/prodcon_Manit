import { DRIVE_RESOURCES, PRODCON_DRIVE_ROOT_URL } from "./drive-resources";
import { DriveResource } from "./types";

export interface LocalAiReply {
  answer: string;
  resources: Pick<DriveResource, "id" | "name" | "url" | "folderName" | "fileType">[];
  suggestions: string[];
}

interface KnowledgeEntry {
  keywords: string[];
  answer: string;
  resourceIds: string[];
  suggestions: string[];
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ["prodcon", "manit", "club", "bhopal", "join", "what is this", "about"],
    answer: `**ProdCon MANIT** is the official Product Management & Consulting Club of Maulana Azad National Institute of Technology (NIT Bhopal).

We help MANIT students become placement- and competition-ready across two core tracks:
• **Product Management**: Beginner-to-Expert roadmaps, PRD & prioritization playbooks, product teardowns (Spotify, Blinkit, Flipkart), and mock APM interviews.
• **Management & Strategy Consulting**: MECE structuring, profitability & market-entry frameworks, guesstimate sprints, and national case competition prep.

You can explore all 97 curated books, casebooks, and winning decks in our **Resources Hub** or start from the **Beginner Roadmap** on either track!`,
    resourceIds: [
      "1GwQFlNCKi0Gn1cxYTeh9Cbm_iequk7pd",
      "1sptoskfDvR_6Eeecyp_JCbY6oLOZiRiY",
      "1-rPuGzAStmaXfGBVNn3O_pavekWWv5Ze",
    ],
    suggestions: [
      "PM vs Consulting: which should I pick?",
      "Where should a beginner start?",
      "Recommend casebooks in the Drive",
    ],
  },
  {
    keywords: ["pm vs consulting", "difference", "compare", "which track", "better"],
    answer: `**Product Management vs Consulting — Quick Breakdown:**

1. **Core Focus**: PMs build, ship, and grow *one* product end-to-end with engineers & designers. Consultants solve diverse strategic/operational problems across *multiple clients*.
2. **Core Skills**: PM relies on user empathy, prioritization (RICE/MoSCoW), metrics/RCA, and PRDs. Consulting relies on MECE issue trees, profitability/market entry math, and executive storytelling.
3. **Interviews**: PM interviews test Product Design, Root Cause Analysis (RCA), Metrics & Strategy. Consulting interviews test Profitability, Market Entry, Guesstimates, and Fit/PEI.
4. **Can you prep both at MANIT?** Yes! Problem structuring and user-centric thinking overlap heavily — check the **PM vs Consulting** table on the Home page.`,
    resourceIds: [
      "1b5h7fMtpAcxW1LSYwjvc8sVEFYVMT7MH",
      "1pya6HwZa3227DtwCyVzN0e_IQ19MpEw3",
    ],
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
1. Read *What is Product Management all about* and *ProductMindset* from our PM Roadmap (Beginner).
2. Practice writing a 1-page **PRD** (Problem, Goals, User Stories, Edge Cases, Success Metrics).
3. Teardown an Indian app you use daily (Blinkit, Spotify, Zomato) using the **PM Case Guide**.`,
    resourceIds: [
      "1GwQFlNCKi0Gn1cxYTeh9Cbm_iequk7pd",
      "1rrZESa9Y4Qd2I8bxNTT1iqztkTn89NES",
      "14cZM0VCYz7dxRl_PLxygJbSFXDa0pNJR",
    ],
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
    resourceIds: [
      "14cZM0VCYz7dxRl_PLxygJbSFXDa0pNJR",
      "1YFfT_TFXVMhHELGgSaQz0Dr2fRBQlo4p",
    ],
    suggestions: [
      "Explain RICE prioritization",
      "What are guardrail metrics?",
      "Show me PM casebooks",
    ],
  },
  {
    keywords: ["rice", "moscow", "kano", "prioritize", "prioritization"],
    answer: `**Top 3 Prioritization Frameworks for PMs:**
• **RICE Score** = \`(Reach × Impact × Confidence) / Effort\` — best when comparing many roadmap features quantitatively.
• **MoSCoW** = *Must-have, Should-have, Could-have, Won't-have* — ideal for locking MVP sprint scope under tight deadlines.
• **Kano Model** = Categorizes features into *Basic (Must-be)*, *Performance (More is better)*, and *Delighters (Unexpected wow)*.

Check out our **Prioritization Playbook** in the Drive for real examples!`,
    resourceIds: ["1DAfoPzrzQKjrL9Zci0i9rFqlGTWxEftj"],
    suggestions: [
      "How to solve a DAU drop (RCA)?",
      "What is a North Star Metric?",
      "Take the PM Quick Quiz",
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
    resourceIds: [
      "116Qe5115huotA0x6DtYKL7ZEduptVzjO",
      "1hhItwceWPMdot9UI10_wWvDyAwvuyq22",
      "1jvY68fa7NZbfHegfEKyw5A8Ib4CkSzD9",
    ],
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
    resourceIds: [
      "1pya6HwZa3227DtwCyVzN0e_IQ19MpEw3",
      "1WAcnZMjyniWvBYkZh4LQ-u6bYPzsZ0jD",
      "1sptoskfDvR_6Eeecyp_JCbY6oLOZiRiY",
    ],
    suggestions: [
      "How to solve a profitability case?",
      "How to approach guesstimates?",
      "Best consulting casebooks to read",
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

Check our featured **Zepto Quick-Commerce Unit Economics** case study on the Trending page!`,
    resourceIds: [
      "1pPjpUuyj0R-vZ-Ppkt7IJfzg2HvVBzXn",
      "1ICcnmwkSHjjHmR4GkTGBIzbps-o_LQL7",
      "1BAjdG1DUGDP0aQeeMAjtUiVcWrQPcpN1",
    ],
    suggestions: [
      "Explain Market Entry & 3C/4P",
      "How do I read a P&L statement?",
      "Show me IIM Casebooks",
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
    resourceIds: [
      "1epGD7JmlTkq4hq-tAQ7svnH9XsLcli34",
      "1iO6LkRxRxt-P3hnTg0Ttjs8HE1xu3ZVL",
      "1OuXnp3Nk4_5A-adL-mZ0MKfqWblF6NgP",
    ],
    suggestions: [
      "Explain TAM, SAM, SOM",
      "Market Entry framework (3C/4P)",
      "Recommended Guesstimate PDFs",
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
    resourceIds: [
      "1pDNfMY5VOKu9KkbDoVYw9jMGWqyQZC1L",
      "1cwUajXPWqeh5Q9rEOOTLf9Ly0YMcxqn_",
      "1i3XH3gqzY5uFcOFOgUDcsKpykzJ74i1K",
    ],
    suggestions: [
      "Show winning Case Competition decks",
      "What is a So-What insight?",
      "Recommend beginner casebooks",
    ],
  },
  {
    keywords: ["resume", "cv", "mock", "interview", "ppt", "deck", "competition", "finance", "ebitda"],
    answer: `**Interview, Resume & Case Competition Prep at ProdCon:**
• **Resume**: Keep it strictly 1 page, use XYZ bullets (*"Accomplished X as measured by Y by doing Z"*), quantify every metric, and highlight case competitions or product builds.
• **PPT & Decks**: Study our **25 real winning competition decks** (Accenture Strategy, Flipkart WiRED, AbInBev, Samsung E.D.G.E, ZeptoPPT) in the Resources Hub.
• **Finance Basics**: Master Gross Margin, EBITDA, Cash Flow, and LTV/CAC via *basic-understanding-of-a-companys-financials.pdf*.
• **Drive Library**: Explore all 97 curated casebooks, guesstimates, and guides directly in the **Resources Hub**!`,
    resourceIds: [
      "1BSiPKs7xvigMEXG9MScDHlm-CQxq_-8I",
      "1ICcnmwkSHjjHmR4GkTGBIzbps-o_LQL7",
      "1zUfcbPhR_1OsRxk2HAizMVA2_1LeO-5y",
      "1-rPuGzAStmaXfGBVNn3O_pavekWWv5Ze",
    ],
    suggestions: [
      "Show me Case Competition decks",
      "What are the best PM casebooks?",
      "What is EBITDA?",
    ],
  },
  {
    keywords: ["ai", "llm", "agent", "genai", "hellopm", "prompt"],
    answer: `**AI Product Management Resources in ProdCon Drive:**
AI PM focuses on data pipelines, model selection (RAG vs fine-tuning), offline/online **evals**, latency-cost trade-offs, and safe UX fallbacks for non-deterministic outputs.

We have 6 dedicated AI PM PDFs in our Drive including HelloPM's *AI Product Management*, *AI Agents - The Illustrated Guidebook*, and *Andrew Ng Lecture Notes*!`,
    resourceIds: [
      "130PURBR4Dso9wloeRsnlWWBbcX3fg5jY",
      "1c_wQtPXM4RkEBDMpnwk052p6RwqlXtMu",
      "1UvAnNrKQ_2OkRtj8ViTIloH6KR00Dia6",
      "1RpmnkVhAb4iUS7K4cxcTn9_riSZGxc2p",
    ],
    suggestions: [
      "How do I write an AI PRD?",
      "Explore Expert PM Roadmap",
      "Search all Drive resources",
    ],
  },
];

export function searchMatchingDriveResources(query: string, limit = 4): DriveResource[] {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !["what", "how", "is", "the", "for", "and", "with", "can", "you", "about", "explain", "tell", "me"].includes(t));

  if (tokens.length === 0) return [];

  const scored = DRIVE_RESOURCES.map((res) => {
    const haystack = `${res.name} ${res.folderName} ${res.tags.join(" ")}`.toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (haystack.includes(token)) score += 2;
      if (res.name.toLowerCase().includes(token)) score += 2;
    }
    return { res, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((x) => x.res);
}

export function answerBasicQuestion(question: string): LocalAiReply {
  const q = question.toLowerCase().trim();

  // Score knowledge entries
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

  const dynamicMatches = searchMatchingDriveResources(question, 4);

  if (bestEntry && bestScore > 0) {
    const map = new Map(DRIVE_RESOURCES.map((r) => [r.id, r]));
    const pinned = bestEntry.resourceIds
      .map((id) => map.get(id))
      .filter((r): r is DriveResource => Boolean(r));
    const merged: DriveResource[] = [...pinned];
    for (const dm of dynamicMatches) {
      if (!merged.some((m) => m.id === dm.id)) merged.push(dm);
    }
    return {
      answer: bestEntry.answer,
      resources: merged.slice(0, 4).map(({ id, name, url, folderName, fileType }) => ({
        id,
        name,
        url,
        folderName,
        fileType,
      })),
      suggestions: bestEntry.suggestions,
    };
  }

  if (dynamicMatches.length > 0) {
    return {
      answer: `I found **${dynamicMatches.length} matching resources** in ProdCon MANIT's Drive library for "${question}". Open any deck or guide below, or ask me to explain a specific framework like **RICE**, **MECE**, **Profitability**, **PRD writing**, or **Guesstimates**!`,
      resources: dynamicMatches.map(({ id, name, url, folderName, fileType }) => ({
        id,
        name,
        url,
        folderName,
        fileType,
      })),
      suggestions: [
        "Explain MECE & Issue Trees",
        "How do I write a PRD?",
        "PM vs Consulting: which should I pick?",
      ],
    };
  }

  return {
    answer: `Great question! As **ProdCon AI Mentor (MANIT Bhopal)**, I can help you with core Product Management and Consulting concepts right away:

• **Product Management**: *What is PM*, *PRD writing*, *RICE / MoSCoW / Kano*, *North Star & AARRR metrics*, *RCA (DAU drop)*, *AI PM*.
• **Consulting**: *MECE & Issue Trees*, *Profitability & Unit Economics*, *Market Entry (3C/4P/Porter's 5 Forces)*, *Guesstimates & TAM/SAM/SOM*, *M&A Synergies*.
• **MANIT Prep**: *Resume tips*, *Mock Interviews*, *Case Competition decks*, or searching our **97-file Drive library** (try asking for *"IIM casebooks"*, *"Zepto"*, *"Blinkit"*, or *"HelloPM"*).

Full Google Drive Archive: ${PRODCON_DRIVE_ROOT_URL}`,
    resources: DRIVE_RESOURCES.slice(0, 3).map(({ id, name, url, folderName, fileType }) => ({
      id,
      name,
      url,
      folderName,
      fileType,
    })),
    suggestions: [
      "What is ProdCon MANIT?",
      "Explain MECE & Issue Trees",
      "How do I write a PRD?",
      "How to approach guesstimates?",
    ],
  };
}
