# ZSTronics — Interactive Features Research: Chatbot, Lead Capture, Widget UX, Booking

Research date: 2026-08-06. Scope: on-site chatbot, contact-form lead pipeline, floating-widget UX, and calendar booking for the ZSTronics AI automation agency site (Next.js 15). Constraint: everything must work from day 1 with **zero paid third-party dependencies**.

---

## 1. On-Site Chatbot Approaches

### 1a. Fully client-side scripted / decision-tree bot

A rule-based bot ships as pure React state — a JSON flow graph rendered as chat bubbles with quick-reply buttons. No API route, no tokens, no latency, no data leaves the browser until the user explicitly submits a lead.

**Pros**
- **$0 forever, zero infra.** No API keys, no rate limiting, no abuse surface. Works on a static export if needed.
- **Instant responses** — no network round trip; feels snappy, which matters more than "intelligence" for a services FAQ.
- **Deterministic and auditable.** Rule-based systems give predictable, on-brand answers at low cost — ideal when the bot's real job is routing (FAQ → pricing → book a call), not open conversation ([Talkative](https://gettalkative.com/info/decision-tree-vs-ai-chatbots), [Conferbot](https://www.conferbot.com/blog/ai-chatbot-vs-rule-based)).
- **Private by default** — a genuine selling point ("your visitors' questions never hit a third-party API").
- Lead qualification via a fixed question sequence is a *strength* here: a decision tree naturally implements the 4–6 qualifying-question intake that converts ([ZoomInfo](https://pipeline.zoominfo.com/marketing/writing-chatbot-scripts), [WotNot](https://wotnot.io/blog/chatbot-scripts)).

**Cons**
- Breaks the moment the user types free text outside the script; needs a graceful "I'll route you to a human" fallback ([Talkative](https://gettalkative.com/info/decision-tree-vs-ai-chatbots)).
- Slightly awkward optics for an *AI agency* to have a non-AI bot — mitigated by branding it as a "concierge / router" and by the hybrid path below.

**Implementation sketch (no library needed)**
- Flow graph: `Record<NodeId, { message: string | ReactNode; options: { label; next; action? }[]; input?: 'text'|'email'|'phone' }>`.
- Free-text handling: lightweight keyword/intent matcher (regex map for "price", "cost", "call", "whatsapp", "n8n", "chatbot", service names) that jumps to the right node; unmatched input goes to a fallback node offering the menu + human handoff.
- Persist transcript + current node in `sessionStorage` so minimize/navigation doesn't lose the conversation.
- The whole bot is ~1 component + 1 flow-definition file; lazy-load it (`next/dynamic`, load on first interaction or idle) so it costs ~0 KB on first paint.

### 1b. LLM-backed via API route (Claude)

Next.js route handler (`app/api/chat/route.ts`) → Anthropic API, streaming responses to a chat UI.

**Key facts**
- **Model/cost:** Claude Haiku 4.5 is the cheapest current-generation model at **$1 input / $5 output per million tokens** ([CloudZero](https://www.cloudzero.com/blog/claude-api-pricing/), [BenchLM](https://benchlm.ai/anthropic/api-pricing)). A typical widget exchange (~1.5K in / 300 out tokens) costs ~$0.003; 1,000 conversations of 6 turns ≈ **$15–25/mo**. Prompt caching cuts input cost up to 90% (the system prompt + services knowledge base is identical every call) ([Finout](https://www.finout.io/blog/anthropic-api-pricing)). Cheap — but **not zero**, which violates the day-1 constraint.
- **System prompt must live server-side only** — never sent from the client, or users can rewrite the bot's persona ([DEV guide](https://dev.to/karendijital/how-to-build-an-ai-chatbot-for-your-website-with-nextjs-openai-2026-guide-i1n)).
- **Rate limiting is mandatory, not optional.** Without it a single abusive user can drain the API budget overnight. Standard stack: Upstash Redis `@upstash/ratelimit` sliding window at the edge (e.g. 10 req/min per IP + a daily token budget), with user-facing "slow down" errors ([DEV: rate limit AI routes](https://dev.to/whoffagents/how-to-rate-limit-your-ai-api-routes-in-nextjs-2d3), [Upstash blog](https://upstash.com/blog/nextjs-ratelimiting)). Upstash free tier = 10,000 commands/day — plenty, since a rate-limit check is ~1 command per request ([StackNotice](https://stacknotice.com/blog/upstash-redis-nextjs-complete-guide-2026)). Also cap `max_tokens` (~400) and message history length server-side.
- Guardrails needed: topic fencing in the system prompt, prompt-injection awareness, and a hard rule that the bot never invents prices — it links to the pricing section instead.

**Cons for launch:** ongoing cost + API key management + abuse surface + latency + hallucination risk on pricing/scope answers. Compliance-style predictability is harder than with a transparent tree ([Lime](https://connect.lime-technologies.com/en/blog/rule-based-chatbots/)).

### 1c. Hybrid: scripted flows with LLM fallback

The industry-consensus pattern: **a decision tree handles the structured ~80% (intents you can name in advance), an LLM fallback handles the messy ~20%** ([Noform](https://noform.ai/blog/types-of-chatbots/), [Resumly](https://www.resumly.ai/blog/difference-between-rulebased-chatbots-and-llm-chatbots-explained)). Buttons and quick replies drive service-explainer / pricing / booking flows; only unmatched free text hits `/api/chat`, with the reply constrained to answer briefly and steer back into a scripted node (book-a-call, lead form). This caps LLM spend at a fraction of a pure-LLM bot because most sessions never leave the tree.

### Recommendation for launch

**Ship 1a (scripted) on day 1; architect it so 1c is a config flip.**

Rationale:
1. Meets the hard constraint: zero paid dependencies, works from day 1, no keys to provision.
2. The bot's actual jobs — explain services, answer pricing shape, capture leads, hand off to WhatsApp/booking — are enumerable intents, which is exactly where rule-based wins ([Noform](https://noform.ai/blog/types-of-chatbots/)).
3. Structure the free-text handler behind an interface (`resolveIntent(text) → NodeId | 'llm-fallback'`). At launch, `llm-fallback` renders "Great question — want to ask us directly?" with WhatsApp + book-a-call buttons. Phase 2 swaps that branch for the Claude Haiku API route with Upstash rate limiting. **The upgrade itself becomes marketing content** ("how we added an LLM fallback to our bot for $15/mo").
4. Brand it honestly: "ZS Assistant — instant answers, no AI hallucinations about your invoice." An AI agency showing *judgment* about when not to use an LLM is a credibility signal, not a weakness.

### Conversation flows the bot needs

Design principles from B2B chatbot script research: open with page-appropriate context, ask 4–6 qualifying questions max, progressive profiling (easy → specific), never dump questions, capture contact info the moment intent is shown, and route qualified visitors straight to the calendar ([ZoomInfo](https://pipeline.zoominfo.com/marketing/writing-chatbot-scripts), [Spur](https://www.spurnow.com/en/blogs/how-do-chatbots-qualify-leads), [WotNot](https://wotnot.io/blog/chatbot-scripts)).

**Flow map (nodes)**

1. **`welcome`** — context-aware greeting (generic on home; "Looking into AI chatbots?" on the chatbot service page). Quick replies: `Our services` / `Pricing` / `Book a free call` / `Chat on WhatsApp` / `Something else`.
2. **`services` (service explainer)** — one button per service line (e.g. AI chatbots, n8n/workflow automation, AI content systems, custom integrations). Each leads to a 2–3 bubble explainer: what it is → typical outcome/example → CTA row (`Get a quote` → lead capture, `Book a call`, `Back`).
3. **`pricing`** — never a bare number. Pattern: "Projects typically start from $X; the real driver is scope." → one qualifying question ("What are you looking to automate?") → then `Get a tailored estimate` (lead capture with budget-range quick replies: `<$1k / $1–5k / $5k+ / not sure`) or `Book a call`. Budget quick-replies implement lightweight BANT scoring without feeling like a form ([Noform](https://noform.ai/blog/how-do-chatbots-qualify-leads/)).
4. **`book-call`** — opens the Cal.com modal directly from the chat (element-click embed, §4). Bots that route qualified visitors straight to a calendar convert best ([Spur](https://www.spurnow.com/en/blogs/how-do-chatbots-qualify-leads)). Follow up in-chat: "Booked? You'll get a confirmation email."
5. **`whatsapp-handoff`** — button linking to `https://wa.me/<E.164 number>?text=<URL-encoded prefill>` with context baked in, e.g. `Hi ZSTronics — I was reading about {service} and have a question.` Prefilled context means the team instantly knows why the person is writing ([wa.me guide](https://u2l.ai/blog/whatsapp-click-to-chat-link), [BusinessChat](https://help.businesschat.io/en/articles/6517838-how-to-build-a-whatsapp-click-to-chat-url-wa-me)). Open in new tab; works with WhatsApp Business at $0.
6. **`lead-capture`** — inline in the chat (not a redirect): name → email (validated) → optional company/phone → "what do you need?" (free text or the service already chosen) → consent line → submit to the same n8n webhook as the contact form (§2), tagged `source: chatbot`, with the qualifying answers (service, budget, timeline) attached. Confirm: "Got it — we reply within one business day. Want to grab a call slot now instead?" (second-chance booking CTA).
7. **`fallback`** — unmatched free text: "I'm a scripted helper (the fancy AI is what we build for clients). Here's what I can do…" + menu + WhatsApp/book-call escape hatches. This node is the future LLM mount point.
8. **`faq` micro-nodes** — timeline ("most builds ship in 2–6 weeks"), process (discovery → build → handover), tech stack, "do you work with X industry", support/maintenance. Each ends in a CTA row.

Every terminal node must land on one of three exits: **lead captured, call booked, or WhatsApp opened.** No dead ends.

---

## 2. Contact Form → Where the Lead Goes (zero paid services)

### Options evaluated

| Option | Cost | Limits / notes |
|---|---|---|
| **Resend (email API)** | Free tier | **3,000 emails/mo, hard cap 100/day, 1 verified domain**, 30-day retention ([Automation Atlas](https://automationatlas.io/answers/resend-free-tier-explained-2026/), [Nuntly](https://nuntly.com/resend-pricing)). Far more than a contact form needs. Clean SDK, React Email templates, good deliverability once SPF/DKIM set. |
| **Plain SMTP (nodemailer + Gmail/Workspace or mailbox SMTP)** | Free | No new vendor, but personal-Gmail app passwords are brittle, deliverability is worse, and secrets live in the app. Fine as a last-ditch fallback only. |
| **n8n webhook (self-hosted)** | Free software (server cost only) | Community Edition is free under the Sustainable Use License: unlimited workflows/executions/users ([Goodspeed](https://goodspeed.studio/blog/is-n8n-free), [Northflank](https://northflank.com/blog/how-to-self-host-n8n-setup-architecture-and-pricing-guide)). License allows **internal business automation** — using n8n for the agency's *own* lead pipeline is squarely permitted; only reselling n8n itself as a hosted platform to third parties requires an agreement ([DigitalCube](https://digitalcube.ai/en/blog/n8n-licencias-fair-code-community-enterprise)). Runs on a ~$5 VPS or alongside existing infra via Docker. |
| **Google Sheets** | Free | As a *destination* (CRM-lite log) it's great. As the *direct form backend*, Apps Script web-app endpoints hit quotas and can silently drop submissions during spikes, and rate limiting is DIY ([Sheet Monkey](https://sheetmonkey.io/blog/google-sheets-form-backend)). Better written to from n8n's Google Sheets node than hit directly from the site. |

### Recommended architecture: the n8n dogfooding pipeline

**The agency's own contact pipeline IS an n8n workflow — and the site says so.** An automation agency whose lead handling is a workflow it built is the cheapest credible proof-of-work available, and it's a documented pattern (form → webhook → WhatsApp notify + Sheets log) in n8n's own template gallery ([n8n template 7424](https://n8n.io/workflows/7424-website-lead-management-send-contact-form-submissions-to-whatsapp-and-google-sheets/), [template 4337](https://n8n.io/workflows/4337-n8n-contact-form-workflow/)).

```
Browser (contact form / chatbot lead node)
   │  POST (server action or /api/lead route)
   ▼
Next.js server: validate (zod) → honeypot check → Turnstile verify → rate limit
   │  fetch() with shared-secret header, 2s timeout
   ▼
n8n Webhook node (self-hosted, Respond: Immediately → 200 OK in ms)
   ├─ Google Sheets node ....... append row = free CRM log (timestamp, source, service, budget)
   ├─ Email node (Resend SMTP or Gmail) ... instant "new lead" notify to team + auto-ack to the lead
   ├─ WhatsApp notification .... formatted lead summary to the team's phone
   └─ (later) scoring / Slack / CRM — extend without touching site code
   
Fallback: if the n8n fetch fails/times out, the Next.js handler sends the lead
directly via Resend (100/day free) and logs it — a lead is NEVER lost.
```

Key implementation details:
- **Respond: Immediately** on the Webhook node so the form gets its 200 in milliseconds while enrichment runs async ([Flexxable](https://flexxable.com/how-to-create-a-webhook-catch-hook-with-n8n/)).
- Authenticate the webhook (header token) and keep the n8n URL server-side only — the browser never posts to n8n directly.
- One webhook, many sources: contact form, chatbot lead-capture, newsletter, and Cal.com booking webhooks (§4) all feed the same workflow with a `source` field.
- **Spam stack (all free):** hidden honeypot field checked server-side (blocks ~70–80% of bots at zero cost) + **Cloudflare Turnstile** (free, invisible, ~99% effective; token verified server-side via siteverify — client-side alone protects nothing) + per-IP rate limit ([Aidxn](https://aidxn.com/blog/contact-form-spam-prevention-hcaptcha-turnstile-2026/), [Cloudflare docs](https://developers.cloudflare.com/use-cases/solutions/protect-sensitive-forms-fraud-abuse/), [Zenn patterns](https://zenn.dev/lova_man/articles/af8c57f49091f8?locale=en)). If avoiding even a free third-party script at launch, ship honeypot + rate limit day 1 and add Turnstile when spam appears.
- **The dogfooding story on the site:** a small diagram on the contact page — "This form runs on the same n8n automation we build for clients: instant WhatsApp alert, logged to our CRM, auto-acknowledged — zero SaaS fees." Optionally a case-study page with the actual workflow screenshot.

---

## 3. Floating-Widget UX Patterns

**Launcher button**
- Bottom-right corner — the position ~89% of chat widgets use; users look there ([Eyaana](https://eyaana.com/blogs/uiux-design-optimizations-make-the-chatbot-noticeable-and-inviting/)).
- **56–64px diameter desktop, 48–56px mobile**; below 44px tap targets cause ~25% miss rates ([Messenger Bot](https://messengerbot.app/chatbot-ui-design-in-2026-best-practices-for-chat-widgets-conversation/)).
- Treat it as a CTA: chat icon plus a short label on desktop ("Questions?"), icon-only on mobile. `aria-label="Open chat assistant"`, `aria-expanded` reflecting state.
- Don't overlap other CTAs: on pages with a sticky WhatsApp button, merge them — the widget's menu offers WhatsApp rather than stacking two floating buttons.

**Proactive nudge / unread badge**
- Delay the proactive teaser **5–10 s after load, once per session** (sessionStorage flag), dismissible, small bubble next to the launcher — not an auto-opened window ([Messenger Bot](https://messengerbot.app/chatbot-ui-design-in-2026-best-practices-for-chat-widgets-conversation/)). Page-aware copy ("Wondering what an AI chatbot costs?" on the pricing page).
- **Never fake unread counts.** Badges only for real unanswered assistant messages while minimized ([Messenger Bot](https://messengerbot.app/chatbot-ui-design-in-2026-best-practices-for-chat-widgets-conversation/)); minimizing preserves the transcript and shows a real unread dot.
- Respect `prefers-reduced-motion` — no bouncing launcher.

**Mobile behavior**
- **Full-screen takeover when open** — a floating mini-window on a phone is unusable past one exchange ([Messenger Bot](https://messengerbot.app/chatbot-ui-design-in-2026-best-practices-for-chat-widgets-conversation/)). Use `100dvh`, respect safe-area insets, keep the input above the keyboard (`visualViewport`), obvious close button.
- Prevent background scroll while open; keep bundle lazy-loaded so the launcher itself is a few KB.

**Accessibility (WCAG 2.2 relevant items)** — from [Threada checklist](https://threada.ai/blog/wcag-22-chat-widget-accessibility-checklist/), [TestDevLab](https://www.testdevlab.com/blog/accessible-live-chats-tips-for-designing-creating-and-testing), [Cognigy](https://www.cognigy.com/product-updates/webchat-accessibility-wcag-best-practices):
- Open → focus moves to the message input; close → focus returns to the launcher. Trap focus **only while open** (dialog pattern, `aria-modal` on mobile full-screen).
- Transcript container: `role="log"` with `aria-live="polite"` so new bot messages announce without stealing focus; tune `aria-atomic`/`aria-relevant` so the reader isn't spammed per-token.
- Everything keyboard-operable (2.1.1): quick-reply buttons are real `<button>`s, Esc closes, visible `:focus-visible` ring ≥ 3:1 contrast.
- Text ≥ 4.5:1 contrast in both bubbles; relative units so user font-size prefs are respected; don't convey state by color alone.
- Quick-reply buttons are inherently more accessible than free-text-only bots — another point for the scripted approach.

---

## 4. Calendar Booking: Cal.com vs Calendly

| | **Cal.com** | **Calendly** |
|---|---|---|
| Free tier | **Unlimited event types**, workflows, routing forms, webhooks, multiple calendars ([Koalendar](https://koalendar.com/blog/calcom-vs-calendly)) | **1 active event type** — an agency needs ≥3 (discovery, follow-up, kickoff), forcing paid quickly ([TaskROI](https://taskroi.com/blog/calcom-vs-calendly/)) |
| Paid | Teams from ~$15/user; **self-hosted = free** (server cost only) | $12+/seat/mo; **no self-hosting** |
| Open source | Yes (AGPL core) — data ownership, full styling control | No |
| Webhooks on free | Yes → feeds the n8n pipeline | Limited on free |
| Embed | Inline, floating button, **element-click popup**, `@calcom/embed-react` | Inline/popup, less style control |
| Brand fit | Open-source + self-hostable = on-message for ZSTronics | Managed SaaS convenience only |

**Recommendation: Cal.com**, starting on the **free hosted plan** (zero maintenance, $0), with self-hosting as an optional later flex. The free-tier gap alone decides it (unlimited event types + webhooks vs one event type), and Cal.com webhooks let bookings flow into the same n8n workflow — booking notifications, Sheets logging, WhatsApp pings — extending the dogfooding story ([Contabo comparison](https://contabo.com/blog/calcom-vs-calendly/), [OSAL Finder](https://osalfinder.com/calendly-vs-cal-com/)).

**Embed implementation ([Cal.com embed docs](https://cal.com/help/embedding/adding-embed))**
- `npm i @calcom/embed-react`; use **element-click popup** for every "Book a call" CTA (navbar, hero, chatbot node, pricing) — modal opens over the page, no context loss; plus one **inline embed** on `/book` as a canonical fallback page.
- Preload via `getCalApi()` in a client component on mount; configure `theme`/brand color to match the site.
- Known friction: element-click popup + Next.js 15/React has open issues (config origin, white-flash background — [#12073](https://github.com/calcom/cal.com/issues/12073), [#16479](https://github.com/calcom/cal.com/issues/16479)); mitigate by pinning the embed package version, setting the popup theme explicitly, and keeping the `/book` inline page as the always-works path (also the `target="_blank"` fallback for the chatbot).
- Prefill: pass name/email into the embed config when the chatbot already captured them — one less form for the lead.

---

## 5. Launch checklist (all $0)

1. Scripted chat widget (flow graph in §1, lazy-loaded, sessionStorage persistence, a11y per §3).
2. n8n self-hosted (Docker) with one lead workflow: Webhook → Sheets + Resend email + WhatsApp notify; shared-secret auth; Respond Immediately.
3. Contact form + chatbot lead node → Next.js handler (zod + honeypot + rate limit) → n8n; Resend direct-send fallback.
4. Cal.com free account, 2–3 event types, element-click embeds + `/book` inline page; Cal.com webhook → n8n.
5. WhatsApp `wa.me` deep links with URL-encoded, page-aware prefill.
6. Dogfooding blurb + workflow diagram on the contact page.
7. Phase 2 (post-launch): Turnstile if spam appears; Claude Haiku 4.5 LLM fallback behind the `fallback` node with Upstash rate limiting (~$15–25/mo at meaningful traffic, prompt-cached).

## Sources

- [Talkative — Decision Tree vs AI Chatbots](https://gettalkative.com/info/decision-tree-vs-ai-chatbots) · [Noform — Types of Chatbots](https://noform.ai/blog/types-of-chatbots/) · [Conferbot — AI vs Rule-Based](https://www.conferbot.com/blog/ai-chatbot-vs-rule-based) · [Resumly — Rule-based vs LLM](https://www.resumly.ai/blog/difference-between-rulebased-chatbots-and-llm-chatbots-explained) · [Lime — Rule-based chatbots](https://connect.lime-technologies.com/en/blog/rule-based-chatbots/)
- [DEV — Next.js AI chatbot guide](https://dev.to/karendijital/how-to-build-an-ai-chatbot-for-your-website-with-nextjs-openai-2026-guide-i1n) · [DEV — Rate limit AI routes](https://dev.to/whoffagents/how-to-rate-limit-your-ai-api-routes-in-nextjs-2d3) · [Upstash — Rate limiting Next.js](https://upstash.com/blog/nextjs-ratelimiting) · [StackNotice — Upstash guide](https://stacknotice.com/blog/upstash-redis-nextjs-complete-guide-2026)
- [CloudZero — Claude API pricing](https://www.cloudzero.com/blog/claude-api-pricing/) · [Finout — Anthropic pricing](https://www.finout.io/blog/anthropic-api-pricing) · [BenchLM — Claude API pricing](https://benchlm.ai/anthropic/api-pricing)
- [ZoomInfo — Chatbot scripts that convert](https://pipeline.zoominfo.com/marketing/writing-chatbot-scripts) · [WotNot — Chatbot scripts](https://wotnot.io/blog/chatbot-scripts) · [Noform — How chatbots qualify leads](https://noform.ai/blog/how-do-chatbots-qualify-leads/) · [Spur — Lead qualification](https://www.spurnow.com/en/blogs/how-do-chatbots-qualify-leads)
- [Automation Atlas — Resend free tier](https://automationatlas.io/answers/resend-free-tier-explained-2026/) · [Nuntly — Resend pricing](https://nuntly.com/resend-pricing)
- [n8n template — form → WhatsApp + Sheets](https://n8n.io/workflows/7424-website-lead-management-send-contact-form-submissions-to-whatsapp-and-google-sheets/) · [n8n contact-form template](https://n8n.io/workflows/4337-n8n-contact-form-workflow/) · [Flexxable — n8n webhooks](https://flexxable.com/how-to-create-a-webhook-catch-hook-with-n8n/) · [Goodspeed — Is n8n free](https://goodspeed.studio/blog/is-n8n-free) · [Northflank — Self-host n8n](https://northflank.com/blog/how-to-self-host-n8n-setup-architecture-and-pricing-guide) · [DigitalCube — n8n licenses](https://digitalcube.ai/en/blog/n8n-licencias-fair-code-community-enterprise)
- [Sheet Monkey — Sheets as form backend](https://sheetmonkey.io/blog/google-sheets-form-backend) · [Formester — HTML form to Sheets](https://formester.com/blog/how-to-send-contact-form-data-to-google-sheets-free/)
- [Aidxn — Turnstile vs hCaptcha vs honeypot](https://aidxn.com/blog/contact-form-spam-prevention-hcaptcha-turnstile-2026/) · [Cloudflare — Protect forms](https://developers.cloudflare.com/use-cases/solutions/protect-sensitive-forms-fraud-abuse/) · [Zenn — Form spam patterns](https://zenn.dev/lova_man/articles/af8c57f49091f8?locale=en)
- [Messenger Bot — Chatbot UI 2026](https://messengerbot.app/chatbot-ui-design-in-2026-best-practices-for-chat-widgets-conversation/) · [Eyaana — Noticeable chatbot design](https://eyaana.com/blogs/uiux-design-optimizations-make-the-chatbot-noticeable-and-inviting/) · [Threada — WCAG 2.2 chat checklist](https://threada.ai/blog/wcag-22-chat-widget-accessibility-checklist/) · [TestDevLab — Accessible live chat](https://www.testdevlab.com/blog/accessible-live-chats-tips-for-designing-creating-and-testing) · [Cognigy — Webchat accessibility](https://www.cognigy.com/product-updates/webchat-accessibility-wcag-best-practices)
- [Koalendar — Cal.com vs Calendly](https://koalendar.com/blog/calcom-vs-calendly) · [TaskROI — Cal.com vs Calendly](https://taskroi.com/blog/calcom-vs-calendly/) · [Contabo — Cal.com vs Calendly](https://contabo.com/blog/calcom-vs-calendly/) · [OSAL Finder — Calendly vs Cal.com](https://osalfinder.com/calendly-vs-cal-com/) · [Cal.com embed docs](https://cal.com/help/embedding/adding-embed) · [cal.com #12073](https://github.com/calcom/cal.com/issues/12073) · [cal.com #16479](https://github.com/calcom/cal.com/issues/16479)
- [U2L — wa.me guide](https://u2l.ai/blog/whatsapp-click-to-chat-link) · [BusinessChat — wa.me URL format](https://help.businesschat.io/en/articles/6517838-how-to-build-a-whatsapp-click-to-chat-url-wa-me)
