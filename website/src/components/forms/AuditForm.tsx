"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { m, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { ChipGroup, SelectField, TextField } from "./fields";
import { submitLead } from "@/lib/leads/action";
import { SERVICE_SLUGS, BUDGET_BANDS } from "@/lib/leads/schema";
import { DUR, EASE } from "@/components/motion/tokens";

const PAINS = [
  "Manual data entry between tools",
  "Slow lead follow-up",
  "Email overload",
  "Reporting & bookkeeping",
  "Customer support volume",
  "Missed calls",
  "SOPs nobody follows",
  "Something else",
];

const STACK = [
  "Google Workspace",
  "Microsoft 365",
  "HubSpot",
  "Salesforce",
  "QuickBooks / Xero",
  "Shopify",
  "Slack",
  "Notion",
  "WhatsApp Business",
  "Custom / other",
];

const BUDGET_LABELS: Record<(typeof BUDGET_BANDS)[number], string> = {
  "<1k": "Under $1k",
  "1-3k": "$1k – $3k",
  "3-10k": "$3k – $10k",
  "10k+": "$10k+",
  unsure: "Not sure yet",
};

interface AuditFormProps {
  /** pre-select a service (service pages pass their slug) */
  service?: (typeof SERVICE_SLUGS)[number];
  source?: "audit" | "contact" | "lp";
  className?: string;
}

/**
 * The 3-step qualifying form (multi-step converts 20–30% better; contact
 * fields LAST). Step 1: the project (no typing). Step 2: the fit.
 * Step 3: contact. Honeypot + time-trap fields included invisibly.
 */
export function AuditForm({ service, source = "audit", className = "" }: AuditFormProps) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [pains, setPains] = useState<string[]>([]);
  const [stack, setStack] = useState<string[]>([]);
  const [teamSize, setTeamSize] = useState("");
  const [budget, setBudget] = useState<string>("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const startedAt = useRef<number | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const stepTopRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  /**
   * Failed validation used to leave focus on the submit button, so a keyboard
   * or screen-reader user was told "there are errors" and then had to hunt
   * for them. Move focus to the first control the DOM marks invalid — that
   * covers both the client checks and the field errors the server returns.
   */
  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (v: string) =>
    setter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));

  const goto = (next: number) => {
    setStep(next);
    stepTopRef.current?.focus();
  };

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Add your name so we know who to reply to.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
      errs.email = "Enter a work email — the plan lands in this inbox.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;
    setSubmitting(true);
    setFormError(null);
    const result = await submitLead({
      name,
      email,
      company,
      phone,
      service,
      pain: pains.join("; "),
      stack,
      teamSize,
      budget: (budget || undefined) as never,
      timeline,
      source,
      website: honeypotRef.current?.value ?? "",
      startedAt: startedAt.current ?? Date.now(),
    });
    setSubmitting(false);
    if (result.ok) {
      router.push(result.nurture ? "/thank-you?track=nurture" : "/thank-you");
    } else {
      setFormError(
        result.errors?._form?.[0] ??
          "Something went sideways — email us instead and we'll reply fast.",
      );
      const fieldErrs: Record<string, string> = {};
      for (const [k, v] of Object.entries(result.errors ?? {})) {
        if (k !== "_form" && v[0]) fieldErrs[k] = v[0];
      }
      setErrors(fieldErrs);
    }
  };

  const steps = ["The project", "The fit", "Where to send the plan"];

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={className}>
      {/* progress — step indicator with back navigation */}
      <div className="mb-8 flex items-center gap-3" aria-label={`Step ${step + 1} of 3`}>
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-3">
            <span
              className={`label ${
                i === step ? "text-brand" : i < step ? "text-brand" : "text-muted"
              }`}
            >
              {i < step ? "✓" : `0${i + 1}`} {label}
            </span>
            {i < 2 && <span aria-hidden className="h-px w-6 bg-line" />}
          </div>
        ))}
      </div>

      <div ref={stepTopRef} tabIndex={-1} className="outline-none" />

      {/* honeypot — bots fill it, humans never see it */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`hp-${source}`}>Website</label>
        <input
          ref={honeypotRef}
          id={`hp-${source}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {step === 0 && (
          <m.div
            key="s0"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: DUR.base, ease: EASE.out }}
            className="space-y-8"
          >
            <ChipGroup
              legend="What’s eating the most time right now?"
              options={PAINS}
              selected={pains}
              onToggle={toggle(setPains)}
            />
            <ChipGroup
              legend="What’s already in your stack?"
              options={STACK}
              selected={stack}
              onToggle={toggle(setStack)}
            />
            <Button type="button" onClick={() => goto(1)} disabled={pains.length === 0}>
              Next: the fit →
            </Button>
          </m.div>
        )}

        {step === 1 && (
          <m.div
            key="s1"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: DUR.base, ease: EASE.out }}
            className="space-y-6"
          >
            <SelectField
              label="Team size"
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              options={[
                { value: "", label: "Select…" },
                { value: "1-5", label: "1–5 people" },
                { value: "6-20", label: "6–20 people" },
                { value: "21-50", label: "21–50 people" },
                { value: "51+", label: "51+ people" },
              ]}
            />
            <SelectField
              label="Budget band"
              hint="Bands only — you get a fixed written quote before anything starts."
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              options={[
                { value: "", label: "Select…" },
                ...BUDGET_BANDS.map((b) => ({ value: b, label: BUDGET_LABELS[b] })),
              ]}
            />
            <SelectField
              label="Timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              options={[
                { value: "", label: "Select…" },
                { value: "asap", label: "As soon as possible" },
                { value: "this-quarter", label: "This quarter" },
                { value: "exploring", label: "Just exploring" },
              ]}
            />
            <div className="flex gap-3">
              <Button type="button" variant="ghost" onClick={() => goto(0)}>
                ← Back
              </Button>
              <Button type="button" onClick={() => goto(2)}>
                Next: send the plan →
              </Button>
            </div>
          </m.div>
        )}

        {step === 2 && (
          <m.div
            key="s2"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: DUR.base, ease: EASE.out }}
            className="space-y-6"
          >
            <TextField
              label="Name"
              required
              name="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
            />
            <TextField
              label="Work email"
              required
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <TextField
              label="Company"
              name="organization"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            <TextField
              label="Phone (optional)"
              name="tel"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              hint="Only used if email bounces — we don’t cold-call."
            />
            {formError && (
              <p role="alert" className="border border-alert/40 bg-alert/10 px-4 py-3 text-sm text-ink">
                {formError}
              </p>
            )}
            <div className="flex gap-3">
              <Button type="button" variant="ghost" onClick={() => goto(1)}>
                ← Back
              </Button>
              <Button type="submit" loading={submitting}>
                Get my automation plan
              </Button>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              You’ll get a reply from a person within one business day — usually much
              faster. No sequences, no spam.
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </form>
  );
}
