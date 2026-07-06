import { createClient } from "@/lib/supabase/server";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {

  const supabase = await createClient();

  const { data: products } =
    await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .eq("is_featured", true)
      .limit(6);

  return (
    <section className="py-16">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-2 text-3xl font-bold">
          Featured Products
        </h2>

        <p className="mb-8 text-gray-600">
          Explore our latest and most popular products.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {products?.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      </div>

    </section>
  );
}