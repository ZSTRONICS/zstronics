"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { mainNav, serviceClusters, site, waLink } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/LogoMark";

/**
 * Desktop header. Mega-panel for Services: opens on hover/Enter/Space,
 * closes on Esc/outside click/route change; arrow-key navigable links.
 */
export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const megaId = useId();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => setMegaOpen(false), [pathname]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [megaOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="hairline-b sticky top-0 z-50 bg-canvas/[0.98]">
      <nav
        ref={navRef}
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 3xl:max-w-[1500px]"
      >
        <Link
          href="/"
          className="rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          aria-label="ZSTronics — home"
        >
          <LogoMark />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {mainNav.map((item) =>
            "mega" in item && item.mega ? (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls={megaId}
                  onClick={() => setMegaOpen((v) => !v)}
                  className={`flex cursor-pointer items-center gap-1.5 px-3 py-2 text-[0.9375rem] transition-colors duration-150 rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${
                    isActive(item.href) || megaOpen
                      ? "text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`mono-label transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                  >
                    ▾
                  </span>
                </button>

                <div
                  id={megaId}
                  hidden={!megaOpen}
                  className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 border border-line-strong bg-surface p-6 shadow-none rounded-[var(--radius-panel)]"
                >
                  <div className="grid grid-cols-4 gap-6">
                    {serviceClusters.map((cluster) => (
                      <div key={cluster.id}>
                        <p className="mono-label mb-3 text-ink-subtle">{cluster.label}</p>
                        <ul className="space-y-1.5">
                          {cluster.services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                className={`block py-1 text-sm transition-colors duration-150 rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${
                                  pathname === `/services/${s.slug}`
                                    ? "text-accent"
                                    : "text-ink-muted hover:text-ink"
                                }`}
                              >
                                {s.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="hairline-t mt-5 pt-4">
                    <Link
                      href="/services"
                      className="mono-label text-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                    >
                      All 14 services →
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative px-3 py-2 text-[0.9375rem] transition-colors duration-150 rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${
                    isActive(item.href) ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3 -bottom-[1px] h-px bg-accent"
                    />
                  )}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-3">
          <Button
            variant="mono"
            href={waLink("Hi ZSTronics — quick question about your services.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </Button>
          <Button href="/audit">Free automation audit</Button>
        </div>
      </nav>
    </header>
  );
}
