import Link from "next/link";
import { footerGroups, site, waLink, defaultWaPrefill } from "@/config/site";
import { LogoMark } from "@/components/ui/LogoMark";
import { StatusStrip } from "@/components/ui/StatusStrip";

export function Footer() {
  return (
    <footer className="hairline-t mt-24 bg-surface/40">
      <div className="mx-auto max-w-[1320px] px-6 py-12 3xl:max-w-[1500px]">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2 md:col-span-1">
            <LogoMark />
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              AI automation, engineered and priced in the open.
            </p>
          </div>
          {footerGroups.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <p className="mono-label mb-4 text-ink-subtle">{group.label}</p>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink rounded-[var(--radius-sharp)] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <StatusStrip
          className="mt-10"
          items={[
            <span key="legal">{site.legalName} · Registered in the USA</span>,
            <a
              key="email"
              href={`mailto:${site.email}`}
              className="hover:text-ink transition-colors duration-150"
            >
              {site.email}
            </a>,
            <a
              key="wa"
              href={waLink(defaultWaPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors duration-150"
            >
              WhatsApp
            </a>,
            <span key="stack">This site runs on the same automation stack we deliver</span>,
          ]}
        />

        <p className="mt-6 text-xs leading-relaxed text-ink-subtle">
          © {new Date().getFullYear()} {site.legalName}. n8n, Make, Zapier, Claude, and
          other product names are trademarks of their respective owners; ZSTronics is an
          independent consultancy.
        </p>
      </div>
    </footer>
  );
}
