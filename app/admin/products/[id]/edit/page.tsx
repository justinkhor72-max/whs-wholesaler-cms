import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import EditProductForm from "@/components/admin/product/EditProductForm";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {

  const { id } = await params;

  const supabase = await createClient();

  const { data: product } =
    await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

  if (!product) {
    notFound();
  }

  return (

    <div>

      <h1 className="mb-8 text-4xl font-bold">
        Edit Product
      </h1>

      <EditProductForm
        product={product}
      />

    </div>

  );
}