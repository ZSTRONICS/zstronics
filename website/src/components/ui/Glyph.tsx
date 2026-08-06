import type { SVGProps } from "react";

export type GlyphName =
  | "shield"
  | "clock"
  | "stack"
  | "flow"
  | "chart"
  | "spark"
  | "check"
  | "bot"
  | "database"
  | "router"
  | "briefcase";

const base = "size-4 shrink-0";

function Svg({ className = base, children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className={className}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Glyph({ name, className = base }: { name: GlyphName; className?: string }) {
  switch (name) {
    case "shield":
      return (
        <Svg className={className}>
          <path d="M10 2.5 15.8 4.8v4.7c0 3.8-2.3 6.1-5.8 8-3.5-1.9-5.8-4.2-5.8-8V4.8L10 2.5Z" />
          <path d="m7.5 10 1.7 1.7 3.3-3.3" />
        </Svg>
      );
    case "clock":
      return (
        <Svg className={className}>
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6.5v4l2.8 1.7" />
        </Svg>
      );
    case "stack":
      return (
        <Svg className={className}>
          <path d="m3.5 6.5 6.5-3 6.5 3-6.5 3-6.5-3Z" />
          <path d="m3.5 10 6.5 3 6.5-3" />
          <path d="m3.5 13.5 6.5 3 6.5-3" />
        </Svg>
      );
    case "flow":
      return (
        <Svg className={className}>
          <rect x="2.8" y="3.2" width="5.2" height="4" rx="1" />
          <rect x="12" y="3.2" width="5.2" height="4" rx="1" />
          <rect x="7.4" y="12.8" width="5.2" height="4" rx="1" />
          <path d="M8 5.2h4M10 7.2v4.9" />
        </Svg>
      );
    case "chart":
      return (
        <Svg className={className}>
          <path d="M3 16.5h14" />
          <path d="M5.5 14V9.8" />
          <path d="M10 14V6.5" />
          <path d="M14.5 14V8.2" />
        </Svg>
      );
    case "spark":
      return (
        <Svg className={className}>
          <path d="m10 3 1.4 3.6L15 8l-3.6 1.4L10 13l-1.4-3.6L5 8l3.6-1.4L10 3Z" />
          <path d="m15.8 12.8.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7.7-1.7Z" />
        </Svg>
      );
    case "check":
      return (
        <Svg className={className}>
          <circle cx="10" cy="10" r="7" />
          <path d="m7.2 10.2 1.8 1.8 3.8-3.8" />
        </Svg>
      );
    case "bot":
      return (
        <Svg className={className}>
          <rect x="4" y="5.5" width="12" height="9" rx="2.5" />
          <path d="M10 3.2v2.3" />
          <circle cx="8" cy="10" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="12" cy="10" r="0.9" fill="currentColor" stroke="none" />
          <path d="M7.5 12.4h5" />
        </Svg>
      );
    case "database":
      return (
        <Svg className={className}>
          <ellipse cx="10" cy="5.2" rx="5.8" ry="2.2" />
          <path d="M4.2 5.2v7.6c0 1.2 2.6 2.2 5.8 2.2s5.8-1 5.8-2.2V5.2" />
          <path d="M4.2 9c0 1.2 2.6 2.2 5.8 2.2s5.8-1 5.8-2.2" />
        </Svg>
      );
    case "router":
      return (
        <Svg className={className}>
          <path d="M3.5 10h4m5 0h4" />
          <circle cx="10" cy="10" r="2.6" />
          <path d="M10 3.7v2.1M10 14.2v2.1M5.3 5.3l1.5 1.5M13.2 13.2l1.5 1.5M14.7 5.3l-1.5 1.5M6.8 13.2l-1.5 1.5" />
        </Svg>
      );
    case "briefcase":
      return (
        <Svg className={className}>
          <rect x="3.2" y="6.4" width="13.6" height="9.2" rx="1.8" />
          <path d="M7.2 6.4V5.3c0-1 .8-1.8 1.8-1.8h2c1 0 1.8.8 1.8 1.8v1.1" />
          <path d="M3.2 10.3h13.6" />
        </Svg>
      );
    default:
      return null;
  }
}
