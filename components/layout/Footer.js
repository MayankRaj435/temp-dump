import Link from "next/link";
import PaisleyBorder from "@/components/brand/PaisleyBorder";
import ScrollReveal from "@/components/layout/ScrollReveal";

export default function Footer() {
  return (
    <footer className="mt-auto">
      <PaisleyBorder />
      <div className="bg-ink px-4 py-10 text-cream md:px-6">
        <ScrollReveal>
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <p className="font-display text-2xl text-magenta">USC · U4</p>
              <p className="mt-1 text-sm text-cream/70">
                Modern craft. Timeless grace.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-wider text-cream/80">
              <Link href="/about" className="hover:text-mint">
                About
              </Link>
              <Link href="/gallery" className="hover:text-mint">
                Gallery
              </Link>
              <Link href="/journal" className="hover:text-mint">
                Journal
              </Link>
              <Link href="/book" className="hover:text-mint">
                Book
              </Link>
              <Link href="/contact" className="hover:text-mint">
                Contact
              </Link>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <p className="mx-auto mt-8 max-w-6xl text-center text-xs text-cream/50">
            © {new Date().getFullYear()} USC U4. All rights reserved.
          </p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
