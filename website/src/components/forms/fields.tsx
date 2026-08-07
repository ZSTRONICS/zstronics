"use client";

import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

/* Shared field primitives — visible labels always, inline errors below the
   field, correct autocomplete/inputmode. Design law: 6 states, focus rings.
   Rest = border-line, hover = border-ink, focus/active = border-brand (plus
   the 2px accent outline for keyboard focus), error = border-alert with a
   text-alert message tied by aria-describedby. Radius 0, min-h-11 so every
   control clears the 44px mobile hit target too. */

const inputBase =
  "min-h-11 w-full border border-line bg-ground px-3.5 py-2.5 text-[0.9375rem] text-ink " +
  "placeholder:text-muted transition-colors duration-150 " +
  "hover:border-ink focus:border-brand focus:outline-none active:border-brand " +
  "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 " +
  "disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:border-line " +
  "aria-[invalid=true]:border-alert";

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
          <span aria-hidden className="ml-1 text-brand">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-xs text-alert">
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
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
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
        aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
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
      {/* `appearance-none` strips the platform chevron, so the control has to
          draw its own — without one these read as text inputs and nobody
          discovers they open. 2px stroke, square caps, per the icon rule. */}
      <div className="relative">
        <select
          id={fieldId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
          className={`${inputBase} appearance-none bg-ground pr-10 text-ink`}
          {...rest}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted"
        >
          <path d="M3 6l5 5 5-5" />
        </svg>
      </div>
    </FieldShell>
  );
}

/**
 * Multi-select chip group (tool stack, pains) — real checkboxes styled as
 * toggle rows. Rest = border-line, hover = border-ink, focus-visible = 2px
 * accent outline, active (pressed) = ground-alt fill, selected = border-brand,
 * disabled = 45% opacity. Each label is min-h-11 so the tap target clears
 * 44px on /m even though the visible chip is compact.
 */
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
              className={`inline-flex min-h-11 cursor-pointer select-none items-center border px-3.5 py-2 text-sm transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand has-[:focus-visible]:outline-offset-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-45 ${
                active
                  ? "border-brand bg-brand/10 text-ink active:bg-brand/20"
                  : "border-line text-ink-soft hover:border-ink hover:text-ink active:border-ink active:bg-ground-alt"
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
