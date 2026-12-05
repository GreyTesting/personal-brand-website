import renames from "./writing-renames.json";
import { syntheticContent } from "../lib/synthetic";
import {
  syntheticArticle,
  syntheticContact,
  syntheticExperience,
  syntheticIndexIntros,
  syntheticProfile,
  syntheticProjects,
  syntheticWriting,
} from "./synthetic";

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  placeholder: boolean;
};

const placeholderProfile = {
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

export const profile = syntheticContent
  ? { ...placeholderProfile, ...syntheticProfile }
  : placeholderProfile;

const placeholderContact = {
  line: "[PLACEHOLDER: Email is the best way to reach me. I read everything and reply when I can.]",
  placeholder: true,
} as const;

export const contact = syntheticContent
  ? { ...placeholderContact, ...syntheticContact }
  : placeholderContact;

const year = "[PLACEHOLDER: 20XX]";
const highlights = [
  "[PLACEHOLDER: Verified highlight.]",
  "[PLACEHOLDER: Verified highlight.]",
];

export type ExperienceEntry = {
  slug: string;
  title: string;
  organisation: string;
  dates: string;
  summary: string;
  highlights: readonly string[];
  placeholder: boolean;
};

const placeholderExperience: readonly ExperienceEntry[] = [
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
];

// Synthetic entries keep `placeholder: true` so every synthetic route stays
// out of the sitemap and carries noindex even if another guard were removed.
export const experience: readonly ExperienceEntry[] = syntheticContent
  ? syntheticExperience.map((entry) => ({ ...entry, placeholder: true }))
  : placeholderExperience;

// F14: type values stay lowercase in data and display as labels.
export function typeLabel(type: string) {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export type ProjectLink = { label: string; href: string };

export type Project = Entry & {
  year: string;
  role: string;
  type: string;
  stack?: string;
  context?: string;
  constraints?: string;
  approach?: readonly string[];
  outcome?: string;
  links?: readonly (string | ProjectLink)[];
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

const placeholderProjects: readonly Project[] = [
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

export const projects: readonly Project[] = syntheticContent
  ? syntheticProjects.map((entry) => ({ ...entry, placeholder: true }))
  : placeholderProjects;

const articleDate = "[PLACEHOLDER: 20XX-XX-XX]";
export const articleBody = "[PLACEHOLDER: Article body.]";

export type WritingEntry = Entry & { date: string };

const placeholderWriting: readonly WritingEntry[] = [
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
];

export const writing: readonly WritingEntry[] = syntheticContent
  ? syntheticWriting.map((entry) => ({ ...entry, placeholder: true }))
  : placeholderWriting;

// One article body serves every Writing entry until real articles exist.
export const article = syntheticContent
  ? syntheticArticle
  : {
      opening: articleBody,
      noted: articleBody,
      heading: "Article body",
      middle: articleBody,
      afterCode: [articleBody, articleBody],
      footnoted: articleBody,
      // One note, shown as a sidenote from 1024px and a footnote below.
      note: articleBody,
    };

export const indexIntros = syntheticContent
  ? syntheticIndexIntros
  : {
      projects:
        "[PLACEHOLDER: One line on what these projects have in common.]",
      writing: "[PLACEHOLDER: One line on what I write about.]",
    };

/** Renamed article slugs that still render their entry (writing-renames.json). */
export const writingAliases = new Map<string, WritingEntry>(
  renames.renamed.map(({ current, article }) => {
    const entry = writing.find(({ slug }) => slug === article);
    if (!entry) throw new Error("Unknown renamed article " + article);
    return [current, entry];
  }),
);
