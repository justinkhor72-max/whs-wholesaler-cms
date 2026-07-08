import { createClient } from "@/lib/supabase/server";

export async function getSettings() {

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .maybeSingle();

  if (error) {
    console.error(error);
    return null;
  }

  if (!data) {
    console.warn("Settings record not found.");
    return null;
  }

  return data;

}