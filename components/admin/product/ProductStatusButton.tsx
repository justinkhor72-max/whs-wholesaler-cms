"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function ProductStatusButton({
  id,
  active,
}: {
  id: string;
  active: boolean;
}) {

  const router = useRouter();

  const supabase = createClient();

  async function handleClick() {

    const confirmed = confirm(
      active
        ? "Hide this product?"
        : "Restore this product?"
    );

    if (!confirmed) return;

    const { error } =
      await supabase
        .from("products")
        .update({
          is_active: !active,
        })
        .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    router.refresh();
  }

  return (

    <button
      onClick={handleClick}
      className={
        active
          ? "text-red-600"
          : "text-green-600"
      }
    >
      {active
        ? "Hide"
        : "Restore"}
    </button>

  );
}