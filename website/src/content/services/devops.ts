import type { ServiceContent } from "./types";

const service: ServiceContent = {
  slug: "devops",
  name: "DevOps & Cloud",
  navLabel: "DevOps",
  cluster: "build-and-run",
  heroH1: "DevOps: ship weekly, recover in 10 minutes",
  heroSub:
    "CI/CD with automated tests and one-command rollback, infrastructure that rebuilds itself from a git repo, and monitoring that pages you before a customer notices. A bad deploy becomes a 10-minute blip, not a weekend fire drill.",
  animation: "devops",
  problem: {
    heading: "Deploys you schedule a week around",
    body: [
      "The release goes out quarterly because releases are scary: 14 manual steps, one engineer who knows the server, and a deploy window everyone quietly dreads. Batching 3 months of changes into one push doesn’t make it safer — it makes every release the riskiest thing you do.",
      "When it breaks, there’s no rollback — there’s SSH archaeology at 11 pm. DORA’s 2025 research puts elite teams at deploy-on-demand with recovery under an hour, while the median team measures recovery in days. The gap isn’t headcount or budget. It’s pipeline, tests, and rollback — process you can install.",
      "Meanwhile the cloud bill only moves in one direction: oversized instances nobody dares resize, a staging box that’s been running since 2023, and no single file that says what exists. If the main server died tonight, how long would a rebuild take — hours, or honestly, weeks?",
    ],
  },
  build: {
    heading: "What we set up",
    items: [
      {
        title: "CI/CD pipelines with guardrails",
        body: "Push to main, tests run, staging updates itself, production ships with one click — and rolls back with one more. Built on GitHub Actions with Docker images, so every deploy is the same deploy.",
        tools: ["GitHub Actions", "Docker"],
      },
      {
        title: "Infrastructure as code",
        body: "Your servers, DNS, and networking defined in a git repo. The whole environment rebuilds itself in minutes on a fresh account — no more “it works on the old server,” no more one engineer who holds it all.",
        tools: ["Terraform", "Docker", "AWS"],
      },
      {
        title: "Monitoring that pages before customers call",
        body: "Grafana dashboards on the metrics that matter, Prometheus alerts routed to Slack, uptime checks from outside your network. You find out about the incident from a page, not a support ticket.",
        tools: ["Grafana", "Prometheus", "Slack"],
      },
      {
        title: "Cloud cost cleanup",
        body: "Right-sized instances, zombie resources removed, and the bill itself on a dashboard next to traffic. You see what every dollar rents — and what stopped earning its keep.",
        tools: ["AWS", "Grafana"],
      },
    ],
  },
  roiMath: {
    line: "6 hrs/wk of manual deploys and firefighting × $60/hr × 52 = $18,720/yr recovered — typical setup $4–12k.",
    note: "Typical for this type of automation — the audit measures your actual deploy tax.",
  },
  process: [
    {
      step: "Audit — count the manual steps",
      deliverable: "Risk map of every manual step and single point of failure, plus a fixed quote",
      week: "Week 1",
    },
    {
      step: "Blueprint — design the pipeline",
      deliverable: "Pipeline architecture: environments, test gates, rollback strategy, alert thresholds",
      week: "Week 2",
    },
    {
      step: "Build — automate the first deploy",
      deliverable: "First fully automated production deploy — with rollback demonstrated live",
      week: "Weeks 3–5",
    },
    {
      step: "Evolve — watch the metrics",
      deliverable: "Monthly ops report: deploy frequency, incident count, cost trend, next fixes",
      week: "Week 6+",
    },
  ],
  faq: [
    {
      q: "What does a DevOps setup cost?",
      a: "Typically $4–12k fixed depending on how many services and environments you run, quoted in writing after the free audit. The tooling itself — GitHub Actions, Terraform, Grafana, Prometheus — is open source or free at SMB scale, so ongoing tool cost is usually $0–100/mo.",
    },
    {
      q: "How long until our first automated deploy?",
      a: "First pipeline live in 2–3 weeks; the full setup — infrastructure as code, monitoring, runbooks — lands in 30 days. We start with the service that hurts most, so the risky Friday deploy is the first thing that disappears.",
    },
    {
      q: "Do we have to change clouds or rewrite anything?",
      a: "No. We build on whatever you run — AWS, GCP, Hetzner, DigitalOcean — and your application code stays as it is. Infrastructure as code makes moving providers later an option, not an emergency.",
    },
    {
      q: "How do you handle access to our production systems?",
      a: "Named accounts with least-privilege access, credentials in your vault — never ours — and every infrastructure change lands as a git pull request you can read before it merges. At handover we rotate every secret and walk you through the audit trail.",
    },
    {
      q: "Do we need you on call forever?",
      a: "No. Everything lives in your repos with runbooks and a recorded walkthrough, so any engineer can take over. If you’d rather not carry the pager, a care plan from $500/mo covers monitoring, patches, and incident response.",
    },
  ],
  cta: {
    primary: "Get a fixed quote for DevOps",
    secondary: "See how it works",
  },
  meta: {
    title: "DevOps & CI/CD Setup — Ship Weekly | ZSTronics",
    description:
      "CI/CD with automated rollback, infrastructure as code, and monitoring that pages first — a bad deploy becomes a 10-minute blip. Fixed quote after a free audit.",
  },
};

export default service;
