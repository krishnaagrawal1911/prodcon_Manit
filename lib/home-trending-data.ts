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
  {
    id: "case-flipkart-ppi-winning-ppt",
    slug: "flipkart-wired-ppi-winning-ppt-team-erudites",
    track: "pm",
    level: "Expert",
    badge: "Flipkart WiRED PPI Winner • Team Erudites",
    industry: "E-Commerce",
    company: "Flipkart",
    title: "Flipkart WiRED PPI Winner: Growing 2.5x Customers in The Big Billion Days",
    subtitle:
      "Primary research (175 survey, 15 interviews, 2 FGDs), 3 Bharat personas, and 5 growth levers (Desi Connect, AirKart, Swiftlink) to 2.5x TBBD adoption.",
    readTime: "14 min read",
    month: "Dec 2026",
    problemStatement: `Background: Flipkart's Big Billion Days (TBBD) drives 1B customer visits, 35M app downloads, 4M first-time customers, 60% shoppers from Tier 2 & 3 cities, and 45% shopping in vernacular languages (48.7% internet penetration, 70% users aged 18–34). Yet 64% are affected by limited-time offers, 49.22% bounce rate persists, and non-participants cite stockouts, fear of damaged goods, return friction, and lack of TBBD awareness.

Primary Research (Team Erudites): 175 survey respondents, 15 in-depth interviews, and 2 Focus Group Discussions (FGDs).
Competitive Snapshot: Flipkart discounted 54% of products in TBBD (outmatching Amazon's Great Indian Festival deals), yet lags Amazon in perceived customer support and product range clarity.

Objective: Bridge online-offline trust barriers across Bharat cohorts and grow TBBD customer participation by 2.5x.`,
    contextMetrics: [
      { label: "TBBD Visits / Tier 2-3", value: "1B / 60% Tier 2-3" },
      { label: "Vernacular Shoppers", value: "45% (4M new)" },
      { label: "Primary Research", value: "175 Survey + 15 Int." },
      { label: "TBBD Discount Edge", value: "54% Products" },
    ],
    frameworkUsed: "Primary & Secondary Research + 3-Cohort Journey Mapping + Flipkart vs Amazon Benchmarking",
    walkthroughSteps: [
      {
        stepTitle: "1. Segment Three Core Indian E-Commerce Personas",
        detail:
          "(a) Shop-Savvy Swati (24, Student, Mumbai): compares prices, relies on online reviews/influencers, fears missing out on better deals; (b) Bazaar Babu (45, Teacher, Ahmedabad): loves local shopkeeper trust, resistant to online due to lack of community & authenticity; (c) Not-So-Netizen Nilesh (33, Guard, New Delhi): limited internet, orders via young peers, faces digital literacy & awareness barriers.",
      },
      {
        stepTitle: "2. Desi Connect ('Judo Dil Se') — Social Influence Hub",
        detail:
          "Build an in-app social influence hub where shoppers rate products, earn Community Points, and share verified local reviews—directly solving Bazaar Babu's trust deficit and Swati's need for peer validation.",
      },
      {
        stepTitle: "3. AirKart & Swiftlink — Bridging Connectivity & Offline Trust",
        detail:
          "Partner with Airtel ('AirKart: Shop Smart, Connect Smarter') to offer free mobile data deals on TBBD purchases, and deploy 'Swiftlink' (Print Media + Category QR Codes) so offline newspaper/flyer readers scan straight into curated vernacular sale pages.",
      },
      {
        stepTitle: "4. CAPtivate Campus Ambassadors & Cricket World Cup Buzz",
        detail:
          "Launch Campus Ambassadorship Program (#CAPtivated for TBBD) across colleges alongside Cricket World Cup (CWC) FOMO campaigns, TBBD Anthem, and 'I Dare You' social challenges to drive 2.5x viral acquisition.",
      },
    ],
    keyTakeaways: [
      "Winning PPI decks pair deep primary research (175+ respondents) with distinct Bharat personas beyond metro users.",
      "Offline-to-online bridges (AirKart data packs + Swiftlink print QR) unlock Tier 3 & low-literacy cohorts.",
      "Benchmarking customer perception vs actual discount reality (54% TBBD deals) pinpoints communication gaps.",
    ],
  },
  {
    id: "case-flipkart-product-discovery",
    slug: "flipkart-product-discovery-tier2-3-funnel",
    track: "pm",
    level: "Intermediate",
    badge: "PM Deck • Drive Library",
    industry: "E-Commerce",
    company: "Flipkart",
    title: "Flipkart Product Discovery: Cutting 54.4% Bounce Rate in Tier 2 & 3 Cities",
    subtitle:
      "Improving discovery-to-engagement conversion by 5% in 3 months via AI-guided query translation, simplified filters, and vernacular trust cues.",
    readTime: "11 min read",
    month: "Dec 2026",
    problemStatement: `Background: Flipkart holds ~48% overall e-commerce share (60% in Tier 2 & 3 cities, ~₹70.5K Cr FY24 GMV, 50Cr+ downloads). However, 60% of Tier 2/3 users struggle with irrelevant search results, homepage clutter, and overwhelming filters—driving a 54.4% bounce rate within the first 1–2 minutes despite 74.4% mobile traffic.

Primary Research (40+ Tier 2/3 users): Users rely heavily on Ratings & Reviews (31), Brand Name (24), and Product Photos (13) to build trust, while failing on code-mixed queries (e.g., 'kurti under 500').

Goal: Improve the product discovery-to-engagement funnel to lift order conversion by 5% within 3 months.`,
    contextMetrics: [
      { label: "Tier 2/3 Share", value: "60% of Market" },
      { label: "Bounce Rate", value: "54.4% (<2 min)" },
      { label: "Mobile Traffic", value: "74.4%" },
      { label: "Conversion Goal", value: "+5% in 3 months" },
    ],
    frameworkUsed: "Funnel Drop-off Audit + 3-Persona Discovery Mapping + AI Search UX",
    walkthroughSteps: [
      {
        stepTitle: "1. Diagnose 3 Discovery Personas",
        detail:
          "(a) Cautious Optimizer (compares 10–15 items, shares screenshots, blocked by hard-to-compare variants); (b) Impatient Seeker (bounces in <90s on cluttered homepages); (c) Vernacular Explorer (uses mixed-language queries and visual navigation).",
      },
      {
        stepTitle: "2. Conversational AI Search & Code-Mixed NLP",
        detail:
          "Translate unclear or Hinglish/regional queries into structured intent filters automatically, reducing zero-result and irrelevant top-of-page listings.",
      },
      {
        stepTitle: "3. Trust-First Cards & Progressive Filters",
        detail:
          "Surface verified review counts, clear seller ratings, and return-policy badges directly on search cards while collapsing 20+ filters into 3–4 intent-based smart chips.",
      },
    ],
    keyTakeaways: [
      "Tier 2/3 discovery fails on code-mixed search NLP and visual clutter, not lack of catalog.",
      "Surfacing trust signals (verified reviews + return policy) at the search card level prevents early bounces.",
    ],
  },
  {
    id: "case-netflix-senior-citizens",
    slug: "netflix-product-design-senior-citizens",
    track: "pm",
    level: "Beginner",
    badge: "PM Design • Asked by Netflix",
    industry: "Media & OTT",
    company: "Netflix",
    title: "Netflix for Senior Citizens: Designing Inclusive OTT for 60+ Users",
    subtitle:
      "Using CIRCLES + RICE to solve email/autopay friction, small fonts, and content discovery via OTP login and Hindi voice navigation.",
    readTime: "9 min read",
    month: "Nov 2026",
    problemStatement: `Problem Statement: Design Netflix for senior citizens (60+ years) in India across app and web to increase average engagement time.

Key Barriers Identified:
• Sign-up & Payment: Many seniors lack active email IDs or struggle with autopay setup.
• Content Discovery: Overwhelmed by endless carousels; struggle to locate classic movies or favorite actors.
• App Navigation & Accessibility: Weak eyesight makes small metadata hard to read; switching subtitles or audio languages is buried in menus.`,
    contextMetrics: [
      { label: "Target Cohort", value: "60+ Years (India)" },
      { label: "Top RICE Score", value: "12.5 (OTP & Lang)" },
      { label: "North Star", value: "% Avg Session Time" },
      { label: "Framework", value: "CIRCLES + RICE" },
    ],
    frameworkUsed: "CIRCLES Product Design + User Journey Pain-Point Mapping + RICE Prioritization",
    walkthroughSteps: [
      {
        stepTitle: "1. Frictionless OTP Sign-Up & First-Screen Language Lock",
        detail:
          "Introduce mobile-number + OTP login (RICE 12.5) and an upfront regional language selector during onboarding, paired with optional family-assisted payment links.",
      },
      {
        stepTitle: "2. Voice-Enabled Search & Navigation",
        detail:
          "Let seniors speak commands like 'Search Dilwale Dulhaniya Le Jayenge' or 'Change subtitles to Hindi', plus actor/actress-based browsing tiles.",
      },
      {
        stepTitle: "3. High-Contrast Bigger Fonts & Nostalgia Curations",
        detail:
          "Provide a 'Senior Mode' toggle with larger typography (RICE 9) and curated classic cinema/serial rows to cut discovery paralysis.",
      },
    ],
    keyTakeaways: [
      "Designing for 60+ users starts at onboarding—replacing email/password with OTP removes the #1 drop-off.",
      "Voice navigation turns multi-tap settings (like subtitles) into single-step actions.",
    ],
  },
  {
    id: "case-meta-park-connect",
    slug: "meta-product-design-park-connect",
    track: "pm",
    level: "Beginner",
    badge: "PM Design • Asked by Meta",
    industry: "Social & Consumer",
    company: "Meta",
    title: "Meta Product Design: 'Park Connect' for Real-World Social Gatherings",
    subtitle:
      "Designing an activity-matching app for runners, dog walkers, and sports groups using MoSCoW prioritization and safety guardrails.",
    readTime: "9 min read",
    month: "Nov 2026",
    problemStatement: `Problem Statement: Design an innovative product for Meta to make park gatherings more social with strangers (ages 18–50 in Indian metros like Bengaluru, Gurugram, Hyderabad), focusing on user acquisition and engagement.

User Segments: Morning walkers/runners, pick-up sports players (cricket/football), parents with kids, and dog owners.`,
    contextMetrics: [
      { label: "Target Age", value: "18 – 50 Years" },
      { label: "Focus", value: "Acquisition & Engagement" },
      { label: "Prioritization", value: "MoSCoW Framework" },
      { label: "North Star", value: "Activity Join Texts" },
    ],
    frameworkUsed: "CIRCLES + MoSCoW Prioritization + Second-Order Safety Analysis",
    walkthroughSteps: [
      {
        stepTitle: "1. Must-Have MVP: Park Directory & Activity Feed",
        detail:
          "Launch a nearby-parks list (hours, facilities like tracks/playgrounds) paired with user profiles and a park-specific activity feed ('Morning Joggers Club', 'Looking for 2 cricket players').",
      },
      {
        stepTitle: "2. Privacy-First Matching (Won't-Have Guardrails)",
        detail:
          "Keep in-app messaging inside Meta's platform; explicitly exclude live exact-location pins or auto-exposing personal WhatsApp numbers to prevent stalking/security risks.",
      },
      {
        stepTitle: "3. Trust & Safety Layer",
        detail:
          "Embed 1-tap profile reporting and an SOS emergency-contact alert button, tracking weekly active group joins as the North Star metric.",
      },
    ],
    keyTakeaways: [
      "Explicitly defining 'Won't-Have' features (no raw WhatsApp/live-location leaks) shows strong second-order product judgment.",
    ],
  },
  {
    id: "case-amazon-choice-overload",
    slug: "amazon-reducing-choice-overload",
    track: "pm",
    level: "Intermediate",
    badge: "PM Teardown • Drive Library",
    industry: "E-Commerce",
    company: "Amazon",
    title: "Amazon Shopping App: Reducing Choice Overload & Decision Fatigue",
    subtitle:
      "Applying 5 Whys and First/Second-Order Thinking to fix duplicate listings, fake-review distrust, and missing side-by-side comparison tools.",
    readTime: "10 min read",
    month: "Nov 2026",
    problemStatement: `Core Problem: Users face severe decision fatigue on Amazon due to near-identical white-labeled listings, review farming, irrelevant sponsored ads, and no native side-by-side comparison—leading to lower trust and abandoned carts.`,
    contextMetrics: [
      { label: "Root Cause Tool", value: "5 Whys Analysis" },
      { label: "Risk Lens", value: "1st & 2nd Order Effects" },
      { label: "Core Fix", value: "AI Review + Compare" },
      { label: "Target", value: "Decision Speed & Trust" },
    ],
    frameworkUsed: "5 Whys + First-Principle Thinking + First/Second-Order Effect Evaluation",
    walkthroughSteps: [
      {
        stepTitle: "1. AI-Verified Reviews & Transparent Sponsored Labels",
        detail:
          "Deploy fake-review detection badges and clearer ad separation. Second-order check: avoid over-policing authentic niche/new seller reviews.",
      },
      {
        stepTitle: "2. Smart Side-by-Side Product Comparison",
        detail:
          "Let shoppers compare 2–3 shortlisted SKUs across key specs, warranty, and verified buyer pros/cons directly in the mobile app.",
      },
      {
        stepTitle: "3. Refined AI Personalization Without Filter Bubbles",
        detail:
          "Curate top 3–5 'Best Pick' options tuned to budget and past intent while keeping an easy toggle to explore broader catalog variety.",
      },
    ],
    keyTakeaways: [
      "Evaluating second-order effects (e.g., filter bubbles or hurting new sellers) separates senior PM answers from basic feature lists.",
    ],
  },
  {
    id: "case-spotify-engagement-retention",
    slug: "spotify-engagement-and-retention-product-deck",
    track: "pm",
    level: "Intermediate",
    badge: "PM Deck • Product Marathon",
    industry: "Media & Audio",
    company: "Spotify",
    title: "Spotify India: Driving Engagement & Retention Across Music and Podcasts",
    subtitle:
      "Mapping 8 core user flows across Avid Aarthi, Podcast Priya, and Casual Karthik to deepen social Blend and podcast community loops.",
    readTime: "10 min read",
    month: "Oct 2026",
    problemStatement: `Objective: Increase daily engagement and long-term retention for Spotify's Indian user base across both music streaming and podcasts (where self-improvement, true crime, and spiritual podcasts dominate).`,
    contextMetrics: [
      { label: "Personas", value: "3 Core Segments" },
      { label: "User Flows", value: "8 Interconnected Flows" },
      { label: "Framework", value: "ACE (Access/Content/Exp)" },
      { label: "Key Hook", value: "Blend + Podcast Comments" },
    ],
    frameworkUsed: "Mom-Test User Interviews + ACE Value Framework + Impact-Effort Matrix",
    walkthroughSteps: [
      {
        stepTitle: "1. Persona-Led Consumption Mapping",
        detail:
          "Avid Aarthi (60–120 min/day, 5+ playlists, flexes Wrapped & Blend), Podcast Priya (45–90 min/day, excited about podcast comments), Casual Karthik (10–30 min/day, relies on friends' recs & doesn't know Blend).",
      },
      {
        stepTitle: "2. Bridge Discovery to Social Retention",
        detail:
          "Prompt power users like Aarthi to onboard casual listeners like Karthik into shared Blend playlists, and expand interactive podcast comments/clips to turn passive listeners into community contributors.",
      },
    ],
    keyTakeaways: [
      "Power users (Avid Aarthi) are the best viral acquisition channel for casual listeners via collaborative features like Blend.",
    ],
  },
  {
    id: "case-nykaa-repeat-purchases",
    slug: "nykaa-capstone-repeat-purchases-loyalty",
    track: "pm",
    level: "Intermediate",
    badge: "Winning Deck • Product Space S12",
    industry: "Beauty & Retail",
    company: "Nykaa",
    title: "Nykaa Capstone: Driving Repeat Purchases & Loyalty Among First-Time Buyers",
    subtitle:
      "Leveraging content-commerce, AR try-ons, and 100+ omnichannel stores to lift retention against Myntra, Purplle, Tira, and Amazon.",
    readTime: "11 min read",
    month: "Oct 2026",
    problemStatement: `Background: Nykaa (~15–18M MAU, 2,000+ brands, 100+ stores) leads in authentic beauty & content-commerce, yet faces rising competition from Purplle (8–10M MAU, Tier 2/3 price focus), Tira (Reliance omnichannel), and Myntra (40–45M MAU). Goal: Convert one-time beauty buyers into loyal repeat shoppers.`,
    contextMetrics: [
      { label: "Nykaa MAU", value: "15 – 18 Million" },
      { label: "Brand Catalog", value: "2,000+ Brands" },
      { label: "Offline Stores", value: "100+ Stores" },
      { label: "Goal", value: "1st-Time → Repeat LTV" },
    ],
    frameworkUsed: "Competitor Benchmarking + Content-Commerce Loop + Replenishment UX",
    walkthroughSteps: [
      {
        stepTitle: "1. Post-Purchase Routine & Shade-Match Lock-In",
        detail:
          "Save verified skin-tone/AR try-on profiles after the first order and trigger timely replenishment nudges before serums/foundations run out.",
      },
      {
        stepTitle: "2. Omnichannel Loyalty & Content Integration",
        detail:
          "Unify online tutorial engagement with in-store beauty advisor perks so first-time buyers experience high-trust discovery without waiting for deep-discount sales.",
      },
    ],
    keyTakeaways: [
      "Authenticity + personalized routine memory creates a moat that pure discount marketplaces struggle to replicate.",
    ],
  },
  {
    id: "case-meesho-dice-orders",
    slug: "meesho-dice-challenge-increasing-orders-per-user",
    track: "pm",
    level: "Expert",
    badge: "Meesho DICE Winner • IIT Guwahati",
    industry: "Social Commerce",
    company: "Meesho",
    title: "Meesho DICE Challenge: Fixing Delivery Delays & Increasing Orders Per User",
    subtitle:
      "Diagnosing 32.8% delivery delays and 54.4% product mismatches across 125 surveyed users & 10,000+ reviews to boost repeat orders.",
    readTime: "12 min read",
    month: "Oct 2026",
    problemStatement: `Background: Meesho (120M+ MAU, 500M+ downloads, $3.9B valuation) serves Tier 2–4 resellers and buyers, yet faces 55% bounce rate, 47.2% occasional users, 50.4% support dissatisfaction, and NPS = 6 (17% ≤3-star Play Store reviews across 10,000+ analyzed reviews).

Primary Research (125 respondents): 32.8% cite delivery delays (causing 30% churn and 20-pt CSAT drop) and 54.4% cite product-description mismatches.`,
    contextMetrics: [
      { label: "Meesho MAU", value: "120M+ (500M+ DL)" },
      { label: "Mismatch Pain", value: "54.4% Users" },
      { label: "Delivery Delay", value: "32.8% (30% churn)" },
      { label: "Priority Formula", value: "(Impact × Strat.) / Effort" },
    ],
    frameworkUsed: "Sentiment Analysis (10K+ Reviews) + Priority Score Matrix ((I × S) / E)",
    walkthroughSteps: [
      {
        stepTitle: "1. Quantify Priorities with (Impact × Strategic Alignment) / Effort",
        detail:
          "Scored Delivery Delays highest (11.6), followed by Product Mismatch (10.3), Post-Purchase Engagement (8.4), and Personalization (7.0).",
      },
      {
        stepTitle: "2. Solve Product Mismatch & Logistics Trust",
        detail:
          "Mandate standardized visual quality checks/real-buyer photo tags for unbranded SKUs and introduce reseller-tier loyalty perks + proactive 3PL delay alerts.",
      },
    ],
    keyTakeaways: [
      "Scoring problem statements with a transparent (Impact × Strategic Alignment) / Effort formula makes prioritization defensible.",
    ],
  },
  {
    id: "case-myntra-fashion-discovery",
    slug: "myntra-capstone-effortless-fashion-discovery",
    track: "pm",
    level: "Intermediate",
    badge: "PM Capstone • Drive Library",
    industry: "Fashion & Retail",
    company: "Myntra",
    title: "Myntra Capstone: Fixing Funnel Drop-Offs in Fashion Discovery",
    subtitle:
      "Rescuing a -25% Browse→Search and -15% List→PDP drop-off across 90,000+ M-Now SKUs and surging Tier 2/3 fashion shoppers.",
    readTime: "10 min read",
    month: "Sep 2026",
    problemStatement: `Background: Myntra (₹5,122 Cr FY24 revenue, ₹31 Cr net profit, 30–35% Indian online fashion share, 90,000+ M-Now quick-commerce SKUs) sees high early session exits within 1–2 minutes.

Funnel Drop-Offs: Browse→Search (-25%, 70%→45%), Search→List (-10%, 45%→35%), List→PDP (-15%, 35%→20%), and PDP→Checkout (-12%, 20%→8%).`,
    contextMetrics: [
      { label: "FY24 Revenue", value: "₹5,122 Cr (30-35% share)" },
      { label: "Browse → Search", value: "-25% Drop-off" },
      { label: "List → PDP", value: "-15% Drop-off" },
      { label: "M-Now Q-Comm", value: "90,000+ SKUs" },
    ],
    frameworkUsed: "Conversion Funnel Decomposition + Tier 2/3 UX Audit",
    walkthroughSteps: [
      {
        stepTitle: "1. Cut Browse-to-Search Friction (-25% Leak)",
        detail:
          "Replace generic metro-heavy carousels with occasion/budget-led visual discovery feeds and vernacular/visual search shortcuts for Tier 2/3 shoppers.",
      },
      {
        stepTitle: "2. Lift List-to-PDP & Checkout Conversion",
        detail:
          "Add fit-confidence badges, quick-size availability previews on listing cards, and highlight M-Now fast-delivery filters upfront.",
      },
    ],
    keyTakeaways: [
      "Pinpointing exact step-by-step funnel percentages (70%→45%→35%→20%→8%) focuses engineering effort on the biggest leaks.",
    ],
  },
  {
    id: "case-mosaic-verified-flatmates",
    slug: "mosaic-verified-flatmates-co-living-capstone",
    track: "pm",
    level: "Beginner",
    badge: "PM Capstone • 0-to-1 Product",
    industry: "PropTech & Co-Living",
    company: "MOSAIC",
    title: "MOSAIC: Designing a 0-to-1 Verified Flatmate Discovery Platform",
    subtitle:
      "Solving the 60% co-living churn caused by incompatible roommates in India's $3B co-living TAM with people-first verification.",
    readTime: "10 min read",
    month: "Sep 2026",
    problemStatement: `Background: 360M internal migrants and 426M millennials drive India's $34.18B rental market ($3.0B co-living TAM, $270M SOM). Yet 60% abandon co-living due to incompatible roommates, lack of verification, and safety risks on broker-led property-first portals.`,
    contextMetrics: [
      { label: "Co-Living TAM", value: "$3.0B ($270M SOM)" },
      { label: "Incompatibility Churn", value: "60% Abandon" },
      { label: "Top Cities", value: "BLR, GGN, BOM, DEL" },
      { label: "Stage", value: "0-to-1 MVP" },
    ],
    frameworkUsed: "0-to-1 Product Strategy + Compatibility Matching + Trust Verification",
    walkthroughSteps: [
      {
        stepTitle: "1. People-First Verification & Lifestyle Matching",
        detail:
          "Mandate Aadhaar/LinkedIn/workplace verification and score lifestyle compatibility (sleep schedule, cleanliness, food habits, WFH vs office) before showing properties.",
      },
      {
        stepTitle: "2. Safe In-App Vibe Check & Split-Rent Onboarding",
        detail:
          "Enable masked in-app chat/video intro calls and transparent deposit/rent-split agreements to remove broker dependency.",
      },
    ],
    keyTakeaways: [
      "In shared housing, roommate compatibility is the primary retention driver—property listings are secondary.",
    ],
  },
  {
    id: "case-makemytrip-students",
    slug: "makemytrip-student-international-booking-strategy",
    track: "consulting",
    level: "Intermediate",
    badge: "MMT Young Turks • MDI Gurgaon",
    industry: "Travel & Hospitality",
    company: "MakeMyTrip",
    title: "MakeMyTrip: Winning the International Student Travel Segment",
    subtitle:
      "Primary research on 66 overseas students to fix the 48%→27% booking drop-off via baggage clarity, visa bundles, and student fare locks.",
    readTime: "11 min read",
    month: "Nov 2026",
    problemStatement: `Background: Indian students going abroad hit a 6-year high of 750,365 (+68% YoY). Primary research on 66 international student travelers revealed that while 75% explored MakeMyTrip, only 48% booked—citing unclear student discounts (68%), price spikes (44%), and poor customer service (38%).`,
    contextMetrics: [
      { label: "India Outbound", value: "750K+ Students (+68%)" },
      { label: "Primary Research", value: "66 Student Flyers" },
      { label: "Top Need", value: "94% Baggage Policy" },
      { label: "Clarity Gap", value: "68% Unclear Deals" },
    ],
    frameworkUsed: "Customer Journey Funnel + Persona Segmentation + Feature Prioritization",
    walkthroughSteps: [
      {
        stepTitle: "1. Target Study Abroad Scholars & Budget Explorers",
        detail:
          "94% prioritize extra student baggage policies, 67.6% reschedule flexibility, and 61.8% transit-visa clarity over generic hotel upsells.",
      },
      {
        stepTitle: "2. Dedicated Student Hub & Bundled Visa/Stay Flow",
        detail:
          "Create a verified '.edu'/offer-letter student portal with transparent baggage allowances, fare-lock options during visa waits, and university-proximity housing bundles.",
      },
    ],
    keyTakeaways: [
      "Student international bookings are driven by baggage allowances and reschedule flexibility more than marginal base-fare cuts.",
    ],
  },
  {
    id: "case-cocacola-coke-buddy",
    slug: "coca-cola-coke-buddy-eb2b-rural-penetration",
    track: "consulting",
    level: "Expert",
    badge: "Coca-Cola Disrupt • MDI Gurgaon",
    industry: "FMCG & B2B",
    company: "Coca-Cola (HCCB)",
    title: "Coca-Cola Disrupt: Scaling 'Coke Buddy' E-B2B App Across Rural Kiranas",
    subtitle:
      "Onboarding 180,000 rural outlets via 'Samiti Groups', Buddy Ombudsman, and vernacular voice ('Coke Buddy Bol') at ₹325 CAC.",
    readTime: "13 min read",
    month: "Oct 2026",
    problemStatement: `Objective: Drive onboarding, adoption, and retention of HCCB's E-B2B 'Coke Buddy' app across 12M target rural and upcountry Kiranas currently reliant on wholesalers and RSU/pre-sell visits.

Key Barriers (13 retailer interviews): Lack of app awareness, tech-literacy gaps, fear of losing personal relationships, outlet registration friction, and wholesaler credit preference.`,
    contextMetrics: [
      { label: "Target Outlets", value: "180K Rural / Yr 1" },
      { label: "Expected MTU", value: "135,000 Retailers" },
      { label: "Variable CAC", value: "₹325 / Outlet" },
      { label: "Rural ARPU", value: "₹1.45 Lakhs" },
    ],
    frameworkUsed: "Channel Conflict Audit + Rural GTM ('Samiti Groups') + Unit Economics",
    walkthroughSteps: [
      {
        stepTitle: "1. 'Samiti Groups' Inspired by HUL Shakti",
        detail:
          "Cluster small Kirana/pan-shop owners (especially women-led groups) for group bulk ordering and shared credit discounts—unlocking ~65% of rural demand.",
      },
      {
        stepTitle: "2. 'Coke Buddy Bol' & Buddy Ombudsman",
        detail:
          "Deploy native-language voice ordering ('Coke Buddy Bol'), incentivize local 'Cycle Buddy' Ombudsmen for door-to-door onboarding, and add 1-photo damaged-order replacement.",
      },
    ],
    keyTakeaways: [
      "Rural B2B digitization succeeds when digital apps preserve human trust via local Ombudsmen and group credit.",
    ],
  },
  {
    id: "case-marico-saffola-fittify",
    slug: "marico-over-the-wall-saffola-fittify-pro-vit",
    track: "consulting",
    level: "Intermediate",
    badge: "Marico OTW S10 • Finalist",
    industry: "FMCG & Nutrition",
    company: "Marico",
    title: "Marico Over The Wall: Launching Maltitol-Free 'Saffola Fittify Pro-Vit'",
    subtitle:
      "Capturing a $6B→$10B healthy snacking market by filling the protein-wafer whitespace with 20g protein, zero-maltitol SKUs.",
    readTime: "11 min read",
    month: "Sep 2026",
    problemStatement: `Objective: Help Marico double its healthy-foods revenue (₹450 Cr → ₹850–1,000 Cr) by launching a differentiated snacking line. Primary research (20 interviews, 105+ survey responses across 7 cities) showed consumers dislike chalky, high-maltitol protein bars.`,
    contextMetrics: [
      { label: "TAM (2022→26)", value: "$6B → $10B (6.2% CAGR)" },
      { label: "Primary Research", value: "105+ Survey / 20 Int." },
      { label: "SKU Pricing", value: "₹50 (30g) / ₹100 (60g)" },
      { label: "Protein / Bar", value: "8g – 20g (0 Maltitol)" },
    ],
    frameworkUsed: "4Ds Diversification + STP + Gap & Channel Analysis",
    walkthroughSteps: [
      {
        stepTitle: "1. Whitespace: Crunch of Wafers + Clean Protein",
        detail:
          "Launch Saffola Fittify Pro-Vit (Oatmeal & Chocolate wafer bars, 20g protein in 60g SKU @ ₹100) with zero Maltitol or artificial preservatives.",
      },
      {
        stepTitle: "2. Channel Mix: General/Modern Trade + Fitness Centers",
        detail:
          "Target General Grocery (43.6%), Modern Trade (20.1%), Hypermarts (19.5%), and Fitness Centers (8.7%) for 16–40 yr urban fitness & convenience seekers.",
      },
    ],
    keyTakeaways: [
      "Addressing an ingredient pain point (Maltitol digestive discomfort) creates a sharp, credible product differentiator.",
    ],
  },
  {
    id: "case-samsung-smart-gallery",
    slug: "samsung-edge-genai-sm-art-gallery-retail",
    track: "consulting",
    level: "Intermediate",
    badge: "Samsung E.D.G.E. • MICA",
    industry: "Consumer Electronics & AI",
    company: "Samsung",
    title: "Samsung E.D.G.E.: 'SM-ART Gallery' GenAI Retail Experience",
    subtitle:
      "Turning Samsung Experience Stores into live GenAI art galleries on Frame TVs to lift in-store dwell time and brand recall.",
    readTime: "10 min read",
    month: "Sep 2026",
    problemStatement: `Background: Research across 118 consumers (ages 20–35) and 10 Samsung store owners showed 80% value retail experience before gadget purchase and 59% expect cutting-edge digital experiences, yet stores struggle with passive displays.`,
    contextMetrics: [
      { label: "Primary Research", value: "118 Consumers + 10 Stores" },
      { label: "Experience Value", value: "80% Seek In-Store" },
      { label: "GenAI Expectation", value: "59% Youth" },
      { label: "Core Tech", value: "Frame TV + Stable Diffusion" },
    ],
    frameworkUsed: "Sentiment & Factor Analysis + Experiential Retail Architecture",
    walkthroughSteps: [
      {
        stepTitle: "1. Real-Time GenAI Art & Audio Guides on Frame TVs",
        detail:
          "Let visitors speak or prompt themes in-store to generate bespoke artwork live on Samsung Frame TVs, complete with personalized GenAI audio stories.",
      },
      {
        stepTitle: "2. Continuous Feedback Loop & Store Conversion",
        detail:
          "Use automated quality checks and visitor theme preferences to drive emotional brand recall and Frame TV / ecosystem upsells.",
      },
    ],
    keyTakeaways: [
      "Experiential retail works best when it showcases flagship hardware (Frame TV) through interactive co-creation.",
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
