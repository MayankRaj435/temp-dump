"use server";

import { createClient } from "@/lib/supabase/server";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const schema = z.object({
  serviceId: z.string().uuid(),
  startsAt: z.string().datetime(),
  notes: z.string().optional(),
});

export async function createBooking(formData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Please sign in to book." };
  }

  const parsed = schema.safeParse({
    serviceId: formData.get("serviceId"),
    startsAt: formData.get("startsAt"),
    notes: formData.get("notes") || undefined,
  });

  if (!parsed.success) {
    return { error: "Invalid booking details." };
  }

  const startsAt = new Date(parsed.data.startsAt);
  if (startsAt < new Date()) {
    return { error: "Please select a future date and time." };
  }

  const { data: conflicts } = await supabase
    .from("bookings")
    .select("id")
    .eq("starts_at", parsed.data.startsAt)
    .neq("status", "cancelled");

  if (conflicts?.length) {
    return { error: "This time slot is already taken." };
  }

  const { error } = await supabase.from("bookings").insert({
    user_id: user.id,
    service_id: parsed.data.serviceId,
    starts_at: parsed.data.startsAt,
    notes: parsed.data.notes || null,
    status: "pending",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/account");
  revalidatePath("/admin/bookings");
  return { success: true };
}

export async function cancelBooking(bookingId) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated." };

  const { error } = await supabase
    .from("bookings")
    .update({ status: "cancelled" })
    .eq("id", bookingId)
    .eq("user_id", user.id)
    .eq("status", "pending");

  if (error) return { error: error.message };

  revalidatePath("/account");
  return { success: true };
}

export async function updateBookingStatus(bookingId, status) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", bookingId);

  if (error) return { error: error.message };

  revalidatePath("/admin/bookings");
  return { success: true };
}
