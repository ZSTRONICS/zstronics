"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { mainNav, serviceClusters } from "@/config/site";
import { LogoMark } from "@/components/ui/LogoMark";

/**
 * Mobile header: logo + hamburger opening a full-screen sheet with
 * accordion clusters. Dialog semantics, Esc closes, scroll locked.
 */
export function MobileHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const sheetId = useId();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="hairline-b sticky top-0 z-50 bg-canvas">
      <div className="flex h-14 items-center justify-between px-4">
        <Link
          href="/"
          aria-label="ZSTronics — home"
          className="rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          <LogoMark />
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={sheetId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          <span
            aria-hidden
            className={`h-0.5 w-5 bg-ink transition-transform duration-200 ease-[var(--ease-out-industrial)] ${open ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            aria-hidden
            className={`h-0.5 w-5 bg-ink transition-transform duration-200 ease-[var(--ease-out-industrial)] ${open ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        id={sheetId}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-14 z-50 overflow-y-auto overscroll-contain bg-surface px-4 pb-28 pt-4"
      >
        <nav aria-label="Mobile main">
          <ul className="space-y-1">
            {mainNav
              .filter((i) => !("mega" in i && i.mega))
              .map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-[var(--radius-sharp)] px-2 py-3 text-lg font-medium focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${
                      pathname.startsWith(item.href) ? "text-accent" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
          <p className="mono-label mt-6 mb-2 px-2 text-ink-subtle">Services</p>
          <div className="space-y-2">
            {serviceClusters.map((cluster) => (
              <details key={cluster.id} className="group hairline-b">
                <summary className="flex cursor-pointer list-none items-center justify-between px-2 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
                  {cluster.label}
                  <span
                    aria-hidden
                    className="mono-label text-ink-subtle transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <ul className="space-y-1 pb-3 pl-4">
                  {cluster.services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-[var(--radius-sharp)] py-2 text-[0.9375rem] text-ink-muted focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
