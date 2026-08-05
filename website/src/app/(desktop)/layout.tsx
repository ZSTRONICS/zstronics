import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { LazyMotionProvider } from "@/components/motion/LazyMotionProvider";

export default function DesktopLayout({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotionProvider>
      <SkipLink />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </LazyMotionProvider>
  );
}
