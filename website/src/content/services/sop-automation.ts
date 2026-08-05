import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "sop-automation",
  name: "SOP Automation",
  navLabel: "SOP Automation",
  cluster: "automate-operations",
  heroH1: "SOP automation: software does steps 1–7",
  heroSub:
    "Your SOPs stop being PDFs nobody reads and become n8n checklists that execute themselves — a human approves the judgment call at step 8. Every run follows the current version, every step is logged, nothing depends on memory.",
  animation: "terminal",
  problem: {
    heading: "Your process lives in one person’s head",
    body: [
      "Your onboarding SOP is a 9-page Google Doc, last accurate 14 months ago. The real process lives in your best operator’s head, and every run happens from memory — which means every run is a little different.",
      "Skipped steps aren’t visible when they happen. They surface 3 weeks later as rework, refunds, and “I thought you sent that.” A 20-step client onboarding done by hand drifts a little every run, and drift compounds quietly until a client feels it.",
      "New hires ramp by shadowing whoever has time — it takes months, and it copies the drift along with the process. When onboarding SOPs run as guided, automated flows instead of tribal knowledge, ramp time roughly halves (typical for this type of automation). And when your best operator quits, the process stays.",
    ],
  },
  build: {
    heading: "What we build from your SOPs",
    items: [
      {
        title: "Executable runbooks",
        body: "Each SOP becomes an n8n flow that runs itself: tasks created, templates sent, records updated, deadlines set. Software does steps 1–7; a human approves step 8.",
        tools: ["n8n", "Slack", "Notion"],
      },
      {
        title: "Onboarding flows — clients and hires",
        body: "From signed contract to first deliverable without a printed checklist: folders created, accounts provisioned, welcome sequences sent, tasks assigned to named owners with real due dates.",
        tools: ["n8n", "Google Workspace", "Asana"],
      },
      {
        title: "Approval gates + audit trail",
        body: "Judgment calls stop the flow and ping the right person; nothing proceeds without sign-off. Every run is logged — who approved which step, when, with what data in front of them.",
        tools: ["n8n", "Slack", "Postgres"],
      },
      {
        title: "Zero-drift process updates",
        body: "The SOP and the automation are the same artifact. Change the process once and every run after follows the new version — documented with a flow diagram and a Loom walkthrough.",
        tools: ["n8n", "Notion", "Loom"],
      },
    ],
  },
  roiMath: {
    line: "3 runs/wk × 75 min saved × 52 wks = 195 hrs/yr ≈ $7,800 recovered per process — typical build $2–6k",
    note: "Typical for this type of automation — in week 1 we time your actual process and redo this math with your numbers.",
  },
  process: [
    {
      step: "Audit — watch a real run",
      deliverable: "Process map with time-per-step and the 2–3 SOPs worth automating first",
      week: "Week 1",
    },
    {
      step: "Blueprint — split human from machine",
      deliverable: "Flow diagram marking every automated step and every human gate, plus a fixed written quote",
      week: "Week 2",
    },
    {
      step: "Build — run it in parallel",
      deliverable: "Live flow running alongside the manual process until outputs match, then cutover",
      week: "Weeks 3–4",
    },
    {
      step: "Evolve — version the process",
      deliverable: "Change log, quarterly process review, and new SOPs added under a care plan from $500/mo",
      week: "Week 5+",
    },
  ],
  faq: [
    {
      q: "What does SOP automation cost?",
      a: "One process — say, client onboarding — is typically a $2–6k fixed build. Automating a family of related SOPs runs $6–20k. You get a fixed written quote after a free audit, and the audit tells you which process pays back fastest.",
    },
    {
      q: "How long until our first SOP runs itself?",
      a: "Live in 30 days. Week 1 we watch and time a real run, week 2 you approve the flow design, weeks 3–4 it runs in parallel with your manual process until the outputs match — then you cut over.",
    },
    {
      q: "Do we have to change our tools?",
      a: "No. The flows run in n8n and drive the tools you already use — Asana, ClickUp, Trello, Notion, Google Workspace, Slack, or Teams. If your team lives in it, we automate through it, not around it.",
    },
    {
      q: "Who can see our process data?",
      a: "Runs execute in your own self-hosted n8n instance and logs live in your database — nothing routes through a third-party automation cloud. We build through scoped, least-privilege accounts you can revoke the day the build ends.",
    },
    {
      q: "What happens when the process changes after launch?",
      a: "You change it once. The SOP and the automation are the same artifact, so an edit to the flow is an edit to the process — every run after follows the new version. The first 30 days of changes are included; after that, a care plan from $500/mo covers updates, or your team edits it with the docs we hand over.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for SOP automation",
    secondary: "See how it works",
  },
  meta: {
    title: "SOP Automation | Checklists That Run Themselves",
    description:
      "Turn written SOPs into executable n8n checklists: software runs steps 1–7, a human approves step 8. Every run logged. Fixed quote, live in 30 days.",
  },
};

export default service;
