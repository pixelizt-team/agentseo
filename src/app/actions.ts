"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { friendlyError } from "@/lib/errors";

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export type FormState = { error?: string };

function clean(value: FormDataEntryValue | null) {
  const text = String(value ?? "").trim();
  return text === "" ? null : text;
}

export async function createClientRecord(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = clean(formData.get("name"));
  if (!name) return { error: "Please enter the client name." };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("clients")
    .insert({
      name,
      site_url: clean(formData.get("site_url")),
      repo: clean(formData.get("repo")),
      gbp_url: clean(formData.get("gbp_url")),
    })
    .select("id")
    .single();

  if (error) return { error: friendlyError(error.message) };
  revalidatePath("/");
  redirect(`/clients/${data.id}`);
}
