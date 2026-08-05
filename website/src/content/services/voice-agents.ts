import type { ServiceContent } from './types';

const service: ServiceContent = {
  slug: 'voice-agents',
  name: 'AI Voice Agents',
  navLabel: 'Voice Agents',
  cluster: 'talk-to-customers',
  heroH1: 'AI voice agents that answer 100% of calls',
  heroSub:
    'Small businesses miss 62% of their calls — and a third of after-hours callers are ready to buy. An AI voice agent answers every one on the first ring, books the appointment, and hands real emergencies to a human, at ~$0.08/min instead of $7.16 a call.',
  animation: 'voice',
  problem: {
    heading: 'The calls you miss are the jobs you never quote',
    body: [
      'Small businesses miss 62% of their calls. 28.5% of calls arrive after hours, and about a third of those callers are ready to buy. Most won’t leave a voicemail — they dial the next name in the results and buy from whoever picks up.',
      'Covering the phone with people is the expensive fix. A human-handled call costs about $7.16; a receptionist covers 40 of the week’s 168 hours; and volume spikes at lunch and 5 pm mean either idle payroll or a hold queue. None of that helps the Saturday caller with a burst pipe or the 9 pm caller comparing three vendors.',
      'So the phone becomes a tax on the whole team: techs interrupted mid-job, the office manager triaging voicemail on Monday morning, no record of what was said. The one channel where buyers still announce themselves — a live call — leaks revenue every day it goes unanswered.',
    ],
  },
  build: {
    heading: 'What we build — phone coverage without headcount',
    items: [
      {
        title: 'An agent that answers on the first ring, 24/7',
        body:
          'A dedicated or ported number, answered around the clock in a natural voice you pick. It handles the routine 80% — hours, pricing, service area, “where’s my order” — from your own scripts and price sheet, and never puts anyone on hold.',
        tools: ['Twilio', 'ElevenLabs', 'Claude'],
      },
      {
        title: 'Booking while the caller is still on the line',
        body:
          'The agent checks real availability, books the slot, and sends an SMS confirmation before the call ends. Adding 15–40 booked appointments a month is typical for this type of automation.',
        tools: ['Cal.com', 'Google Calendar', 'Twilio SMS'],
      },
      {
        title: 'Escalation rules you define, not the bot',
        body:
          'Emergency keywords, VIP numbers, and “I need a person” all trigger a warm transfer to the on-call phone. Everything else gets handled or scheduled — your team stops being interrupted by calls a machine should have taken.',
        tools: ['Twilio', 'n8n', 'Slack'],
      },
      {
        title: 'Every call transcribed, summarized, logged',
        body:
          'Full transcript, a 3-line summary, and the outcome land in your CRM within a minute of hang-up. You read your calls each morning like email instead of reconstructing them from sticky notes.',
        tools: ['Deepgram', 'HubSpot', 'n8n'],
      },
    ],
  },
  roiMath: {
    line: '10 missed calls/wk × 30% ready to buy × $400 avg job = $62,400/yr ringing out — typical build $3–6k + ~$0.08/min usage',
    note: 'Typical for this type of automation — the free audit prices it from your actual call logs.',
  },
  process: [
    {
      step: 'Audit',
      deliverable:
        'Call-flow map from your actual phone records: when calls arrive, what they’re about, and what each missed one costs you',
      week: 'Week 1',
    },
    {
      step: 'Blueprint',
      deliverable:
        'Call scripts, voice selection, booking logic, and escalation rules — you approve every word before the agent speaks it',
      week: 'Week 2',
    },
    {
      step: 'Build',
      deliverable:
        'A live number answering real calls — soft-launched after-hours first, transcripts flowing to your CRM from day one',
      week: 'Weeks 3–4',
    },
    {
      step: 'Evolve',
      deliverable:
        'Monthly call report: transcripts reviewed, scripts tightened, coverage expanded from after-hours to full-time as trust grows',
      week: 'Week 5+',
    },
  ],
  faq: [
    {
      q: 'What does an AI voice agent cost?',
      a: 'Typical builds run $3–6k fixed, quoted in writing after a free audit, plus usage of roughly $0.08/minute. Compare that to $7.16 for a human-handled call: at 200 calls a month, usage runs about $50, not $1,400.',
    },
    {
      q: 'How long until it’s answering calls?',
      a: 'Live in 2–4 weeks. We soft-launch after-hours first — the agent takes the calls you’re missing anyway — then expand to full coverage once you’ve read a week of transcripts and trust it. First workflow live in 30 days or you don’t pay.',
    },
    {
      q: 'What tools does it run on?',
      a: 'Twilio for the number and transfers, ElevenLabs for the voice, Claude for the conversation, Deepgram for transcription, n8n to write everything into your CRM and calendar. Every account is in your name, and the number ports out any time.',
    },
    {
      q: 'What happens to call recordings and customer data?',
      a: 'Transcripts and summaries live in your CRM, under your accounts. Recording can be on, off, or auto-deleted after a set number of days, with two-party-consent notices configured where your state requires them. The agent never takes payment card details.',
    },
    {
      q: 'What happens after launch?',
      a: 'Month 1 we read transcripts with you weekly and tighten the scripts. After that, the care plan (from $500/mo) covers monitoring, script updates, and the monthly call report — or take the runbook and run it yourself. Either way the number is yours.',
    },
  ],
  cta: {
    primary: 'Get a fixed quote for a voice agent',
    secondary: 'See how it works',
  },
  meta: {
    title: 'AI Voice Agents — Answer 100% of Your Calls | ZSTronics',
    description:
      'Miss 62% of your calls? An AI voice agent answers every one 24/7, books appointments, and logs transcripts to your CRM at ~$0.08/min. Live in 2–4 weeks.',
  },
};

export default service;
