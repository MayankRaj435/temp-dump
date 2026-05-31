import { createClient } from "@/lib/supabase/server";
import { getCoverStorageUrl } from "@/lib/auth";
import ScrollReveal from "@/components/layout/ScrollReveal";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Journal",
};

export default async function JournalPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-24">
      <ScrollReveal>
        <h1 className="font-display text-4xl text-magenta md:text-5xl">
          Journal
        </h1>
        <p className="mt-4 text-ink/70">
          Stories from the atelier — heritage, craft, and inspiration.
        </p>
      </ScrollReveal>

      <div className="mt-12 space-y-10">
        {(posts || []).map((post, i) => (
          <ScrollReveal key={post.id} delay={i * 0.08}>
            <article className="border-b border-gold/30 pb-10">
              <Link
                href={`/journal/${post.slug}`}
                className="group block transition-transform duration-500 ease-out hover:-translate-y-1"
              >
                {post.cover_path && (
                  <div className="relative mb-6 aspect-[21/9] overflow-hidden rounded-sm border border-gold/30">
                    <Image
                      src={getCoverStorageUrl(post.cover_path) || "/brand/logo.jpeg"}
                      alt=""
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <h2 className="font-display text-2xl text-emerald group-hover:text-magenta">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 text-ink/70">{post.excerpt}</p>
                )}
                <span className="mt-3 inline-block text-sm uppercase tracking-wider text-gold transition duration-300 group-hover:text-magenta group-hover:translate-x-1">
                  Read more →
                </span>
              </Link>
            </article>
          </ScrollReveal>
        ))}
        {(!posts || posts.length === 0) && (
          <p className="text-ink/50">No journal entries yet.</p>
        )}
      </div>
    </div>
  );
}
