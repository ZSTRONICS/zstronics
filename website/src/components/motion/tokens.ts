/** Shared motion vocabulary — ONE rhythm site-wide (design law §6). */

export const DUR = {
  fast: 0.15,
  base: 0.2,
  slow: 0.3,
  /** choreographed demo timeline step */
  demo: 0.6,
} as const;

/** cubic-bezier arrays for Motion */
export const EASE = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

/** the same curves as CSS strings (GSAP CustomEase-free usage + CSS) */
export const easeCss = {
  out: "cubic-bezier(0.22,1,0.36,1)",
  inOut: "cubic-bezier(0.65,0,0.35,1)",
} as const;

/** GSAP-compatible ease strings */
export const easeGsap = {
  out: "power3.out",
  inOut: "power2.inOut",
} as const;

/** stagger for list/grid entrances (30–50ms per design law) */
export const STAGGER = 0.04;
