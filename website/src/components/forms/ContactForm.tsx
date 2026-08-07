"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { TextArea, TextField } from "./fields";
import { submitLead } from "@/lib/leads/action";

/** Short contact variant — name, email, message. Same defense chain. */
export function ContactForm({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const startedAt = useRef<number | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  /* same defect as AuditForm: focus stayed on the submit button after a
     failed validation. Send it to the first control marked invalid. */
  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Add your name so we know who to reply to.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
      errs.email = "Enter a valid email — the reply lands here.";
    if (message.trim().length < 10)
      errs.message = "A sentence or two about what you need is enough.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    setFormError(null);
    const result = await submitLead({
      name,
      email,
      message,
      source: "contact",
      website: honeypotRef.current?.value ?? "",
      startedAt: startedAt.current ?? Date.now(),
    });
    setSubmitting(false);
    if (result.ok) router.push("/thank-you");
    else
      setFormError(
        result.errors?._form?.[0] ??
          "Something went sideways — email us directly and we'll reply fast.",
      );
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={`space-y-6 ${className}`}>
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="hp-contact">Website</label>
        <input
          ref={honeypotRef}
          id="hp-contact"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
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
        label="Email"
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
      <TextArea
        label="What do you want to get off your plate?"
        required
        name="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        error={errors.message}
        hint="Name the tools you use and the task you hate — that’s all we need to start."
      />
      {formError && (
        <p role="alert" className="border border-alert/40 bg-alert/10 px-4 py-3 text-sm text-ink">
          {formError}
        </p>
      )}
      <Button type="submit" loading={submitting}>
        Send it — reply within a day
      </Button>
    </form>
  );
}
