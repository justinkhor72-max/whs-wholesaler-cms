import { notFound } from "next/navigation";

import CategoryForm from "@/components/admin/category/CategoryForm";

import { createClient } from "@/lib/supabase/server";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditCategoryPage({
  params,
}: Props) {

  const { id } = await params;

  const supabase = await createClient();

  const { data: category } =
    await supabase
      .from("categories")
      .select("*")
      .eq("id", id)
      .single();

  if (!category) {
    notFound();
  }

  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-3xl font-bold">
          Edit Category
        </h1>

        <p className="text-gray-500">
          Update category information.
        </p>

      </div>

      <CategoryForm
        category={category}
      />

    </div>

  );

}