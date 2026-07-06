"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Props = {
  id: string;
  active: boolean;
};

export default function CategoryStatusButton({
  id,
  active,
}: Props) {
  const supabase = createClient();
  const router = useRouter();

  async function handleClick() {
    const confirmed = confirm(
      active
        ? "Hide this category?"
        : "Restore this category?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("categories")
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
          ? "font-medium text-red-600 hover:text-red-700"
          : "font-medium text-green-600 hover:text-green-700"
      }
    >
      {active ? "Hide" : "Restore"}
    </button>
  );
}