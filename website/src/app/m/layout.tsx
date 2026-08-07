import { MobileHeader } from "@/components/layout/MobileHeader";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { ChatbotMount } from "@/components/chatbot/ChatbotMount";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { SkipLink } from "@/components/layout/SkipLink";
import { LazyMotionProvider } from "@/components/motion/LazyMotionProvider";
import { site, waLink, defaultWaPrefill } from "@/config/site";
import { LogoMark } from "@/components/ui/LogoMark";
import Link from "next/link";

/**
 * Dedicated mobile shell. Served via proxy rewrite (URL stays canonical).
 * Single column, thumb-reach bottom bar, compact footer.
 */
export default function MobileLayout({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotionProvider>
      <SkipLink />
      <MobileHeader />
      {/* no bottom padding on <main>: the footer's own pb-28 clears the fixed
          bar, and a 96px ground gap under a full-bleed close band reads as a
          mistake */}
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="hairline-t px-4 pb-28 pt-10">
        <LogoMark />
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          AI automation, engineered and priced in the open.
        </p>
        <nav aria-label="Footer" className="mt-6 grid grid-cols-2 gap-2 text-sm">
          <Link className="py-1.5 text-ink-soft" href="/services">
            Services
          </Link>
          <Link className="py-1.5 text-ink-soft" href="/pricing">
            Pricing
          </Link>
          <Link className="py-1.5 text-ink-soft" href="/process">
            Process
          </Link>
          <Link className="py-1.5 text-ink-soft" href="/work">
            Proof
          </Link>
          <Link className="py-1.5 text-ink-soft" href="/about">
            About
          </Link>
          <Link className="py-1.5 text-ink-soft" href="/blog">
            Blog
          </Link>
          <Link className="py-1.5 text-ink-soft" href="/contact">
            Contact
          </Link>
          <Link className="py-1.5 text-ink-soft" href="/privacy-policy">
            Privacy
          </Link>
        </nav>
        <p className="label mt-8 text-muted">
          {site.legalName} · USA ·{" "}
          <a href={`mailto:${site.email}`} className="underline-offset-2 hover:underline">
            {site.email}
          </a>{" "}
          ·{" "}
          <a
            href={waLink(defaultWaPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:underline"
          >
            WhatsApp
          </a>
        </p>
      </footer>
      <MobileBottomBar />
      <ChatbotMount />
      <ConsentBanner />
    </LazyMotionProvider>
  );
}
