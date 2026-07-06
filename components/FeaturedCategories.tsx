import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function FeaturedCategories() {

  const supabase = await createClient();

  const { data: categories, error } =
    await supabase
      .from("categories")
      .select("*")
      .eq("is_active", true);

  const { data: products } = await supabase
    .from("products")
    .select("category_id");

  return (
    <section className="bg-gray-50 py-16">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-2 text-3xl font-bold">
          Product Categories
        </h2>

        <p className="mb-8 text-gray-600">
          Explore our product categories.
        </p>

        <div className="grid gap-6 md:grid-cols-2">

          {categories?.map((category) => {

            const count =
              products?.filter(
                product =>
                  product.category_id === category.id
              ).length ?? 0;

            return (

              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="
                            overflow-hidden
                            rounded-2xl
                            border
                            bg-white
                            shadow-sm
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:shadow-lg
                          "
              >

                <div
                  className="
                    flex
                    h-40 md:h-52
                    items-center
                    justify-center
                    bg-gray-50
                    p-4
                  "
                >

                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="
                      max-h-full
                      max-w-full
                      object-contain
                    "
                  />

                </div>

                <div className="p-6">

                  <h3 className="text-2xl font-semibold">
                    {category.name}
                  </h3>

                  <p className="mt-3 text-gray-600">
                    {category.short_description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">

                    <span className="text-sm text-gray-500">
                      {count} Products
                    </span>

                    <span className="font-medium">
                      Explore →
                    </span>

                  </div>

                </div>

              </Link>

            );
          })}

        </div>

      </div>

    </section>
  );
}