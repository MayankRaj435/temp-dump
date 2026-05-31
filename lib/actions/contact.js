"use server";

import { createClient } from "@/lib/supabase/server";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContact(formData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { error: "Please check your details and try again." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_inquiries").insert(parsed.data);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/inquiries");
  return { success: true };
}
