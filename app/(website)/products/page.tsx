import { createClient } from "@/lib/supabase/server";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our range of beverages, frozen food, grocery products and wholesale supplies available for retailers and distributors.",
};

type Props = {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
  }>;
};

export default async function ProductsPage({
  searchParams,
}: Props) {
  const { category, search, sort } =
    await searchParams;

  const supabase = await createClient();

  // Get Categories

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("name");

  // Find selected category

  let categoryId = null;

  if (category) {
    const { data: selectedCategory } =
      await supabase
        .from("categories")
        .select("id")
        .eq("slug", category)
        .eq("is_active", true)
        .single();

    categoryId = selectedCategory?.id;
  }

  // Product Query

  let query = supabase
  .from("products")
  .select(`
    *,
    categories!products_category_id_fkey!inner(*)
  `)
  .eq("is_active", true)
  .eq("categories.is_active", true);

  // Category Filter

  if (categoryId) {
    query = query.eq(
      "category_id",
      categoryId
    );
  }

  // Search

  if (search) {
    query = query.ilike(
      "name",
      `%${search}%`
    );
  }

  // Sort

  if (sort === "name-asc") {
    query = query.order("name");
  }

  if (sort === "name-desc") {
    query = query.order(
      "name",
      { ascending: false }
    );
  }

  if (sort === "newest") {
    query = query.order(
      "created_at",
      { ascending: false }
    );
  }

  const { data: products } =
    await query;

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      {/* Header */}

      <h1 className="mb-2 text-3xl font-bold md:text-4xl">
        Our Products
      </h1>

      <p className="mb-4 text-gray-600">
        Browse our wholesale product catalogue.
      </p>

      {search && (
        <p className="mb-6 text-sm text-gray-500">
          Search results for:
          <span className="font-medium">
            {" "} {search}
          </span>
        </p>
      )}

      {/* Search + Sort */}

      <form
        action="/products"
        className="
          mb-8
          flex
          flex-col
          gap-4
          md:flex-row
        "
      >
        {category && (
          <input
            type="hidden"
            name="category"
            value={category}
          />
        )}

        <input
          type="text"
          name="search"
          defaultValue={search}
          placeholder="Search products..."
          className="
            flex-1
            rounded-lg
            border
            px-4
            py-3
          "
        />

        <select
          name="sort"
          defaultValue={sort}
          className="
            rounded-lg
            border
            px-4
            py-3
          "
        >
          <option value="">
            Sort By
          </option>

          <option value="newest">
            Newest
          </option>

          <option value="name-asc">
            Name A-Z
          </option>

          <option value="name-desc">
            Name Z-A
          </option>

        </select>

        <button
          type="submit"
          className="
          rounded-lg
          bg-black
          px-6
          py-3
          text-white
        "
        >
          Search
        </button>

      </form>

      {/* Category Filter */}

      <div className="mb-10 flex flex-wrap gap-3">

        <Link
          href="/products"
          className={`rounded-lg border px-4 py-2 ${
            !category
              ? "bg-black text-white"
              : ""
          }`}
        >
          All
        </Link>

        {categories?.map((item) => (

          <Link
            key={item.id}
            href={`/products?category=${item.slug}`}
            className={`rounded-lg border px-4 py-2 ${
              category === item.slug
                ? "bg-black text-white"
                : ""
            }`}
          >
            {item.name}
          </Link>

        ))}

      </div>

      {/* Product Count */}

      <p className="mb-6 text-sm text-gray-500">
        {products?.length ?? 0} products found
      </p>

      {/* Products */}

      {products && products.length > 0 ? (

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      ) : (

        <div className="py-20 text-center">

          <h2 className="text-2xl font-semibold">
            No products found
          </h2>

          <p className="mt-2 text-gray-500">
            Try another keyword or category.
          </p>

        </div>

      )}

    </main>
  );
}