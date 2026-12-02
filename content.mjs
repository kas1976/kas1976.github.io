// Everything the site says lives in this file. Edit here, then `node build.mjs`.
// Rule for every line: it must already be public (the LinkedIn article of 26 Nov 2026,
// skrimpers.com, the public skrimpers-platform README) or a count read from the repos.
// Never: family names, health values, tax/crypto/wealth amounts, addresses, client names.

export const meta = {
  updated: "2026-12-02",
  title: "Kevin Steed · What I build with AI",
  description:
    "Enterprise transformation executive and hands-on AI builder. Systems I designed, built and run every day, and how I keep them honest.",
  linkedin: "https://www.linkedin.com/in/steed-kevin",
  github: "https://github.com/kas1976",
  article:
    "https://www.linkedin.com/pulse/12-months-5000-ai-estimated-50000-payback-kevin-steed-bki6e/",
};

export const hero = {
  name: "Kevin Steed",
  role: "Enterprise transformation executive · Hands-on AI builder",
  place: "Zurich, Switzerland",
  lede:
    "For 25 years I delivered large regulated programmes at UBS, Credit Suisse and Bank of America, often after earlier attempts had stalled. For the last twelve months I have built with AI the same way: rules in code, an independent check on every important number, and a person approving anything that matters.",
};

// Figures as published in the article (26 Nov 2026). Estimates are labelled as such.
export const stats = [
  { n: "31", u: "projects", note: "in 12 months" },
  { n: "1.1M", u: "lines of code", note: "incl. tests" },
  { n: "~150B", u: "tokens", note: "estimate; 86B measured" },
  { n: "~10×", u: "estimated payback", note: "$50k on $5k of AI" },
];

export const flagships = [
  {
    key: "athena",
    name: "Athena",
    logo: "img/athena-logo.webp",
    tag: "In daily use since July 2026",
    kicker: "A chief of staff I talk to on my morning walk",
    body:
      "A native iPhone app, a Garmin watch app and a web cockpit over one system that runs my goals, schedule, health data, admin and open work. I use it entirely by voice through AirPods: it reviews and drafts email in English or German, works through tickets, and briefs me on the day.",
    points: [
      ["Integrations", "Jira, Gmail, Outlook, Google Calendar, WhatsApp, iMessage, Git, Garmin and a blood-pressure wearable"],
      ["Agents by voice", "Say yes on a walk and a coding agent builds, tests and deploys a fix: $10 budget, 20-minute limit, one explicit yes per job. The first went live eleven minutes after dispatch"],
      ["Controls", "AI proposes, I approve. Changes wait in an approval queue; email can never be approved in one step. The 06:00 brief is built by deterministic code, so it still goes out if the model fails"],
    ],
    image: "img/athena-watch.webp",
    alt: "Four Athena screens on a Garmin Fenix 8: the hub, food, today and the robot mower controls",
    caption: "Athena on a Garmin Fenix 8: the hub and three of its screens.",
  },
  {
    key: "hermes",
    name: "Hermes",
    logo: "img/hermes-logo.webp",
    tag: "Built August 2026",
    kicker: "A one-person family office, validated like a bank model",
    body:
      "Every morning Hermes reads positions and balances, runs forward-looking scenarios across tax regimes and currencies, and recommends actions such as tax-loss harvesting. It researches and recommends; it cannot place an order.",
    points: [
      ["Scale", "58 registered data sources, six simulation methods, 8,000 permutations each daily run, market history back to 1871"],
      ["Stress tests", "Scenario tiers borrowed from the Federal Reserve's CCAR discipline: baseline, adverse, severely adverse"],
      ["Validation", "An independent reference model that shares no code, four levels of checks. Cash flows reconcile within $1,000 over 45 years; the US tax engine matches three filed returns within $2.16"],
    ],
    image: "img/hermes-six-ways.webp",
    alt: "Chart: one hypothetical retirement plan tested six ways, with share of paths funded under each method",
    caption: "One hypothetical plan, tested six ways and never averaged into one number.",
  },
  {
    key: "skrimpers",
    name: "Skrimpers",
    logo: "img/skrimpers-logo.webp",
    tag: "Live since March 2026 · skrimpers.com",
    link: "https://skrimpers.com",
    kicker: "A production data platform on AWS, built solo",
    body:
      "Where should I shop this week? Skrimpers prices identical products across nine Swiss grocers that share no product codes, every morning, plus fuel and EV charging across Switzerland and 100 km over the border.",
    points: [
      ["Platform", "Scrapers on ECS Fargate, a four-layer medallion pipeline on S3, 22 Lambda functions, Step Functions, DynamoDB, a React PWA in four languages"],
      ["AI where rules stop", "Rules classify most products; AI handles the rest, and low-confidence matches go to a human review queue"],
      ["Run like a product", "About 5,000 automated tests. When two agents burned 3.4 million tokens on one ticket, I switched the agent fleet off and replaced a costly AI watchdog with a near-zero-cost Lambda"],
    ],
    image: "img/skrimpers-home.webp",
    image2: "img/skrimpers-fuel.webp",
    alt: "Skrimpers home page: the weekly basket ranked by store",
    alt2: "Skrimpers fuel page: today's cheapest stations on a map of Zurich",
    caption: "skrimpers.com: the weekly basket by store, and today's fuel prices.",
  },
];

export const builds = [
  {
    name: "Coastal property screen",
    tag: "Geospatial · Python",
    body:
      "About 49,000 waterfront lots and 598 schools in British Columbia, Washington and Oregon, scored on LiDAR relief, tide records, tsunami, landslide and liquefaction zones, schools, crime and tax. Scoring is code, not a model, and a blank is never read as safe.",
    image: "img/pnw-map.webp",
    alt: "Map of the Salish Sea with scored waterfront lots, school catchments and tsunami zones",
  },
  {
    name: "Astraeus",
    tag: "Hardware · iOS · Raspberry Pi",
    body:
      "Remote control for a Celestron telescope, focus motor and camera through a Raspberry Pi: sky map, plate solving, autofocus and image stacking. A Sun-safety interlock refuses to slew near the Sun. Built in about a week.",
    image: "img/astraeus-sky.webp",
    alt: "Astraeus sky view with constellations and Saturn",
  },
  {
    name: "3D anatomical model",
    tag: "Medical imaging · education",
    body:
      "An interactive heart model built from CT and MRI data and an open anatomical atlas, with measured chamber volumes and simulated motion. An educational rendering, never a diagnostic one.",
    image: "img/heart-model.webp",
    alt: "Rendered 3D heart with coronary arteries",
  },
];

export const more = [
  ["Job-search engine with an anti-fabrication gate", "One canonical fact base I confirm myself. Every generated letter is checked by rules and by a second model told to disprove the first; any critical finding blocks it."],
  ["Wearable signal decoding", "Decoded a blood-pressure band's raw 100 Hz pulse data over Bluetooth and built my own estimator, validated one held-out day at a time. Labelled a trend, never a clinical reading."],
  ["Exam-prep app", "Adaptive practice for the Zurich Gymnasium entrance exam: 7,400+ questions across 165 skills, timed mocks and a parent dashboard. In family use."],
  ["Website audit pipeline", "Crawled 428 agency sites (2,192 pages) and scored them on an 11-point checklist with a local vision model, calibrated against Claude's review."],
  ["Local-model media", "An eight-minute animated short, with art, voices and lip-sync rendered on open-source models running at home."],
  ["And the petty ones", "An iOS app and watch launcher whose only job is to protect a language-app streak."],
];

export const principles = [
  ["Rules first, AI second", "Code decides what is allowed. Models handle what the rules cannot, and their output is checked."],
  ["An independent second pass", "Important numbers are recomputed by a separate model or a separate method before I rely on them."],
  ["Approval at the point of action", "Nothing trades, sends or deploys without an explicit yes, and each system keeps a record of what was decided."],
  ["Switch it off when it doesn't pay", "I shut down an agent fleet, dropped a fine-tuned model that underperformed and shelved a marketplace when the economics weren't there."],
];

export const record = [
  ["$660B", "UBS's first integrated Credit Suisse divisional balance sheet, after five earlier attempts had stalled"],
  ["$240M", "Credit Suisse CCAR stress-testing IT portfolio, 350+ IT staff, Federal Reserve deliveries"],
  ["CHF 45M", "Expected-credit-loss programme (CECL, then IFRS 9): taken over mid-flight and delivered ahead of plan"],
  ["5 in 6", "Google Cloud pilot: five applications migrated in six months, reported to the CIO and COO"],
];
