"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function DeleteButton({
  id,
}: {
  id: string;
}) {

  const router = useRouter();

  const supabase =
    createClient();

  async function handleDelete() {

    const confirmed =
      confirm(
        "Delete this product?"
      );

    if (!confirmed) return;

    const { error } =
      await supabase
        .from("products")
        .update({is_active: false,})
        .eq("id", id)

    if (error) {
      alert(error.message);
      return;
    }

    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      className="
        text-red-600
        hover:text-red-700
      "
    >
      Delete
    </button>
  );
}