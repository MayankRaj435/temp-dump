import { createClient } from "@/lib/supabase/server";
import { getPublicStorageUrl } from "@/lib/auth";
import Image from "next/image";
import GalleryUploadForm from "@/components/admin/GalleryUploadForm";
import DeleteGalleryButton from "@/components/admin/DeleteGalleryButton";

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("gallery_items")
    .select("*")
    .order("sort_order");

  return (
    <div>
      <h1 className="font-display text-3xl text-magenta">Gallery</h1>
      <GalleryUploadForm className="mt-8" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(items || []).map((item) => (
          <div
            key={item.id}
            className="rounded-sm border border-gold/40 bg-white/60 overflow-hidden"
          >
            <div className="relative aspect-square">
              <Image
                src={getPublicStorageUrl(item.storage_path) || "/brand/logo.jpeg"}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-ink/50">
                {item.published ? "Published" : "Draft"}
              </p>
              <DeleteGalleryButton id={item.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
