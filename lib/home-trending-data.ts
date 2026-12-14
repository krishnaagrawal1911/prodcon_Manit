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
    slug: "zepto-10-min-delivery-profitability-expansion",
    track: "consulting",
    level: "Expert",
    badge: "Consulting Case • Consulo Deck",
    industry: "Quick-Commerce",
    company: "Zepto",
    title: "Zepto: 10-Min Delivery Profitability & Tier-2/3 Expansion Strategy",
    subtitle:
      "Scaling dark-store economics past high packaging/delivery burn to beat Blinkit & Instamart and enter Tier-2/3 cities.",
    readTime: "14 min read",
    month: "Dec 2026",
    featured: true,
    problemStatement: `Background: Zepto delivers ~2,500 grocery, fresh produce, snack, and personal-care SKUs in a median time of 8m45s across 100+ cloud/dark stores in Tier-1 metros (Bengaluru, Delhi-NCR, Hyderabad, Chennai), backed by $360M across 4 funding rounds and 60% customer retention.

Competitive Pressure: Rivals enjoy deeper balance sheets and wider footprints—Blinkit operates 445 dark stores across 20 cities (~$1B valuation), Swiggy Instamart raised $700M (~1M orders/week), and BigBasket/BBNow carries 8,000+ SKUs under Tata backing. Meanwhile, packaging and last-mile 10-minute delivery costs compress Zepto's operating margins, and customer loyalty in Q-commerce remains low.

Core Questions:
1. Phase I (Metro & Tier-1 Stronghold): What business-model shifts can differentiate Zepto against BigBasket and Instamart while driving sustainable long-run profitability?
2. Phase II (Tier-2 & Tier-3 Expansion): With lower cash-burn capacity than incumbents, how should Zepto expand beyond metros into disorganized Tier-2/3 grocery markets?`,
    contextMetrics: [
      { label: "Median Delivery", value: "8m 45s" },
      { label: "Dark Stores / SKUs", value: "100+ / 2,500" },
      { label: "Total Funding", value: "$360M (4 rounds)" },
      { label: "Customer Retention", value: "60%" },
    ],
    frameworkUsed: "SWOT + Competitive Benchmarking + Phased Growth & Unit-Economics Matrix",
    walkthroughSteps: [
      {
        stepTitle: "1. Competitive & SWOT Benchmarking",
        detail:
          "Zepto leads on focused execution (8m45s median vs Instamart 18m and Blinkit 23m; driver accident rate of 1 per 13M km, 3× safer than peers; AI traffic-flow dark-store screening). However, SKU depth (2,500 vs BB's 8,000+) and high packaging/last-mile burn constrain unit profitability without deep-pocketed parent cross-subsidies.",
      },
      {
        stepTitle: "2. Phase I — Predictable MRR via Customizable Grocery Subscriptions",
        detail:
          "Launch a flexible monthly subscription tier (~₹1,250/month sample basket: daily milk/essentials @ ₹25×30 = ₹750, 10kg monthly staples @ ₹380, weekly fresh top-ups @ ₹30×4 = ₹120). Predictable recurring orders reduce demand volatility, flatten churn, and lock in wallet share before competitors prompt impulse switches.",
      },
      {
        stepTitle: "3. Phase I — Scheduled Timed Delivery & EV Fleet Economics",
        detail:
          "Offer opt-in 'Scheduled / Timed Delivery' windows (e.g., 7:00 PM right as office commuters reach home) alongside instant 10-min dispatch. Batching scheduled evening baskets cuts per-order rider payout, while transitioning last-mile 2-wheelers to EVs + recyclable packaging reduces unit fulfillment cost and brand churn.",
      },
      {
        stepTitle: "4. Phase II — Asset-Light Kirana Partnerships for Tier-2/3",
        detail:
          "Instead of burning heavy CapEx to lease 100% company-owned dark stores in Tier-2/3 towns, onboard established neighborhood Kirana stores as micro-fulfillment nodes. Leverage existing local inventory & hyperlocal trust while providing Zepto's routing/inventory software to tap the $24B+ online grocery opportunity.",
      },
      {
        stepTitle: "5. Unit-Economics Sensitivity & Guardrails",
        detail:
          "Pair higher-AOV scheduled/subscription baskets with private-label staples & personal care (+300–400 bps gross margin lift). Track gross MRR churn, orders per dark-store/day, and EV cost-per-km to verify contribution margin breakeven before scaling to 20+ cities.",
      },
    ],
    keyTakeaways: [
      "Speed alone is easy to copy; recurring subscription lock-in and scheduled batching protect unit margins.",
      "AI-screened dark-store placement + timed windows raise rider utilization without sacrificing emergency 10-min SLAs.",
      "Asset-light Kirana micro-fulfillment unlocks Tier-2/3 cities without matching incumbents' cash burn.",
    ],
  },
  {
    id: "case-blinkit-discovery-retention",
    slug: "blinkit-product-strategy-discovery-retention",
    track: "pm",
    level: "Expert",
    badge: "PM Strategy Deck",
    industry: "Quick-Commerce",
    company: "BlinkIt",
    title: "BlinkIt Product Strategy: Fixing 45% Retention Plateau & AOV Gap",
    subtitle:
      "Closing a 32% AOV gap vs Zepto (₹460 vs ₹607) and cutting 40% irrelevant search failures across 1,000+ dark stores.",
    readTime: "12 min read",
    month: "Dec 2026",
    problemStatement: `Background: India's quick-commerce market surged from $0.5B (FY22) to $3.34B (FY24), projected to hit $9.95B by 2029 (73% CAGR, outpacing traditional e-commerce 5×), yet only 7% of the $45B TAM is tapped. BlinkIt commands 43% market share across 1,000+ dark stores in 30+ cities, earning ~₹111 revenue per ₹600 order (₹72 warehousing, ₹21 ad revenue, ₹18 customer fees = 18.5% take rate).

Core Product Problem: Despite market leadership and 95.9% weekly usage among active buyers, BlinkIt faces severe conversion and loyalty leaks compared to Zepto:
• Retention Plateau: 45% retention vs Zepto and industry benchmark of 55–65%.
• AOV Deficit: ₹460 Average Order Value vs Zepto's ₹607 (a 32% gap).
• Search Friction: 40% of search queries return irrelevant results (62% search success vs ~80% at Zepto).
• Checkout Drop-off: 22% cart abandonment rate due to hidden fees and multi-step checkout (vs <15% at Zepto).

Goal: Diagnose discovery, purchase, and engagement bottlenecks across core user personas and prioritize high-ROI product initiatives.`,
    contextMetrics: [
      { label: "Market Share", value: "43% (1,000+ stores)" },
      { label: "AOV vs Zepto", value: "₹460 vs ₹607" },
      { label: "Retention Gap", value: "45% vs 55–65%" },
      { label: "Search Failure", value: "40% queries fail" },
    ],
    frameworkUsed: "Funnel RCA + Persona Segmentation + Effort-Impact Prioritization Matrix",
    walkthroughSteps: [
      {
        stepTitle: "1. Segment Four Core Quick-Commerce Personas",
        detail:
          "(a) Urban Families (bulk weekly essentials, value-conscious → need bundling & loyalty rewards); (b) Gen Z & Young Professionals (mobile-first speed → 1-tap checkout & gamified UX; 70% discover brands on Q-commerce); (c) Home Chefs & Hobbyists (high AOV recipe/specialty ingredients); (d) Occasional Shoppers (price-driven → reactivation triggers).",
      },
      {
        stepTitle: "2. Fix Product Discovery (40% Search Failure → Voice & Real-Time Stock)",
        detail:
          "Roll out predictive spell-tolerant search with Hindi + English voice input, real-time dark-store stock badges, location-based trending carousels, and uncluttered icon-led category tiles. Raising search success from 62% toward 80% directly rescues top-of-funnel intent.",
      },
      {
        stepTitle: "3. Streamline Checkout (22% Abandonment → 1-Tap Biometric & Transparent Fees)",
        detail:
          "Eliminate surprise checkout fees via upfront pricing breakdown, introduce a bottom-sheet payment selector with 1-tap biometric express checkout, and add One-Click Reorder on the home screen to exploit the 95.9% weekly habit loop.",
      },
      {
        stepTitle: "4. Lift AOV from ₹460 to ₹580+ via Smart Bundling & Threshold Nudges",
        detail:
          "Embed contextual 'Frequently Bought Together' recipe/meal bundles inside the smart cart, pair them with dynamic free-delivery threshold progress bars (e.g., 'Add ₹85 for free delivery'), and optimize high-margin electronics/beauty discovery.",
      },
      {
        stepTitle: "5. Launch Tiered Loyalty Program to Break the 45% Retention Ceiling",
        detail:
          "Reward repeat weekly baskets with milestone perks and AI-personalized replenishment reminders before staples run out, targeting a lift from 45% toward the 55–65% industry benchmark.",
      },
    ],
    keyTakeaways: [
      "Fixing search precision (40% failure rate) and checkout friction (22% abandonment) yields higher ROI than top-of-funnel ad spend.",
      "Contextual recipe/habit bundling lifts AOV without hurting 10-minute picking speed.",
      "Transparent fee display upfront cuts last-screen checkout shock.",
    ],
  },
  {
    id: "case-flipkart-wired-supply-chain",
    slug: "flipkart-wired8-quick-commerce-supply-chain",
    track: "consulting",
    level: "Expert",
    badge: "Flipkart WiRED 8.0 • IIM Amritsar",
    industry: "E-Commerce",
    company: "Flipkart WiRED",
    title: "Flipkart WiRED 8.0: Quick-Commerce Mid-Mile & Dark Store Supply Chain",
    subtitle:
      "Designing Mother Hub → Dark Store topology, SKU zoning, and 4–5 day inventory turnover cuts for regional Q-commerce rollout.",
    readTime: "13 min read",
    month: "Nov 2026",
    problemStatement: `Background: Quick Commerce in India is expanding from $3B (2023) toward $40B by 2030, driven by India 1 (~30M consuming households, ~$15K/capita prioritizing speed & catalog) and spreading into India 2 (~70M aspirational households, ~$3K/capita focused on value). Typical AOV sits at ₹450–500 across 1.5–2 km dark-store service radii.

Regional Challenge (Tamil Nadu Case — 7.71 Cr population, 1,093/km² density): Scaling hub-and-spoke fulfillment requires 2–10 Mother Hubs (20,000–175,000 sq ft; 50–200 employees each) feeding 30–40 Dark Stores (2,500–4,000 sq ft; 30–40 employees each). However, mid-mile operations suffer from 5 compounding bottlenecks: route-planning complexity, poor supply-chain visibility, rising mid-mile freight costs, sluggish dark-store replenishment (4–5 days FMCG inventory lag), and vulnerability to traffic/weather disruptions.

Objective: Architect an end-to-end mid-mile replenishment model and optimized dark-store floor layout that accelerates turnaround and protects store throughput.`,
    contextMetrics: [
      { label: "Market Projection", value: "$3B → $40B (2030)" },
      { label: "Dark Store Radius", value: "1.5 – 2.0 km" },
      { label: "Mother Hub Size", value: "20K – 175K sq ft" },
      { label: "Inventory Cut Goal", value: "< 4–5 days FMCG" },
    ],
    frameworkUsed: "Hub-and-Spoke Value Chain + National/Local Sourcing Matrix + Dark Store Zoning",
    walkthroughSteps: [
      {
        stepTitle: "1. Separate National vs Local SKU Sourcing Loops",
        detail:
          "Route long-shelf-life and imported brands nationally through automated Mother Hubs to capture bulk vendor pricing, while sourcing short-shelf-life F&Vs, dairy, meat, and regionally preferred snacks directly from local wholesalers into dark stores to slash spoilage and transit miles.",
      },
      {
        stepTitle: "2. Optimize Dark-Store Floor Layout for Picker Speed",
        detail:
          "Zone the 2,500–4,000 sq ft floor radially from the dispatch entrance: place high-velocity groceries and frequently ordered snacks right beside the entrance, centrally cluster cold storage and quick perishables, and push low-frequency non-food items to rear aisles—cutting picker walk time per basket by 30%+.",
      },
      {
        stepTitle: "3. Compress FMCG Inventory Days Below 4–5 Days",
        detail:
          "Integrate real-time POS velocity telemetry between dark stores and Mother Hubs so fast-moving indulgence categories (chocolates, cold drinks, ready-to-cook) replenish dynamically daily instead of sitting 4–5 days, freeing working capital and shelf space.",
      },
      {
        stepTitle: "4. Predictive Mother Hub Placement & Route Optimization",
        detail:
          "Position 2–10 dry+cold Mother Hubs on metro outskirts linked by express corridors, using AI demand forecasting (validated by industry benchmarks from Amazon/Porter/DHL) and dynamic routing to avoid peak urban congestion.",
      },
    ],
    keyTakeaways: [
      "Dark-store profitability depends as much on internal shelf zoning (picker seconds saved) as last-mile rider speed.",
      "Dual-track sourcing (national bulk vs hyperlocal fresh) cuts both mid-mile freight and perishable wastage.",
      "Cutting dark-store inventory days turns cramped 3,000 sq ft spaces into high-throughput micro-fulfillment engines.",
    ],
  },
  {
    id: "case-kirloskar-indian-railways",
    slug: "sct-kirloskar-market-entry-indian-railways",
    track: "consulting",
    level: "Intermediate",
    badge: "KIRIT 4.0 • IIT Kharagpur",
    industry: "Industrial & Mobility",
    company: "Kirloskar / SCT",
    title: "SCT Market Entry into Indian Railways: Screw Compressors & Unit Economics",
    subtitle:
      "Modeling a ₹94 Cr CapEx entry, ~18-month breakeven, and RDSO compliance strategy in a $19.33B railway brakes market.",
    readTime: "12 min read",
    month: "Nov 2026",
    problemStatement: `Background: The global railway brakes market represents a $19.33B TAM, while Indian Railways (contributing ~1.5% of India's GDP) received a record ₹2.55 lakh Cr FY24-25 capital allocation (+5.8% YoY) alongside a 43% hike in domestic supplier promotion under Atmanirbhar Bharat / 'Make in India'.

Product Edge: SCT is introducing interlocking helical-rotor screw compressors for passenger, freight, and private logistics trains—delivering 23% lower production cost, higher energy efficiency, continuous vibration-free compression, and lower maintenance compared to entrenched reciprocating compressors.

Core Strategic & Financial Questions:
• Can SCT achieve commercial viability given a ₹57.6–133.6 Cr manufacturing setup cost?
• How should SCT overcome RDSO certification hurdles and incumbent switching inertia at Indian Railways?`,
    contextMetrics: [
      { label: "Global Brakes TAM", value: "$19.33B" },
      { label: "IR FY24-25 Budget", value: "₹2.55 Lakh Cr" },
      { label: "Annual Output (80%)", value: "2,080 units/yr" },
      { label: "Est. Breakeven", value: "~18 Months" },
    ],
    frameworkUsed: "Market Sizing + Unit Economics & Breakeven Model + Risk Mitigation Matrix",
    walkthroughSteps: [
      {
        stepTitle: "1. Production Capacity & Revenue Modeling",
        detail:
          "At 10 units/day over 260 operating days (5 days × 52 weeks) and 80% plant efficiency, annual output equals 2,080 units. Priced at ₹3,69,200/unit (~30% gross margin over ₹2,84,000 variable cost/unit), annual revenue reaches ₹76.79 Cr against ₹59.07 Cr variable cost (~₹17.7 Cr annual gross contribution).",
      },
      {
        stepTitle: "2. Capital Investment & 18-Month Breakeven Verification",
        detail:
          "Amortizing fixed manufacturing setup (₹12.66–29.92 Cr/yr over 5 years @ 10% interest) plus ₹5 Cr misc overhead puts total Year-1–2 outlay at ₹77.38–94.64 Cr. Combined with high-margin aftermarket spare parts sales, cumulative payback occurs in ~18 months.",
      },
      {
        stepTitle: "3. Leverage Government & MSME Credit Schemes",
        detail:
          "Reduce initial cost of capital via Atmanirbhar Bharat RDSO vendor-development programs, Credit Linked Capital Subsidy Scheme (CLCSS), and CGSSD while positioning SCT as an early domestic 'Make in India' pioneer to lock out foreign bidders.",
      },
      {
        stepTitle: "4. Overcome Incumbent Inertia via Pilot Trials & Coach Partnerships",
        detail:
          "Mitigate the #1 risk—entrenched preference for reciprocating compressors—by running live instrumented reliability pilots on high-utilization freight corridors, partnering directly with private coach manufacturers, and diversifying into private logistics fleets.",
      },
    ],
    keyTakeaways: [
      "In B2G/industrial entry, technical superiority (23% lower cost) fails without early RDSO compliance and live pilot proof.",
      "Aftermarket spare parts provide recurring high-margin annuity beyond initial compressor sales.",
      "Government capital subsidies materially shorten payback periods on heavy CapEx plants.",
    ],
  },
  {
    id: "case-abinbev-bask-lite",
    slug: "abinbev-100-sustainable-local-beer-bask-lite",
    track: "consulting",
    level: "Beginner",
    badge: "ABInBev 100+ • MDI Gurgaon",
    industry: "FMCG & Beverages",
    company: "ABInBev",
    title: "ABInBev 100+: Launching 'Bask Lite' Sustainable Indian Craft Beer",
    subtitle:
      "Capturing a ₹194.3B Low-Alcohol Beverage opportunity for 62.5M GenZ & Millennial consumers using local Indian ingredients.",
    readTime: "13 min read",
    month: "Oct 2026",
    problemStatement: `Objective: Create a commercially viable, sustainable new beer brand for ABInBev India brewed from locally sourced Indian ingredients that lowers carbon footprint and supports local farming communities.

Market Context: India's overall beer market stands at ₹383.6 Bn (2022) growing at 8.1% CAGR toward ₹622.4 Bn by 2028. Across 704M GenZ & Millennials (249.7M beer drinkers consuming ~13 bottles/yr @ ₹100–200), 62.5M health-conscious consumers actively prefer Low-Alcohol Beverages (LAB)—a ₹122 Bn TAM growing to ₹194.3 Bn by 2028. Competitors already play in light beers: Heineken Silver (4% ABV), Bira Light (<80 cal, 3.5% ABV), Kingfisher Storm Ultra (4% ABV), and Carlsberg Light (3.2% ABV).

Challenge: Differentiate meaningfully against established light-beer rivals while hitting net-zero bottle sustainability and profitable unit economics.`,
    contextMetrics: [
      { label: "LAB TAM (2022→28)", value: "₹122B → ₹194.3B" },
      { label: "Target Audience", value: "62.5M GenZ/Mill." },
      { label: "ABV / Calories", value: "2.5% ABV / 110 kcal" },
      { label: "Category CAGR", value: "8.1% YoY" },
    ],
    frameworkUsed: "Desirability-Feasibility-Viability Tree + Consumer Persona & Hyperlocal Sourcing",
    walkthroughSteps: [
      {
        stepTitle: "1. Product Positioning — 'Bask Lite' (2.5% ABV, Low Bitterness)",
        detail:
          "Unlike generic 3.5–4% light lagers, formulate a 2.5% ABV, 110 kcal (650ml) low-bitterness blonde seasoned beer tailored via 2 focus groups for two core personas: 'GenZ Gym Boy' (avoids beer belly, loves sustainable craft experiments) and 'Corporate Millennial' (social weekend drinker staying fresh for Monday mornings).",
      },
      {
        stepTitle: "2. Four Hyperlocal Regional Flavors & Farm Sourcing",
        detail:
          "Source botanicals directly from regional Indian farmers: BombayZing (Maharashtra jeera/spices), NammaBrew (Karnataka coastal coconut), GoaGlitz (tropical Goa mango), and DelhiGroove (Uttar Pradesh mint)—turning regional identity into brand storytelling and local community income.",
      },
      {
        stepTitle: "3. Net-Zero Packaging & Brewery Synergy",
        detail:
          "Leverage ABInBev's existing Indian brewing capacity to avoid greenfield CapEx while introducing lightweight recycled-cullet bottles and returnable crate loops across metro modern trade and craft taprooms.",
      },
      {
        stepTitle: "4. Phased Urban Launch & Pricing Ladder",
        detail:
          "Price competitively within the ₹100–200 sweet spot across Tier-1 pub/retail hubs (Mumbai, Bengaluru, Goa, Delhi-NCR), using festival/campus-adjacent experiences and sustainability QR traceability on every bottle.",
      },
    ],
    keyTakeaways: [
      "Pairing lower ABV (2.5%) with distinct regional Indian botanicals avoids head-to-head commodity battles with Heineken/Kingfisher.",
      "Focus-group validation early sharpens flavor naming and calorie positioning.",
      "Plugging a new SKU into existing ABInBev bottling infrastructure keeps launch feasibility high.",
    ],
  },
  {
    id: "case-google-maps-safety",
    slug: "google-maps-accuracy-and-on-road-safety",
    track: "pm",
    level: "Intermediate",
    badge: "PM Case • HelloPM Cohort 036",
    industry: "Consumer Tech",
    company: "Google Maps",
    title: "Google Maps: Solving Narrow-Lane Routing & On-Road Safety in India",
    subtitle:
      "Rebuilding commuter trust among 60M Indian DAU where YoY growth slowed from 11.1% to 1% due to unsafe shortcuts & ETA gaps.",
    readTime: "11 min read",
    month: "Oct 2026",
    problemStatement: `Product Overview: Google Maps dominates 67% of the global mapping market (~2B users, >10B downloads; 4.7 iOS / 4.2 Play Store), powered by 82% Ads, 12.5% API usage fees, 4% Premium, and 2.5% Data Licensing. In India, Maps serves 50M searches/day across 60M DAU—yet YoY user growth decelerated sharply from ~11.1% (2022–23) to ~1% (2023–24).

Primary User Research (37 survey responses & 24 commuter interviews, avg 3–5x/week usage):
• 4-wheelers & 2-wheelers lose trust when 'fastest' rerouting funnels them into dead-end narrow alleys or unlit lanes at night with family.
• Rush-hour ETAs lag real congestion, causing late arrivals.
• Users struggle to access offline maps smoothly, spot speed cameras, find urgent roadside assistance, or switch voice prompts to regional Indian languages.

Goal: Improve engagement, arrival accuracy, and perceived on-road safety for daily Indian commuters.`,
    contextMetrics: [
      { label: "India DAU / Searches", value: "60M / 50M/day" },
      { label: "YoY Growth Slowdown", value: "11.1% → 1.0%" },
      { label: "Primary Research", value: "37 survey / 24 int." },
      { label: "Global Share", value: "67% (~2B users)" },
    ],
    frameworkUsed: "Primary User Research + PIFU Pain-Point Prioritization + Safety UX Design",
    walkthroughSteps: [
      {
        stepTitle: "1. Anchor on Core Commuter Persona (Manav, 29, Bengaluru Biker)",
        detail:
          "Commutes 10 km daily by two-wheeler to avoid traffic delays. His top frustrations: abrupt narrow-lane dead-end diversions during re-routing, hidden parking uncertainty near destinations, and sluggish UI response in dense rush hours.",
      },
      {
        stepTitle: "2. Introduce 'Safe-Route & Road-Width Verified' Routing",
        detail:
          "Add an opt-in 'Prefer Well-Lit / Main Roads' toggle (especially after 8 PM or for family trips) that penalizes unlit narrow alleys even if theoretically 2 minutes faster, alongside explicit 4-wheeler width warnings before turning into congested old-city lanes.",
      },
      {
        stepTitle: "3. Real-Time Community Safety & Roadside Assistance Layer",
        detail:
          "Surface one-tap verified emergency contacts, nearest 24/7 puncture/towing/hospital pins along the active corridor, and proactive speed-camera & waterlogging alerts sourced from live rider telemetry.",
      },
      {
        stepTitle: "4. Instant Vernacular Voice Toggle & 1-Tap Offline Corridor Cache",
        detail:
          "Place a quick regional-language voice switch (Hindi, Tamil, Telugu, Marathi) directly on the turn-by-turn HUD and auto-prompt 1-tap offline route caching when leaving metro cellular coverage.",
      },
    ],
    keyTakeaways: [
      "In India, 'shortest theoretical ETA' often destroys trust when it trades road width and night safety for 90 seconds.",
      "Combining quantitative growth slowdown (11.1% → 1%) with qualitative interviews (24 users) uncovers non-obvious trust leaks.",
    ],
  },
  {
    id: "case-rapido-elderly-accessibility",
    slug: "rapido-accessible-mobility-for-elderly",
    track: "pm",
    level: "Beginner",
    badge: "PM Design • Product Space",
    industry: "Mobility & Auto",
    company: "Rapido",
    title: "Rapido for Elderly: Designing 3-Tap Inclusive Mobility for 200M+ Users",
    subtitle:
      "Replacing text-heavy surge-pricing flows with icon-first booking, vernacular voice TTS, and Caregiver live tracking.",
    readTime: "10 min read",
    month: "Sep 2026",
    problemStatement: `Context: Over 200M+ elderly and low-literacy citizens across India (Primary Persona: ages 50–80, urban/semi-urban, ₹3–8L HH income; Secondary: ages 30–50, rural, ₹8L+ HH income) depend on family members for mobility because ride-hailing apps assume high digital literacy.

Competitive Gap: Ola offers Assist & regional language support but remains text-heavy; Uber has limited regional voice; InDrive requires complex fare bargaining; Rapido already dominates Tier 2/3 penetration yet relies on a text-first multi-step booking flow.

Pain Points Discovered: Tiny buttons, confusion around ride types & surge-pricing jargon, anxiety over booking the wrong pin, and hesitation talking to unfamiliar drivers.

Goal: Redesign Rapido's ride-booking and fulfillment journey so elderly users can book and complete rides independently in under 3 taps.`,
    contextMetrics: [
      { label: "Untapped Market", value: "200M+ Indians" },
      { label: "Primary Persona", value: "Ages 50–80 (₹3–8L)" },
      { label: "Target Flow", value: "< 3 taps to book" },
      { label: "Tap Target Size", value: "≥ 48px high-contrast" },
    ],
    frameworkUsed: "CIRCLES Product Design + Accessibility-First UX + Caregiver Trust Loop",
    walkthroughSteps: [
      {
        stepTitle: "1. Simplified One-Screen Icon-First Booking",
        detail:
          "Eliminate nested menus and scrolling. Display large ≥48px visual cards for saved frequent places (Home, Hospital, Temple, Market) so elderly riders complete pickup, ride type, and confirmation on one consistent screen in 2–3 taps.",
      },
      {
        stepTitle: "2. Multilingual Voice Input & Spoken TTS Confirmation",
        detail:
          "Let riders speak destinations in Hindi, Tamil, Telugu, or local dialects—eliminating keyboard typing—and confirm back via clear Text-to-Speech ('You are booking a ride to Apollo Hospital for ₹50—confirm?').",
      },
      {
        stepTitle: "3. Jargon-Free Single Pricing & Pre-Set Driver Phrases",
        detail:
          "Display a single bold fare upfront (no confusing 'surge' or decimal breakdowns) and give riders 1-tap driver messages ('Please call my son', 'Need help getting on', 'Wait 2 mins at gate') to eliminate phone anxiety.",
      },
      {
        stepTitle: "4. Caregiver Mode for Family Peace of Mind",
        detail:
          "Allow linking a trusted family member who automatically receives ride-start alerts, live route tracking, arrival confirmation, and an emergency escalation button—driving family-led word-of-mouth adoption.",
      },
    ],
    keyTakeaways: [
      "Accessibility isn't just larger fonts—it requires removing jargon ('surge') and multi-screen cognitive load.",
      "Caregiver Mode solves both user safety and the adoption bottleneck (children setting up the app for parents).",
    ],
  },
  {
    id: "case-accenture-fmcg-data-transformation",
    slug: "accenture-strategy-fmcg-data-transformation",
    track: "consulting",
    level: "Expert",
    badge: "Accenture Strategy Campus Winner",
    industry: "FMCG & Retail",
    company: "Accenture Strategy (Client XYZ)",
    title: "Accenture Strategy Winner: Data-Driven FMCG Value-Chain Transformation",
    subtitle:
      "Unifying siloed supply chain & consumer data for a $22.5B snack giant in a $450B→$650B market (6.34% CAGR).",
    readTime: "14 min read",
    month: "Sep 2026",
    problemStatement: `Background: The global snack food market ($450 Bn in 2022) is projected to reach $650 Bn by 2028 (6.34% CAGR), while omnichannel & quick-commerce channels are projected to hit 35% share in Indian snacks by 2030. Client XYZ ($22.5 Bn annual revenue) relies on legacy siloed reporting across procurement, manufacturing, C&F/warehouses, modern trade, Kiranas, and quick commerce.

Critical Transformation Bottlenecks:
• Analysts spend ~80% of their time on low-value manual data scraping & cleaning rather than insights.
• 58% of brand interactions are now digital and 86% of online consumers seek customized offerings, yet XYZ lacks real-time consumer-to-factory feedback.
• 24% of enterprises stall due to cultural resistance, fragmented data ownership, and privacy/harmonization gaps.

Objective: Architect a scalable, cost-effective data strategy connecting supply chain optimization, personalized customer engagement, and growth innovation.`,
    contextMetrics: [
      { label: "Client Revenue", value: "$22.5 Bn" },
      { label: "Market (2022→28)", value: "$450B → $650B" },
      { label: "Wasted Analyst Time", value: "80% manual prep" },
      { label: "Omnichannel (2030)", value: "35% India share" },
    ],
    frameworkUsed: "Value-Chain Data Audit (4S System) + AI/LLM Use-Case Roadmap",
    walkthroughSteps: [
      {
        stepTitle: "1. Build the 4S Unified Digital Data Core Across the Value Chain",
        detail:
          "Integrate currently fragmented silos into one harmonized pipeline: Raw Material/QR & CO2 emissions → Manufacturing QC & spatial batches → C&F/Central Warehouse/Dark Store inventory → POS, Modern Trade, E-Commerce, and social sentiment.",
      },
      {
        stepTitle: "2. Shift from Batch Reporting to Real-Time Demand-to-Sourcing",
        detail:
          "Feed live quick-commerce & retail POS demand shifts directly into upstream procurement and factory scheduling, slashing overproduction waste and dark-store stockouts.",
      },
      {
        stepTitle: "3. Deploy AI SKU Simplification & LLM Feedback Automation",
        detail:
          "Benchmarked against Nestle DataLab & Mondelez hyper-personalized Kirana campaigns (delivering 25% higher sales productivity and 92% AI ROI): apply AI SKU rationalization to prune low-velocity variants and LLMs to synthesize customer sentiment into instant product feedback.",
      },
      {
        stepTitle: "4. Conquer Cultural Resistance & Data Governance",
        detail:
          "Address the 24% cultural adoption barrier through embedded cross-functional data champions, clear consumer privacy/consent governance, and phased quick-win pilots before full ERP migration.",
      },
    ],
    keyTakeaways: [
      "Digital transformation fails when treated purely as IT—24% of stalls stem from org culture and unharmonized ownership.",
      "Connecting downstream quick-commerce POS directly to upstream sourcing turns analytics into measurable waste reduction.",
    ],
  },
];

export const ARCHIVE_MONTHS = [
  "All Months",
  "Dec 2026",
  "Nov 2026",
  "Oct 2026",
  "Sep 2026",
];
