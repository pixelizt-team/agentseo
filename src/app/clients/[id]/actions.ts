"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { friendlyError } from "@/lib/errors";

export async function deleteUpload(uploadId: string, clientId: string) {
  const supabase = await createClient();
  const { data: upload, error } = await supabase
    .from("uploads")
    .select("file_path")
    .eq("id", uploadId)
    .single();
  if (error) return { error: friendlyError(error.message) };

  const { error: storageError } = await supabase.storage.from("client-uploads").remove([upload.file_path]);
  if (storageError) return { error: storageError.message };

  const { error: rowError } = await supabase.from("uploads").delete().eq("id", uploadId);
  if (rowError) return { error: friendlyError(rowError.message) };

  revalidatePath(`/clients/${clientId}`);
  return {};
}
