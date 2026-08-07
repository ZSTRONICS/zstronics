import Link from "next/link";
import { footerGroups, site, waLink, defaultWaPrefill } from "@/config/site";
import { LogoMark } from "@/components/ui/LogoMark";
import { StatusStrip } from "@/components/ui/StatusStrip";

/**
 * Document colophon: an ink-band ground closes the page the way a printed
 * document's colophon closes the book. Five link groups sit in one rule-
 * divided row (hairline-t stacked on /m where the row collapses to a single
 * column, hairline-l once md: lays them out side by side — never gaps
 * alone). The StatusStrip's own hairline-t/-b pair becomes the last
 * horizontal rule before the page ends.
 *
 * Contrast on this ink ground (relied on below, computed against the ink
 * token that backs --color-ink):
 *   --color-ground      ≈ 14.9:1 against ink — body links, tagline
 *   --color-brand-light ≈  4.9:1 against ink — group labels, hover, legal line
 *   --color-muted       ≈  3.2:1 against ink — FAILS 4.5:1 AA for this text
 *     size, so it is not used for any text on this ground (reserved for the
 *     light-ground uses it was tuned for elsewhere on the site).
 */
export function Footer() {
  return (
    /* No top margin: pages carry their own closing rhythm in their bottom
       padding, and the landing page's Signal Blue close band has to butt
       straight onto this colophon the way the brand pack stacks them. */
    <footer className="ink-band rule-t">
      <div className="mx-auto max-w-[1320px] px-6 py-12 3xl:max-w-[1500px]">
        <div className="pb-8">
          <LogoMark tone="on-dark" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ground">{site.tagline}</p>
        </div>

        <div className="grid grid-cols-1 border-t border-line md:grid-cols-5">
          {footerGroups.map((group, i) => (
            <nav
              key={group.label}
              aria-label={group.label}
              className={`border-line py-6 md:py-8 ${
                i === 0 ? "" : "border-t md:border-t-0 md:border-l"
              } ${i === 0 ? "md:pr-8" : "md:px-8"}`}
            >
              <p className="label mb-4 text-brand-light">{group.label}</p>
              <ul role="list" className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ground transition-colors duration-150 hover:text-brand-light focus-visible:outline-2 focus-visible:outline-brand-light focus-visible:outline-offset-2"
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
            <span key="legal" className="text-ground">
              {site.legalName} · Registered in the USA
            </span>,
            <a
              key="email"
              href={`mailto:${site.email}`}
              className="text-ground transition-colors duration-150 hover:text-brand-light focus-visible:outline-2 focus-visible:outline-brand-light focus-visible:outline-offset-2"
            >
              {site.email}
            </a>,
            <a
              key="wa"
              href={waLink(defaultWaPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ground transition-colors duration-150 hover:text-brand-light focus-visible:outline-2 focus-visible:outline-brand-light focus-visible:outline-offset-2"
            >
              WhatsApp
            </a>,
            <span key="stack" className="text-ground">
              This site runs on the same automation stack we deliver
            </span>,
          ]}
        />

        <p className="mt-6 text-xs leading-relaxed text-brand-light">
          © {new Date().getFullYear()} {site.legalName}. n8n, Make, Zapier, Claude, and
          other product names are trademarks of their respective owners; ZSTronics is an
          independent consultancy.
        </p>
      </div>
    </footer>
  );
}
