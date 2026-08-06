import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
  /** h2 default; h1 for page heroes */
  as?: "h1" | "h2" | "h3";
  id?: string;
}

/** Left-aligned editorial heading block (never centered — design law §9). */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  className = "",
  as: Tag = "h2",
  id,
}: SectionHeadingProps) {
  const size =
    Tag === "h1"
      ? "text-4xl md:text-5xl 3xl:text-6xl"
      : Tag === "h2"
        ? "text-2xl md:text-3xl 3xl:text-4xl"
        : "text-xl md:text-2xl";
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={`${size} font-semibold tracking-[-0.02em] text-balance text-ink`}
      >
        {title}
      </Tag>
      {lede && (
        <p className="mt-3 text-sm md:text-base leading-relaxed text-ink-muted text-pretty">
          {lede}
        </p>
      )}
    </div>
  );
}
