import { createClient } from "@/lib/supabase/server";
import GoldFrame from "@/components/brand/GoldFrame";
import ScrollReveal from "@/components/layout/ScrollReveal";
import ReactMarkdown from "react-markdown";
export const metadata = {
  title: "About",
};

const fallbackPage = {
  title: "Our Story",
  body: `# The spirit of USC U4

Born from the union of a bold **U**, a graceful **peacock**, and the promise of **four** — USC U4 is a boutique house where contemporary design meets Indo-chic heritage.

> We believe elegance is not loud — it lingers.`,
};

export default async function AboutPage() {
  const supabase = await createClient();
  const { data: page } = await supabase
    .from("site_pages")
    .select("*")
    .eq("slug", "about")
    .eq("published", true)
    .single();

  const content = page || fallbackPage;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-24">
      <ScrollReveal>
        <h1 className="font-display text-4xl text-magenta md:text-5xl">
          {content.title}
        </h1>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <GoldFrame className="mt-10">
          <article className="prose-usc">
            <ReactMarkdown>{content.body}</ReactMarkdown>
          </article>
        </GoldFrame>
      </ScrollReveal>
    </div>
  );
}
