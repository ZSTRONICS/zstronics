import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "mono";

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius-sharp)] " +
  "transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out-industrial)] " +
  "cursor-pointer select-none active:translate-y-px " +
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 " +
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-[#0B0C0E] hover:bg-accent-hover px-5 py-2.5 text-[0.9375rem]",
  ghost:
    "border border-line-strong text-ink hover:border-accent hover:text-accent px-5 py-2.5 text-[0.9375rem] bg-transparent",
  mono:
    "mono-label border border-line text-ink-muted hover:text-ink hover:border-line-strong px-3.5 py-2 bg-transparent",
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

  const { loading, disabled, type, href: _h, variant: _v, className: _c, ...rest } =
    props as ButtonAsButton;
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
