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

/**
 * Left-aligned document heading block (never centered — design law).
 *
 * Sizes come off the brand type scale, not ad-hoc Tailwind steps: hero
 * display 60/800 at −0.035em, heading 26/700 at −0.01em. The 34px mobile step
 * is the handoff's own mobile hero size, so `/m` gets the specified figure
 * rather than a shrunken desktop one.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  className = "",
  as: Tag = "h2",
  id,
}: SectionHeadingProps) {
  const isHero = Tag === "h1";
  const size = isHero
    ? "text-[2.125rem] md:text-h1 lg:text-display font-extrabold tracking-display"
    : "text-h2 font-bold tracking-h2";

  return (
    <div className={`${isHero ? "max-w-3xl" : "max-w-2xl"} ${className}`}>
      {eyebrow && <Eyebrow className={isHero ? "mb-5" : "mb-4"}>{eyebrow}</Eyebrow>}
      <Tag id={id} className={`${size} text-balance text-ink`}>
        {title}
      </Tag>
      {lede && (
        <p
          className={`${
            isHero ? "mt-6 max-w-[46ch] text-[1.0625rem]" : "mt-4 text-base"
          } leading-relaxed text-ink-soft text-pretty`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
