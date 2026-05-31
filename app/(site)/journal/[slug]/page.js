import { createClient } from "@/lib/supabase/server";
import GoldFrame from "@/components/brand/GoldFrame";
import ScrollReveal from "@/components/layout/ScrollReveal";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("title, excerpt")
    .eq("slug", slug)
    .single();
  return { title: post?.title || "Journal" };
}

export default async function JournalPostPage({ params }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-24">
      <ScrollReveal>
        <Link
          href="/journal"
          className="text-sm uppercase tracking-wider text-gold hover:text-magenta"
        >
          ← Journal
        </Link>
      </ScrollReveal>
      <ScrollReveal delay={0.06}>
        <div>
          <h1 className="mt-6 font-display text-4xl text-magenta">{post.title}</h1>
          {post.excerpt && (
            <p className="mt-4 text-lg text-ink/70">{post.excerpt}</p>
          )}
        </div>
      </ScrollReveal>
      <ScrollReveal delay={0.12}>
        <GoldFrame className="mt-10">
          <div className="prose-usc">
            <ReactMarkdown>{post.body}</ReactMarkdown>
          </div>
        </GoldFrame>
      </ScrollReveal>
    </article>
  );
}
