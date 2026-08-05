/** Contract consumed by desktop AND mobile service templates + JSON-LD. */

export type AnimationKey =
  | "workflow"
  | "email"
  | "agents"
  | "brain"
  | "devops"
  | "voice"
  | "funnel"
  | "pnl"
  | "chatbot"
  | "terminal"
  | "grafana"
  | "dogfood";

export type ClusterId =
  | "automate-operations"
  | "talk-to-customers"
  | "know-everything"
  | "build-and-run";

export interface ServiceContent {
  slug: string;
  name: string;
  navLabel: string;
  cluster: ClusterId;
  /** keyword H1 with a number where honest; core claim ≤8 words */
  heroH1: string;
  /** mechanism + proof */
  heroSub: string;
  animation: AnimationKey;
  problem: { heading: string; body: string[] };
  build: {
    heading: string;
    items: { title: string; body: string; tools: string[] }[];
  };
  roiMath: { line: string; note: string };
  process: { step: string; deliverable: string; week: string }[];
  faq: { q: string; a: string }[];
  cta: { primary: string; secondary: string };
  meta: { title: string; description: string };
}
