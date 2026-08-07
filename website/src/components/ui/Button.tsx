import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "mono" | "on-brand";

/* Labels are flush left, including inside a full-width button — the brand pack
   states it explicitly ("Labels always flush left, 13–14px/600"). On an
   auto-width button this is a no-op; on `w-full` it is the difference between
   this system and a generic centred SaaS button. */
const base =
  "inline-flex items-center justify-start gap-2 text-left font-medium " +
  "border transition-[background-color,border-color,color] duration-200 ease-[var(--ease-brand)] " +
  "cursor-pointer select-none " +
  "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2 " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

/* 6 states each: default / hover / focus-visible / active / disabled / loading */
const variants: Record<Variant, string> = {
  primary:
    "border-brand bg-brand text-ground hover:border-brand-deep hover:bg-brand-deep " +
    "active:border-brand-deep active:bg-brand-deep px-5 py-2.5 text-[0.9375rem]",
  ghost:
    "border-line bg-transparent text-ink hover:border-ink hover:bg-ground-alt " +
    "active:bg-ground-alt px-5 py-2.5 text-[0.9375rem]",
  mono:
    "label border-line bg-transparent text-ink-soft hover:border-ink hover:text-ink " +
    "active:bg-ground-alt px-3.5 py-2",
  /* the close band's button: white field, Signal Blue label (brand pack §2).
     ground on brand is 6.84:1; brand on ground is 6.84:1 the other way. The
     focus ring switches to brand-light inside `.brand-band` (globals.css) —
     Signal Blue on Signal Blue would be invisible. */
  "on-brand":
    "border-ground bg-ground text-brand hover:text-brand-deep " +
    "active:text-brand-deep px-5 py-2.5 text-[0.9375rem]",
};

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; loading?: boolean };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

function Spinner() {
  return (
    <span
      aria-hidden
      className="mark-pulse size-3 bg-current"
    />
  );
}

/** The site's only button. Navigation renders an <a> (Link); actions a <button>. */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", className = "", children } = props;
  const cls = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && typeof props.href === "string") {
    const { href, target, rel, onClick } = props;
    return (
      <Link href={href} target={target} rel={rel} onClick={onClick} className={cls}>
        {children}
      </Link>
    );
  }

  const { loading, disabled, type, ...rest } = props as ButtonAsButton;
  return (
    <button
      type={type ?? "button"}
      className={cls}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
