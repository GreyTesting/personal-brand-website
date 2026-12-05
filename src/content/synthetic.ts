// SYNTHETIC design-review fixture (Cycle 03, item 12).
//
// Everything in this file is fiction written at realistic length so layouts
// can be judged with real-length titles, summaries, fact sheets, experience
// entries and an article. It is used only when SITE_SYNTHETIC=true
// (src/lib/synthetic.ts). It is never part of the default build and never
// indexable. Organisations are invented and marked “(fictional)”, and every
// date sits in the 2030s so no real timeline can be inferred. Contact details
// stay as placeholders in this mode so no invented address can be mistaken for
// a real one. Do not copy any of this text into real content.
//
// Every human-readable string is exported with a visible “Synthetic: ” label
// (brief §2.9). Slugs, link targets, types and the 2030s dates stay bare so
// identifiers keep working and tabular dates keep their real width.

export const syntheticLabel = "Synthetic: ";
const bare = new Set(["slug", "href", "type", "year", "dates", "date"]);

function label<T>(value: T, key?: string): T {
  if (typeof value === "string")
    return (key && bare.has(key) ? value : syntheticLabel + value) as T;
  if (Array.isArray(value)) return value.map((item) => label(item, key)) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([name, item]) => [name, label(item, name)]),
    ) as T;
  return value;
}

const rawProfile = {
  roleLine:
    "Engineer working across distributed systems, platform reliability and the security of the tools other engineers depend on",
  intro:
    "I build dependable software and the systems around it, and I spend most of my time asking how things fail before they do. This site collects projects, small browser tools and longer notes.",
  currentFocus:
    "Currently focused on making secure defaults the easiest path for teams who ship several times a day.",
};

const rawContact = {
  line: "Email is the best way to reach me about systems work, writing or a tool on this site. I read everything and reply within a week.",
};

const rawExperience = [
  {
    slug: "role-4",
    title: "Principal engineer, platform reliability and developer security",
    organisation: "Halden & Marsh Logistics Cooperative (fictional)",
    dates: "2034–present",
    summary:
      "Leads a group of eleven engineers responsible for the deployment platform, the build pipeline and the guard rails that stop unsafe changes from reaching production. Sets the technical direction for incident review and on-call health across four product teams.",
    highlights: [
      "Replaced a hand-maintained release checklist with policy checks that run on every change, so a skipped step now fails the build instead of relying on memory.",
      "Introduced a blameless incident review format that the wider organisation later adopted as its default.",
      "Mentored three engineers into senior roles.",
    ],
  },
  {
    slug: "role-3",
    title: "Senior software engineer",
    organisation: "Brightwater Municipal Data Office (fictional)",
    dates: "2032–2034",
    summary:
      "Built and ran the internal services that published open datasets for a mid-sized city, from ingestion through validation to the public catalogue.",
    highlights: [
      "Designed a validation stage that rejected malformed uploads with a readable explanation rather than a stack trace.",
      "Cut the time to publish a corrected dataset from days to under an hour.",
    ],
  },
  {
    slug: "role-2",
    title: "Software engineer",
    organisation: "Corrie Street Payments Studio (fictional)",
    dates: "2031–2032",
    summary:
      "Worked on settlement reporting for small merchants, owning the export service and its audit trail.",
    highlights: [
      "Wrote the reconciliation job that flagged mismatched totals before merchants saw them.",
      "Documented the export formats so support staff could answer questions without paging an engineer.",
    ],
  },
  {
    slug: "role-1",
    title: "Graduate engineer",
    organisation: "Ashgrove Institute of Applied Computing (fictional)",
    dates: "2030–2031",
    summary: "Rotated through infrastructure, testing and support teams.",
    highlights: [
      "Automated the lab’s nightly test reports.",
      "Ran the onboarding sessions for the following intake.",
    ],
  },
];

const rawProjects = [
  {
    slug: "ledger-of-changes",
    title: "Ledger of Changes: a tamper-evident record of configuration",
    summary:
      "An append-only audit trail for configuration changes, built so any edit to history is detectable by anyone holding an earlier checkpoint.",
    year: "2034–2035",
    role: "Sole engineer, from first sketch to production rollout",
    type: "software",
    stack:
      "TypeScript, PostgreSQL, Merkle trees, signed checkpoints, a small command-line verifier",
    context:
      "Configuration drift caused more of the fictional team’s incidents than code changes did, yet nobody could say with confidence who had changed what, or when. The existing logs could be edited by the same people whose changes they recorded, so they settled arguments rather than answering questions.",
    constraints:
      "It had to run on the database the team already operated, add no more than a few milliseconds to a change, and remain verifiable by an engineer with nothing but a laptop and the published checkpoints. It does not prevent a bad change; it only makes a hidden one impossible.",
    approach: [
      "Each change is written as a record that includes the hash of the record before it, and every hour the service publishes a signed checkpoint of the current root. Rewriting any earlier record changes every later hash, so a verifier holding an old checkpoint notices immediately.",
      "The harder problem was operational rather than cryptographic. Keys rotate, services are restored from backups and clocks disagree, and each of those had to produce a clear, explainable result in the verifier rather than a false alarm that people would learn to ignore.",
      "The verifier deliberately prints its reasoning step by step. When it fails, it names the first record that does not match and the checkpoint that disagrees with it, which turned out to matter more to the team than the speed of the check.",
    ],
    outcome:
      "In this fictional account, the ledger ran for a year across forty services and caught two unrecorded manual edits during routine verification, both explained and corrected the same day.",
    links: [
      {
        label: "Source code",
        href: "https://example.com/synthetic/ledger-of-changes",
      },
      {
        label: "Write-up",
        href: "/writing/threat-models-for-small-teams/",
      },
    ],
    placeholder: false,
  },
  {
    slug: "quiet-hours",
    title: "Quiet Hours: batching alerts so on-call can sleep",
    summary:
      "A small scheduling service that holds non-urgent alerts overnight and delivers them as one morning digest, so on-call engineers are woken only for pages that need a human now.",
    year: "2033",
    role: "Lead engineer",
    type: "system",
    stack: "Go, Redis",
    context:
      "On-call engineers on the fictional team were woken four or five times a night, mostly for alerts that could safely wait until morning.",
    constraints:
      "The service could never delay a genuinely urgent page, and it had to fail open: if it was unavailable, alerts went straight through.",
    approach: [
      "Alerts are classified by rules the owning team writes and reviews, never by the service guessing.",
      "Held alerts are stored with their original timestamps and delivered in order, so the morning digest reads like a timeline.",
    ],
    outcome:
      "Night pages fell by roughly two thirds in this fictional account, with no urgent alert delayed.",
    links: [
      {
        label: "Source code",
        href: "https://example.com/synthetic/quiet-hours",
      },
      { label: "Design notes", href: "/writing/boring-infrastructure/" },
    ],
    placeholder: false,
  },
  {
    slug: "paper-trail",
    title: "Paper Trail: how small teams document incidents",
    summary:
      "Research notes and a template for writing incident reviews that people actually read, drawn from forty fictional reviews of varying quality.",
    year: "2035",
    role: "Author",
    type: "research",
    placeholder: false,
  },
];

const rawWriting = [
  {
    slug: "threat-models-for-small-teams",
    title: "Threat modelling for teams of three, in forty minutes",
    summary:
      "Most threat modelling advice assumes a security team and a week of workshops. Small teams need something they can do in forty minutes and repeat.",
    date: "2035-03-14",
  },
  {
    slug: "boring-infrastructure",
    title: "In praise of boring infrastructure",
    summary:
      "Why the most reliable systems I have seen were the least interesting ones to describe, and what that says about where engineering attention should go.",
    date: "2034-11-02",
  },
  {
    slug: "reading-logs",
    title: "Notes on reading logs like a detective",
    summary:
      "Start with the last line, work backwards, and write down what you expected to see before you look. A short field guide to reading logs under pressure.",
    date: "2034-06-21",
  },
];

const rawArticle = {
  opening:
    "Every team already does some threat modelling. It happens in the moment someone says “what if the token leaks?” during a review, and in the pause before a change to the login flow is merged. The trouble is that it happens unevenly, depends on who is in the room, and leaves no record for the next person who changes the same code.",
  noted:
    "The heavyweight methods solve that by making the exercise formal: a facilitator, a full system diagram, a catalogue of threat categories and a spreadsheet of mitigations. For a team of three that ships every day, the cost is the problem. The diagram is out of date by the time it is finished, and the spreadsheet becomes a document people are afraid to open.",
  heading: "Forty minutes, four questions",
  middle:
    "The version that has worked best is short enough to repeat. Pick one change or one component, not the whole system. Then answer four questions out loud and write the answers down in the pull request: what are we building, what can go wrong, what are we going to do about it, and did we do a good enough job? The last question is the one teams skip, and it is the one that makes the next session faster.",
  afterCode: [
    "A worked example helps. The token above is unsigned and decodes cleanly, which is exactly the problem: a service that trusts a token because it decodes, rather than because its signature verifies, will accept this one. Writing that sentence in a review takes ten seconds and prevents a class of bug that has caused real outages elsewhere.",
    "The written answers matter more than the format. A paragraph in the pull request, linked from the component’s README, is enough. When the component changes, the paragraph is the first thing the reviewer reads, and the question “is this still true?” does most of the work.",
  ],
  footnoted:
    "None of this replaces a specialist review for high-risk systems. It does make sure the obvious questions get asked every time, by whoever happens to be on the change, and that the answers survive the people who gave them.",
  note: "This fictional article was written for the site’s design review and describes no real team, system or incident. The four questions are adapted from a widely shared framing of threat modelling.",
};

const rawAboutApproach = [
  "I like problems where the failure modes are more interesting than the happy path. Most of my work has been on the systems around a product rather than the product itself: the pipelines that ship it, the guard rails that keep it safe and the tools people reach for at three in the morning.",
  "I try to make the safe choice the easy one. A rule that depends on everyone remembering it will eventually be forgotten, so I would rather encode it in a check, a template or a default, and spend the saved attention on the problems that genuinely need judgement.",
  "Outside the day job I write about what I learn and build small tools that run entirely in the browser. Both are ways of thinking in public, and both keep me honest about what I actually understand.",
];

const rawSecurityThinking = {
  intro:
    "Security is part of how I build things because the cheapest vulnerability to fix is the one that was never shipped, and most of them are prevented by ordinary engineering discipline rather than heroics.",
  outro:
    "The Experience page and the Writing section describe fictional security-relevant work in this synthetic build.",
};

const rawIndexIntros = {
  projects:
    "Systems that make failure visible early, built for small teams who run what they ship.",
  writing:
    "Notes on reliability, security and the unglamorous engineering that keeps both.",
};

export const syntheticIndexIntros = label(rawIndexIntros);
export const syntheticProfile = label(rawProfile);
export const syntheticContact = label(rawContact);
export const syntheticExperience = label(rawExperience);
export const syntheticProjects = label(rawProjects);
export const syntheticWriting = label(rawWriting);
export const syntheticArticle = label(rawArticle);
export const syntheticAboutApproach = label(rawAboutApproach);
export const syntheticSecurityThinking = label(rawSecurityThinking);
