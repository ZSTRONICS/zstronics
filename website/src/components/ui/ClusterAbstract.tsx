import type { NavCluster } from "@/config/site";

const clusterTint: Record<NavCluster["id"], string> = {
  "automate-operations": "var(--color-accent)",
  "talk-to-customers": "var(--color-ok)",
  "know-everything": "var(--color-ink-muted)",
  "build-and-run": "var(--color-accent)",
};

export function ClusterAbstract({
  cluster,
  className = "",
}: {
  cluster: NavCluster["id"];
  className?: string;
}) {
  const tint = clusterTint[cluster];

  return (
    <div aria-hidden className={`pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 180 90" className="h-auto w-full">
        <rect x="1" y="1" width="178" height="88" rx="8" fill="var(--color-surface)" stroke="var(--color-line)" />

        <path d="M20 64 C46 44, 68 44, 94 64" fill="none" stroke={tint} strokeOpacity="0.42" strokeWidth="2" />
        <path d="M86 64 C110 46, 132 46, 160 64" fill="none" stroke={tint} strokeOpacity="0.3" strokeWidth="2" />

        <path d="M24 26 H64 M76 26 H116 M128 26 H156" fill="none" stroke="var(--color-line-strong)" strokeWidth="2" />

        <circle cx="20" cy="64" r="3" fill={tint} fillOpacity="0.85" />
        <circle cx="94" cy="64" r="3" fill={tint} fillOpacity="0.8" />
        <circle cx="160" cy="64" r="3" fill={tint} fillOpacity="0.7" />

        <rect x="18" y="20" width="8" height="8" rx="2" fill="var(--color-raised)" stroke="var(--color-line-strong)" />
        <rect x="64" y="20" width="12" height="8" rx="2" fill="var(--color-raised)" stroke="var(--color-line-strong)" />
        <rect x="116" y="20" width="12" height="8" rx="2" fill="var(--color-raised)" stroke="var(--color-line-strong)" />
      </svg>
    </div>
  );
}
