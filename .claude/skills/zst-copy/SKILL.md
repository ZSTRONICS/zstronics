---
name: zst-copy
description: ZSTronics copywriting law. MANDATORY before writing any user-facing text — headlines, body, CTAs, FAQ, blog, chatbot lines, form labels, error messages. Contains tone rules, the banned-word blacklist with replacements, metric families, and per-service lead value props.
---

# ZSTronics Copy Law

Full copy banks: `research/conversion-copy.md`. Strategy: `research/SYNTHESIS.md` §5.

## Tone rules

1. **Radical specificity** — every headline names a job, a tool, or a number. Test: if a competitor could paste it on their site unchanged, rewrite it.
2. Hero headlines ≤8 words; mechanism + proof live in the subhead.
3. Short sentences. Second person. Present tense. Numbers over adjectives. Active voice.
4. **Name tools**: n8n, Make, Zapier, Claude, HubSpot, QuickBooks, Xero, Slack, Twilio, Postgres. Tool names are trust signals.
5. Every claim anchors in one of three metric families: **hours saved** (6.1–7.2 hrs/worker/week medians) · **cost reduced** ($0.08/min AI voice vs $7.16/human call) · **response speed** (5-min response = 21× qualification; 78% pick the first responder).
6. Unowned metrics get the label **"typical for this type of automation"** — never implied client results. NEVER fabricate logos, testimonials, or numbers.
7. ROI mini-math on service pages: "10 hrs/wk × $40/hr × 52 = $20,800/yr recovered — typical build $3–6k."
8. Honesty is strategy: keep "what automation cannot fix", capacity constraints ("we take on 3 builds a month"), the walk-away clause.
9. Typography of copy: curly quotes " " · `…` not `...` · `&nbsp;` in "10 MB"-style pairs · numerals for counts ("8 integrations") · buttons are verbs naming the deliverable ("Get my automation plan", never "Submit").

## Banned words (grep-enforced: build fails if these appear in src/content)

Unlock · Unleash · Harness · Empower · Elevate · Transform · Revolutionary · Cutting-edge · State-of-the-art · Game-changer · Leverage · Utilize · Seamless · Streamline · Supercharge · Revolutionize · "Solutions" as a noun for services · "In today's fast-paced world" · "Unlock the power of AI" · ✨ anything · "AI-Powered" as a badge.

**Replacements:** name the result ("cut close time from 5 days to 2") · the mechanism ("one webhook, no copy-paste") · the deliverable ("email triage automation") · the stack ("built on n8n + Claude + your CRM") · "use" not leverage · "runs itself / off your plate / gets done without you" not transform-family verbs.

## Per-service lead value props (use as hero anchors — full table in SYNTHESIS §5.3)

n8n: "Self-hosted n8n means no per-task fees: 100,000 executions a month for the price of a VPS." · Agents: "Agents that don't just answer — they do: update the CRM, issue the refund, chase the invoice." · Chatbots: "Answer every visitor in under a second, at 3 am, in any language." · RAG: "Answers from your documents — with citations — instead of guessing." · Company Brain: "Your team spends 1.8 hours a day hunting for information. A Company Brain answers in seconds, source cited." · Voice: "Small businesses miss 62% of their calls. An AI voice agent answers 100% of them." · Lead-gen: "Leads contacted within 5 minutes are 21× more likely to qualify." · Email: "First response in 30 seconds, not 6 hours." · Finance: "Close the books in 2 days, not 5+." · SOP: "SOPs stop being PDFs nobody reads and become checklists that execute themselves." · DevOps: "A bad deploy is a 10-minute blip, not a weekend fire drill." · ERP: "One system of record instead of six spreadsheets — weeks, not an 18-month rollout." · Custom software: "Replace $2–5k/month of per-seat subscriptions with software you own." · Websites: "The site is the first automation we build for you."

## CTA map

One primary + one secondary per page. Site-wide sticky: "Free automation audit" → `/audit`. Service pages: "Get a fixed quote for [service]". Process: "Start with the paid audit — $950, credited to your build". Pricing: "Book a scoping call". About: "Talk to the founder". Chatbot exits: lead captured / call booked / WhatsApp opened — no dead ends.

## Reject-if checklist

- [ ] Banned word present → reject
- [ ] Headline a competitor could reuse verbatim → rewrite
- [ ] Metric without ownership label where unowned → add "typical for…"
- [ ] CTA that doesn't name a deliverable → rewrite
- [ ] Any invented client, logo, or result → reject hard
