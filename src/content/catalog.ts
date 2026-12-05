import renames from "./writing-renames.json";

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  placeholder: boolean;
};

export const profile = {
  roleLine:
    "[PLACEHOLDER: Engineer working across software, infrastructure and security]",
  intro:
    "[PLACEHOLDER: I design and build dependable software and the systems around it, with a habit of asking how things fail. This site collects my projects, small tools and notes.]",
  currentFocus:
    "[PLACEHOLDER: Currently focused on secure-by-default developer tooling]",
  email: "[PLACEHOLDER: email address]",
  profiles: ["[PLACEHOLDER: GitHub]", "[PLACEHOLDER: LinkedIn]"],
  year: "[PLACEHOLDER: year]",
  placeholder: true,
} as const;

export const contact = {
  line: "[PLACEHOLDER: Email is the best way to reach me. I read everything and reply when I can.]",
  placeholder: true,
} as const;

const year = "[PLACEHOLDER: 20XX]";
const highlights = [
  "[PLACEHOLDER: Verified highlight.]",
  "[PLACEHOLDER: Verified highlight.]",
];

export const experience = [
  {
    slug: "role-3",
    title: "[PLACEHOLDER: Senior engineer]",
    organisation: "[PLACEHOLDER: A technology company]",
    dates: year + "–present",
    summary:
      "[PLACEHOLDER: One or two sentences describing scope and focus, without internal or customer detail.]",
    highlights,
    placeholder: true,
  },
  {
    slug: "role-2",
    title: "[PLACEHOLDER: Engineer]",
    organisation: "[PLACEHOLDER: A financial services organisation]",
    dates: year + "–" + year,
    summary: "[PLACEHOLDER: One or two sentences.]",
    highlights,
    placeholder: true,
  },
  {
    slug: "role-1",
    title: "[PLACEHOLDER: Graduate or first role]",
    organisation: "[PLACEHOLDER: A university or first employer]",
    dates: year + "–" + year,
    summary: "[PLACEHOLDER: One sentence.]",
    highlights,
    placeholder: true,
  },
] as const;

export type Project = Entry & {
  year: string;
  role: string;
  type: string;
  stack?: string;
  context?: string;
  constraints?: string;
  approach?: readonly string[];
  outcome?: string;
  links?: readonly string[];
};

const approach =
  "[PLACEHOLDER: The key decisions and trade-offs, in three short paragraphs. Prototypes may repeat this line to fill three paragraphs.]";
const detail = {
  context:
    "[PLACEHOLDER: Why the problem mattered, in two or three sentences.]",
  constraints: "[PLACEHOLDER: The honest limits of the project.]",
  approach: [approach, approach, approach],
  outcome: "[PLACEHOLDER: Verified outcome, or omitted.]",
  links: ["[PLACEHOLDER: Source]", "[PLACEHOLDER: Write-up]"],
  placeholder: true,
};

export const projects: readonly Project[] = [
  {
    slug: "ledger-of-changes",
    title: "[PLACEHOLDER: Ledger of Changes]",
    summary:
      "[PLACEHOLDER: An append-only audit trail for configuration changes, designed so tampering is detectable.]",
    year,
    role: "[PLACEHOLDER: Sole engineer]",
    type: "software",
    stack: "[PLACEHOLDER: TypeScript, PostgreSQL, Merkle trees]",
    ...detail,
  },
  {
    slug: "quiet-hours",
    title: "[PLACEHOLDER: Quiet Hours]",
    summary:
      "[PLACEHOLDER: A small scheduling service that batches non-urgent alerts so on-call engineers can sleep.]",
    year,
    role: "[PLACEHOLDER: Lead engineer]",
    type: "system",
    stack: "[PLACEHOLDER: Go, Redis]",
    ...detail,
  },
  {
    slug: "paper-trail",
    title:
      "[PLACEHOLDER: Paper Trail: a study of how small teams document incidents]",
    summary:
      "[PLACEHOLDER: Research notes and a template for writing incident reviews people actually read.]",
    year,
    role: "[PLACEHOLDER: Author]",
    type: "research",
    placeholder: true,
  },
];

const articleDate = "[PLACEHOLDER: 20XX-XX-XX]";
export const articleBody = "[PLACEHOLDER: Article body.]";

export const writing = [
  {
    slug: "threat-models-for-small-teams",
    title: "[PLACEHOLDER: Threat modelling for teams of three]",
    summary:
      "[PLACEHOLDER: A lightweight way to ask “what could go wrong?” before it does.]",
    date: articleDate,
    placeholder: true,
  },
  {
    slug: "boring-infrastructure",
    title: "[PLACEHOLDER: In praise of boring infrastructure]",
    summary:
      "[PLACEHOLDER: Why the most reliable systems I’ve seen were the least interesting.]",
    date: articleDate,
    placeholder: true,
  },
  {
    slug: "reading-logs",
    title: "[PLACEHOLDER: Notes on reading logs like a detective]",
    summary: "[PLACEHOLDER: Short.]",
    date: articleDate,
    placeholder: true,
  },
] as const;

/** Renamed article slugs that still render their entry (writing-renames.json). */
export const writingAliases = new Map<string, (typeof writing)[number]>(
  renames.renamed.map(({ current, article }) => {
    const entry = writing.find(({ slug }) => slug === article);
    if (!entry) throw new Error("Unknown renamed article " + article);
    return [current, entry];
  }),
);
