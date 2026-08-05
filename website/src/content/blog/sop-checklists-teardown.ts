import type { BlogPost } from "./index";

const post: BlogPost = {
  slug: "sop-checklists-teardown",
  title: "SOPs that execute themselves",
  description:
    "How a 14-page PDF SOP becomes a checklist that executes itself: software runs steps 1–7, a human approves step 8. Worked example: client onboarding.",
  date: "2026-08-06",
  readMinutes: 7,
  tags: ["sop-automation", "operations", "n8n", "teardown"],
  body: [
    {
      type: "p",
      text: "Your onboarding SOP is 14 pages. It's accurate, it's well written, and nobody has opened it since March. New runs happen from memory, which means they happen the way the most recent person remembers them — and the real test of an SOP isn't whether it's written. It's whether run #47 happens exactly like run #1 when the person who wrote it is on vacation.",
    },
    {
      type: "p",
      text: "This article is the method we use to take a process off the page and turn it into something that runs: a checklist wired to your tools, where software does steps 1–7 and a human approves step 8. One worked example — client onboarding — with the before/after table and the cost.",
    },
    { type: "h2", text: "Why documented processes drift" },
    {
      type: "ul",
      items: [
        "PDFs have no state. Nothing in a document knows that step 5 happened, so nothing can notice that step 6 didn't.",
        "PDFs have no telemetry. You can't ask a document how long step 6 usually takes, which step gets skipped, or where runs stall. You find out at the client complaint.",
        "Changes don't propagate. You update the doc; the veterans keep doing it the old way from memory, because memory is what they actually run on.",
        "The tribal-knowledge tax. Half of what makes the process work lives in one operator's head — and teams already spend about 1.8 hours a day hunting for information that exists somewhere. When that operator leaves, the process leaves with them.",
      ],
    },
    { type: "h2", text: "The conversion: document → classified steps → workflow" },
    {
      type: "p",
      text: "The method is mechanical, which is the point. Take the SOP, split it into atomic steps — one actor, one action, one output each — and classify every step into one of three classes:",
    },
    {
      type: "table",
      headers: ["Step class", "Definition", "Who runs it"],
      rows: [
        [
          "Deterministic",
          "Same inputs, same output, every time — create, copy, send, schedule, file",
          "Software, unattended",
        ],
        [
          "Assisted",
          "Software prepares, a human finishes — drafts, prefilled forms, suggested values",
          "Software + human edit",
        ],
        [
          "Judgment",
          "Needs context a machine doesn't have — pricing calls, exceptions, sign-off",
          "A human, with everything prepared for them",
        ],
      ],
    },
    {
      type: "p",
      text: "Decompose almost any back-office SOP this way and the split lands in the same place — typical for this type of process: 70–80% deterministic, 15–20% assisted, and a small number of true judgment calls. The judgment calls are why the process needs a person. The other 80% is why that person is exhausted.",
    },
    { type: "h3", text: "The human-approves-step-8 pattern" },
    {
      type: "p",
      text: "Every executable SOP we build follows one design rule: software does steps 1–7, a human approves step 8. “Step 8” is whichever step is irreversible or client-facing — the send, the charge, the go-live. Everything before it is preparation a machine does perfectly and never forgets; everything after it is bookkeeping a machine does instantly. The human's job compresses to the one decision that actually needed a human — made with the full context laid out in front of them, instead of assembled by hand over three days.",
    },
    {
      type: "quote",
      text: "An SOP is a program you're currently running on people. We port it.",
    },
    { type: "h2", text: "Worked example: client onboarding" },
    {
      type: "p",
      text: "A 12-step onboarding SOP for a professional-services firm — the composite we use because nearly every service business runs some version of it. Before: a 14-page PDF, 4–5 hours of admin per new client spread across a week, and steps skipped often enough that “did anyone invoice the deposit?” is a real Slack message. After: a DocuSign signature starts the machine.",
    },
    {
      type: "table",
      headers: ["#", "Step", "Before", "After"],
      rows: [
        ["1", "Contract countersigned", "Someone eventually notices the DocuSign email", "DocuSign webhook fires the workflow — this is the trigger"],
        ["2", "Client folder", "Created by hand, named inconsistently", "Drive folder tree cloned from template, named by convention"],
        ["3", "Project setup", "Asana project copied, half the fields filled", "Project created from template, fields pulled from the contract"],
        ["4", "Slack channel", "Created when someone remembers", "Created, team invited, kickoff doc pinned"],
        ["5", "Deposit invoice", "“Did anyone invoice them?”", "QuickBooks invoice drafted from the contract value"],
        ["6", "Internal brief", "The salesperson explains it live at kickoff", "Claude drafts a brief from proposal + contract; account lead edits"],
        ["7", "Welcome email", "Written fresh each time; quality varies by workload", "Drafted from template + brief, queued unsent"],
        ["8", "Approval gate", "(no equivalent — things just get sent)", "Account lead reviews brief, invoice, and email — one Slack approval"],
        ["9", "Send + charge", "Whenever step 7 happens to happen", "Email and invoice go out together, on approval"],
        ["10", "Kickoff scheduling", "A 4-email back-and-forth", "Cal.com link with prefilled context"],
        ["11", "CRM update", "Usually", "Stage moved, fields synced — every time"],
        ["12", "Day-30 check-in", "Rarely survives contact with a busy month", "Task auto-created, with a one-page brief of the first month attached"],
      ],
    },
    {
      type: "p",
      text: "Admin time per onboarding: about 4.5 hours before, about 25 minutes after — the approval plus whatever edits the brief needs. Typical for this type of automation. The bigger win is variance: run #40 is identical to run #4, on the client's first week, which is exactly when your firm is being judged hardest.",
    },
    {
      type: "p",
      text: "Under the hood each step is a small declaration — class, tool, inputs, and what gates it. Steps 6 and 8 from the build above:",
    },
    {
      type: "code",
      lang: "yaml",
      code: `- step: 6
  name: internal-brief
  class: assisted
  tool: claude
  inputs: [proposal.pdf, contract.pdf]
  output: brief.md            # account lead edits before the gate

- step: 8
  name: approval-gate
  class: judgment
  waits_for: [5, 6, 7]        # invoice, brief, welcome email all ready
  approver: account-lead
  channel: slack
  timeout: 24h → escalate(owner)`,
    },
    { type: "h2", text: "Zero drift" },
    {
      type: "p",
      text: "When the process changes, you change the workflow once — and every run after that follows the new version. There is no “the veterans do it the old way,” because the old way no longer exists as an option. And since every run is logged, the SOP finally has telemetry: where runs stall, which drafts get heavily edited, how long onboarding actually takes versus how long everyone assumed. n8n workflows export as JSON, so the process lives in version control like the software it now is — you can diff this quarter's onboarding against last quarter's and see exactly what changed, and when.",
    },
    { type: "h2", text: "Ramp time, the quiet payoff" },
    {
      type: "p",
      text: "A new hire on a PDF SOP reads 14 pages, then interrupts a veteran 20 times in week one anyway. A new hire on an executable SOP works the checklist: the system creates the folder, drafts the brief, and presents them the one decision that's theirs. New-hire ramp roughly halves when onboarding SOPs run as guided flows instead of tribal knowledge — typical for this type of deployment, and it compounds with every process you convert.",
    },
    { type: "h2", text: "Which SOP to convert first" },
    {
      type: "p",
      text: "Rank every documented process by two numbers: runs per month, and minutes of admin per run. Multiply. The top of that list is your first build — usually onboarding, invoicing, or scheduling, because they run weekly and touch 4+ tools. Skip anything that runs quarterly; the payback math rarely clears, and quarterly processes are where a written checklist and a calendar reminder honestly do fine.",
    },
    { type: "h2", text: "What it costs" },
    {
      type: "ul",
      items: [
        "One SOP family (like the onboarding above): $2,000–6,000 fixed, from our published workflow band — the spread is how many tools the steps touch. The 12-step example, with 6 integrations, quotes near $4,000, in writing, before we start.",
        "Running cost: the self-hosted n8n VPS at ~$20/mo plus a few dollars of Claude drafting. Every other tool in the table is one you already pay for.",
        "The math, labeled typical: 6 onboardings/mo × 4 hours saved × $45/hr loaded ≈ $1,080/mo — a $4,000 build pays back inside 4 months. The skipped-step incidents that no longer happen are worth more than the hours, and appear on no invoice.",
      ],
    },
    {
      type: "p",
      text: "One honest boundary: not every process should be converted. An SOP that changes shape every month isn't ready — automating it just means re-building it monthly. We mark those human-only in the roadmap and say why.",
    },
    {
      type: "callout",
      title: "If your ops run on PDFs and memory",
      text: "The $950 automation audit takes your 3 most-run SOPs, decomposes them into the step classes above, and prices each as a fixed build — credited in full if we build. Processes that are too fluid to automate get marked human-only, with the reasoning. Either way you keep the roadmap.",
    },
  ],
};

export default post;
