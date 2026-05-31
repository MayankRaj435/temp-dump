import { createClient } from "@/lib/supabase/server";
import { getPublicStorageUrl } from "@/lib/auth";
import ScrollReveal from "@/components/layout/ScrollReveal";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata = {
  title: "Gallery",
};

export default async function GalleryPage() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("published", true)
    .order("sort_order");

  const gallery =
    items?.map((item) => ({
      ...item,
      url: getPublicStorageUrl(item.storage_path),
    })) || [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <ScrollReveal>
        <h1 className="font-display text-4xl text-magenta md:text-5xl">
          Gallery
        </h1>
        <p className="mt-4 max-w-xl text-ink/70">
          A curated collection from the USC U4 atelier — each piece a celebration
          of craft and colour.
        </p>
      </ScrollReveal>
      <div className="mt-12">
        {gallery.length > 0 ? (
          <GalleryGrid items={gallery} />
        ) : (
          <p className="text-center text-ink/50">
            Gallery coming soon. Check back after our first collection launch.
          </p>
        )}
      </div>
    </div>
  );
}
