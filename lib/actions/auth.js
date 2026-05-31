"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function signUp(formData) {
  const supabase = await createClient();
  const email = formData.get("email");
  const password = formData.get("password");
  const fullName = formData.get("fullName");

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  });

  if (error) return { error: error.message };

  redirect("/login?message=Check your email to confirm your account");
}

export async function signIn(formData) {
  const supabase = await createClient();
  const email = formData.get("email");
  const password = formData.get("password");
  const redirectTo = formData.get("redirect") || "/account";

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  redirect(redirectTo);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
