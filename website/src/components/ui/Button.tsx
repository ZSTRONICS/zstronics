import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "mono";

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius-sharp)] " +
  "border transition-[background-color,border-color,color] duration-200 ease-[var(--ease-out-industrial)] " +
  "cursor-pointer select-none " +
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

/* 6 states each: default / hover / focus-visible / active / disabled / loading */
const variants: Record<Variant, string> = {
  primary:
    "border-accent bg-accent text-surface hover:border-accent-hover hover:bg-accent-hover " +
    "active:border-accent-hover active:bg-accent-hover px-5 py-2.5 text-[0.9375rem]",
  ghost:
    "border-line bg-transparent text-ink hover:border-line-strong hover:bg-raised " +
    "active:bg-panel px-5 py-2.5 text-[0.9375rem]",
  mono:
    "mono-label border-line bg-transparent text-ink-muted hover:border-line-strong hover:text-ink " +
    "active:bg-raised px-3.5 py-2",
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
      className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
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
