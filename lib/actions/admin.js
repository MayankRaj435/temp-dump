"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

async function requireAdminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") throw new Error("Unauthorized");
  return supabase;
}

export async function upsertSitePage(formData) {
  const supabase = await requireAdminClient();
  const id = formData.get("id");
  const payload = {
    slug: formData.get("slug"),
    title: formData.get("title"),
    body: formData.get("body"),
    published: formData.get("published") === "on",
    sort_order: parseInt(formData.get("sort_order") || "0", 10),
    updated_at: new Date().toISOString(),
  };

  const query = id
    ? supabase.from("site_pages").update(payload).eq("id", id)
    : supabase.from("site_pages").insert(payload);

  const { error } = await query;
  if (error) return { error: error.message };
  revalidatePath("/about");
  revalidatePath("/admin/pages");
  return { success: true };
}

export async function upsertPost(formData) {
  const supabase = await requireAdminClient();
  const id = formData.get("id");
  const payload = {
    slug: formData.get("slug"),
    title: formData.get("title"),
    excerpt: formData.get("excerpt"),
    body: formData.get("body"),
    cover_path: formData.get("cover_path") || null,
    published: formData.get("published") === "on",
    updated_at: new Date().toISOString(),
  };

  const query = id
    ? supabase.from("posts").update(payload).eq("id", id)
    : supabase.from("posts").insert(payload);

  const { error } = await query;
  if (error) return { error: error.message };
  revalidatePath("/journal");
  revalidatePath("/admin/journal");
  return { success: true };
}

export async function upsertGalleryItem(formData) {
  const supabase = await requireAdminClient();
  const id = formData.get("id");
  const file = formData.get("file");

  let storage_path = formData.get("storage_path");

  if (file && file.size > 0) {
    const ext = file.name.split(".").pop();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("gallery")
      .upload(path, file);

    if (uploadError) return { error: uploadError.message };
    storage_path = path;
  }

  if (!storage_path) return { error: "Image is required." };

  const payload = {
    title: formData.get("title"),
    caption: formData.get("caption"),
    storage_path,
    sort_order: parseInt(formData.get("sort_order") || "0", 10),
    published: formData.get("published") === "on",
  };

  const query = id
    ? supabase.from("gallery_items").update(payload).eq("id", id)
    : supabase.from("gallery_items").insert(payload);

  const { error } = await query;
  if (error) return { error: error.message };
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { success: true };
}

export async function deleteGalleryItem(id) {
  const supabase = await requireAdminClient();
  const { error } = await supabase.from("gallery_items").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/gallery");
  return { success: true };
}

export async function markInquiryRead(id) {
  const supabase = await requireAdminClient();
  const { error } = await supabase
    .from("contact_inquiries")
    .update({ read: true })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/inquiries");
  return { success: true };
}

export async function upsertService(formData) {
  const supabase = await requireAdminClient();
  const id = formData.get("id");
  const payload = {
    name: formData.get("name"),
    description: formData.get("description"),
    duration_mins: parseInt(formData.get("duration_mins") || "60", 10),
    active: formData.get("active") === "on",
    sort_order: parseInt(formData.get("sort_order") || "0", 10),
  };

  const query = id
    ? supabase.from("services").update(payload).eq("id", id)
    : supabase.from("services").insert(payload);

  const { error } = await query;
  if (error) return { error: error.message };
  revalidatePath("/book");
  return { success: true };
}
