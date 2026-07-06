import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import CategoryStatusButton from "@/components/admin/category/CategoryStatusButton";

export default async function CategoriesPage() {
  const supabase = await createClient();

  // Categories
  const { data: categories, error } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  // Active Products (for counting)
  const { data: products } = await supabase
    .from("products")
    .select("category_id")
    .eq("is_active", true);

  return (
    <main className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Categories
          </h1>

          <p className="mt-2 text-gray-500">
            Manage product categories.
          </p>

        </div>

        <Link
          href="/admin/categories/new"
          className="
            rounded-lg
            bg-black
            px-5
            py-3
            text-white
            transition
            hover:bg-gray-800
          "
        >
          + Add Category
        </Link>

      </div>

      {/* Empty */}

      {categories?.length === 0 && (

        <div className="rounded-xl border bg-white p-12 text-center">

          <h2 className="text-2xl font-semibold">
            No Categories
          </h2>

          <p className="mt-2 text-gray-500">
            Start by creating your first category.
          </p>

        </div>

      )}

      {/* Grid */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {categories?.map((category) => {

          const productCount =
            products?.filter(
              (item) =>
                item.category_id === category.id
            ).length ?? 0;

          return (

            <div
              key={category.id}
              className="
                overflow-hidden
                rounded-xl
                border
                bg-white
                shadow-sm
              "
            >

              {/* Image */}

              <div
                className="
                  flex
                  h-48
                  items-center
                  justify-center
                  bg-gray-50
                  p-6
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

              {/* Content */}

              <div className="space-y-4 p-6">

                <div>

                  <h2 className="text-2xl font-bold">

                    {category.name}

                  </h2>

                  <p className="mt-2 text-gray-500">

                    {category.short_description}

                  </p>

                </div>

                {/* Info */}

                <div className="flex items-center justify-between">

                  <span className="text-sm text-gray-500">

                    {productCount} Products

                  </span>

                  {category.is_active ? (

                    <span
                      className="
                        rounded-full
                        bg-green-100
                        px-3
                        py-1
                        text-sm
                        font-medium
                        text-green-700
                      "
                    >
                      Active
                    </span>

                  ) : (

                    <span
                      className="
                        rounded-full
                        bg-red-100
                        px-3
                        py-1
                        text-sm
                        font-medium
                        text-red-700
                      "
                    >
                      Hidden
                    </span>

                  )}

                </div>

                {/* Actions */}

                <div className="flex gap-4">

                  <Link
                    href={`/admin/categories/${category.id}/edit`}
                    className="
                      font-medium
                      text-blue-600
                    "
                  >
                    Edit
                  </Link>

                  <CategoryStatusButton
                    id={category.id}
                    active={category.is_active}
                  />

                </div>

              </div>

            </div>

          );

        })}

      </div>

    </main>
  );
}