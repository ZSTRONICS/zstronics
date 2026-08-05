"use client";

import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

/* Shared field primitives — visible labels always, inline errors below the
   field, correct autocomplete/inputmode. Design law: 6 states, focus rings. */

const inputBase =
  "w-full rounded-[var(--radius-sharp)] border bg-surface px-3.5 py-2.5 text-[0.9375rem] text-ink " +
  "placeholder:text-ink-subtle transition-colors duration-150 " +
  "border-line-strong hover:border-ink-subtle focus:border-accent focus:outline-none " +
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 " +
  "disabled:opacity-50 disabled:cursor-not-allowed aria-[invalid=true]:border-err";

export function FieldShell({
  label,
  required,
  error,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span aria-hidden className="ml-1 text-accent">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-subtle">{hint}</p>}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-err">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  hint,
  required,
  id,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
}) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldShell label={label} required={required} error={error} hint={hint} htmlFor={fieldId}>
      <input
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-err` : undefined}
        className={inputBase}
        {...rest}
      />
    </FieldShell>
  );
}

export function TextArea({
  label,
  error,
  hint,
  required,
  id,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  hint?: string;
}) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldShell label={label} required={required} error={error} hint={hint} htmlFor={fieldId}>
      <textarea
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        rows={4}
        className={`${inputBase} resize-y`}
        {...rest}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  error,
  hint,
  required,
  id,
  options,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  hint?: string;
  options: { value: string; label: string }[];
}) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldShell label={label} required={required} error={error} hint={hint} htmlFor={fieldId}>
      <select
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        className={`${inputBase} bg-surface text-ink appearance-none`}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

/** Multi-select chip group (tool stack, pains) — real checkboxes, card-look. */
export function ChipGroup({
  legend,
  options,
  selected,
  onToggle,
  multi = true,
}: {
  legend: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
  multi?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-2.5 block text-sm font-medium text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = selected.includes(opt);
          return (
            <label
              key={opt}
              className={`cursor-pointer select-none rounded-[var(--radius-sharp)] border px-3.5 py-2 text-sm transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent has-[:focus-visible]:outline-offset-2 ${
                active
                  ? "border-accent bg-accent/10 text-ink"
                  : "border-line-strong text-ink-muted hover:border-ink-subtle hover:text-ink"
              }`}
            >
              <input
                type={multi ? "checkbox" : "radio"}
                className="sr-only"
                checked={active}
                onChange={() => onToggle(opt)}
              />
              {opt}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
