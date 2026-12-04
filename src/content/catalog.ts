export type Entry = {
  slug: string;
  title: string;
  summary: string;
  placeholder: boolean;
};

export type WrittenEntry = Entry & {
  body: readonly string[];
};

export const experience = [
  {
    slug: "experience-entry-one",
    title: "[PLACEHOLDER: experience entry one]",
    summary: "[PLACEHOLDER: approved role and organisation]",
    placeholder: true,
  },
  {
    slug: "experience-entry-two",
    title: "[PLACEHOLDER: experience entry two]",
    summary: "[PLACEHOLDER: approved scope and dates]",
    placeholder: true,
  },
] satisfies readonly Entry[];

export const projects = [
  {
    slug: "project-entry-one",
    title: "[PLACEHOLDER: project entry one]",
    summary: "[PLACEHOLDER: approved project overview]",
    body: ["[PLACEHOLDER: approved project context and contribution]"],
    placeholder: true,
  },
  {
    slug: "project-entry-two",
    title: "[PLACEHOLDER: project entry two]",
    summary: "[PLACEHOLDER: approved project overview]",
    body: ["[PLACEHOLDER: approved project approach and outcomes]"],
    placeholder: true,
  },
] satisfies readonly WrittenEntry[];

export const insights = [
  {
    slug: "insight-entry-one",
    title: "[PLACEHOLDER: insight entry one]",
    summary: "[PLACEHOLDER: approved article summary]",
    body: ["[PLACEHOLDER: approved article text]"],
    placeholder: true,
  },
  {
    slug: "insight-entry-two",
    title: "[PLACEHOLDER: insight entry two]",
    summary: "[PLACEHOLDER: approved article summary]",
    body: ["[PLACEHOLDER: approved article text]"],
    placeholder: true,
  },
] satisfies readonly WrittenEntry[];
