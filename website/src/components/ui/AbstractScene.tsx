type SceneVariant = "pricing" | "process" | "work" | "about" | "services";

const sceneCopy: Record<SceneVariant, { title: string; subtitle: string }> = {
  pricing: {
    title: "Commercial architecture",
    subtitle: "Scope, risk, and cost boundaries visualized before build starts.",
  },
  process: {
    title: "Execution lifecycle",
    subtitle: "Audit to handover path with ownership and control points.",
  },
  work: {
    title: "Proof system",
    subtitle: "Demos, run logs, and deliverables in one operational evidence chain.",
  },
  about: {
    title: "Engineering posture",
    subtitle: "Company principles translated into shipping behavior and controls.",
  },
  services: {
    title: "Service topology",
    subtitle: "Clustered capabilities connected by shared tooling and runtime standards.",
  },
};

export function AbstractScene({
  variant,
  compact = false,
  className = "",
}: {
  variant: SceneVariant;
  compact?: boolean;
  className?: string;
}) {
  const copy = sceneCopy[variant];

  return (
    <figure className={`rounded-[var(--radius-panel)] border border-line-strong bg-surface p-4 ${className}`}>
      <svg viewBox="0 0 320 160" className="h-auto w-full" aria-hidden>
        <rect x="1" y="1" width="318" height="158" rx="10" fill="var(--color-panel)" stroke="var(--color-line-strong)" />

        <rect x="22" y="24" width="70" height="20" rx="4" fill="var(--color-raised)" stroke="var(--color-line)" />
        <rect x="125" y="24" width="70" height="20" rx="4" fill="var(--color-raised)" stroke="var(--color-line)" />
        <rect x="228" y="24" width="70" height="20" rx="4" fill="var(--color-raised)" stroke="var(--color-line)" />

        <path d="M57 44 C70 66, 112 66, 160 98" fill="none" stroke="var(--color-accent)" strokeOpacity="0.55" strokeWidth="2" />
        <path d="M160 98 C196 72, 238 72, 263 44" fill="none" stroke="var(--color-accent)" strokeOpacity="0.42" strokeWidth="2" />

        <circle cx="57" cy="44" r="3.8" fill="var(--color-accent)" />
        <circle cx="160" cy="98" r="4.2" fill="var(--color-ok)" />
        <circle cx="263" cy="44" r="3.8" fill="var(--color-accent)" />

        <rect x="100" y="112" width="120" height="24" rx="5" fill="var(--color-raised)" stroke="var(--color-line-strong)" />
        <path d="M118 124 H202" stroke="var(--color-line-strong)" strokeWidth="2" />
      </svg>

      <figcaption className="mt-3">
        <p className="mono-label text-accent">Abstract map</p>
        <p className={`mt-1 font-medium text-ink ${compact ? "text-sm" : "text-base"}`}>{copy.title}</p>
        <p className={`mt-1 text-ink-muted ${compact ? "text-xs" : "text-sm"}`}>{copy.subtitle}</p>
      </figcaption>
    </figure>
  );
}
