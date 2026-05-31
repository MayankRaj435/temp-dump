import GoldFrame from "@/components/brand/GoldFrame";
import ScrollReveal from "@/components/layout/ScrollReveal";
import BookForm from "@/components/book/BookForm";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth";

export const metadata = {
  title: "Book",
};

export default async function BookPage() {
  const supabase = await createClient();
  const user = await getUser();
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("active", true)
    .order("sort_order");

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 md:px-6 md:py-24">
      <ScrollReveal>
        <h1 className="font-display text-4xl text-magenta md:text-5xl">
          Book a Session
        </h1>
        <p className="mt-4 text-ink/70">
          Reserve a consultation, fitting, or atelier visit. We will confirm your
          appointment shortly.
        </p>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <GoldFrame className="mt-10">
          <BookForm services={services || []} isLoggedIn={!!user} />
        </GoldFrame>
      </ScrollReveal>
    </div>
  );
}
