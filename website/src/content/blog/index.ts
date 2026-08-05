/**
 * Blog content registry — the single source for /blog and /blog/[slug].
 *
 * Posts are plain data (discriminated-union blocks), rendered by the blog
 * templates. Keep descriptions ≤160 chars (they become meta descriptions).
 * Copy law: .claude/skills/zst-copy/SKILL.md — banned words are grep-enforced
 * against this directory.
 */

import invoiceIntakeTeardown from "./invoice-intake-teardown";
import emailTriageBuild from "./email-triage-build";
import sopChecklistsTeardown from "./sop-checklists-teardown";
import n8nVsZapierVsMake from "./n8n-vs-zapier-vs-make";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; lang: string; code: string }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface BlogPost {
  slug: string;
  title: string;
  /** ≤160 chars — doubles as the meta description */
  description: string;
  /** ISO date, e.g. "2026-08-06" */
  date: string;
  readMinutes: number;
  tags: string[];
  body: BlogBlock[];
}

/** Display order = registry order. */
export const posts: BlogPost[] = [
  invoiceIntakeTeardown,
  emailTriageBuild,
  sopChecklistsTeardown,
  n8nVsZapierVsMake,
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}
