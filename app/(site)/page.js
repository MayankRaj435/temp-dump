import BrandLogo from "@/components/brand/BrandLogo";
import GoldFrame from "@/components/brand/GoldFrame";
import ScrollReveal from "@/components/layout/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import { getPublicStorageUrl } from "@/lib/auth";
import Image from "next/image";
import Link from "next/link";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: gallery } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("published", true)
    .order("sort_order")
    .limit(6);

  const featured = gallery || [];

  return (
    <>
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-4 py-20 text-center">
        <ScrollReveal>
          <GoldFrame className="mx-auto max-w-3xl border-2 border-gold/50 bg-cream/60 p-10 backdrop-blur-sm">
            <BrandLogo size="hero" className="mx-auto" />
            <h1 className="mt-8 font-display text-4xl text-magenta md:text-5xl lg:text-6xl">
              USC · U4
            </h1>
            <p className="mt-4 text-lg tracking-wide text-emerald md:text-xl">
              Modern craft. Timeless grace.
            </p>
            <p className="mx-auto mt-6 max-w-lg text-ink/70">
              A boutique house where contemporary design meets Indo-chic heritage —
              peacock elegance, paisley detail, unforgettable style.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/book" variant="primary">
                Book a session
              </Button>
              <Button href="/gallery" variant="secondary">
                View gallery
              </Button>
            </div>
          </GoldFrame>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <ScrollReveal>
          <h2 className="text-center font-display text-3xl text-emerald">
            The Atelier
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-ink/70">
            From styling consultations to bespoke fittings, every experience is
            framed with the same care as our signature motifs.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Consult",
              desc: "Discover your signature look with expert guidance.",
              href: "/book",
            },
            {
              title: "Create",
              desc: "Bespoke pieces crafted with artisan attention.",
              href: "/gallery",
            },
            {
              title: "Connect",
              desc: "Stories, heritage, and craft in our journal.",
              href: "/journal",
            },
          ].map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <Link
                href={item.href}
                className="group block rounded-sm border border-gold/40 bg-white/50 p-8 transition hover:border-magenta hover:shadow-lg"
              >
                <h3 className="font-display text-xl text-magenta group-hover:text-emerald">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ink/70">{item.desc}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="bg-white/40 px-4 py-20 md:px-6">
          <ScrollReveal>
            <h2 className="text-center font-display text-3xl text-magenta">
              Featured Gallery
            </h2>
          </ScrollReveal>
          <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.05}>
                <Link
                  href="/gallery"
                  className="group relative block aspect-[4/5] overflow-hidden rounded-sm border border-gold/30"
                >
                  <Image
                    src={getPublicStorageUrl(item.storage_path) || "/brand/logo.jpeg"}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <p className="absolute bottom-4 left-4 font-display text-lg text-cream opacity-0 transition group-hover:opacity-100">
                    {item.title}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/gallery" variant="ghost">
              See all works →
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
