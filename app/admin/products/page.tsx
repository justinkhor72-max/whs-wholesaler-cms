import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ProductStatusButton from "@/components/admin/product/ProductStatusButton";

type Props = {searchParams: Promise<{
    search?: string;
    status?: string;
    category?: string;
  }>;
};

export default async function AdminProductsPage({searchParams}: Props) {

  const supabase = await createClient();

  const {search, status, category,} = await searchParams;

  const { data: categories } = await supabase
  .from("categories")
  .select("id, name")
  .eq("is_active", true)
  .order("name");

  let query = supabase
    .from("products")
    .select(`
        *,
        categories(name)
      `)
  
  if (search) {
    query = query.or(
    `name.ilike.%${search}%,product_code.ilike.%${search}%`
  );
  }
  
  if (status === "active") {
    query = query.eq(
      "is_active",
      true
    );
  }

  if (status === "hidden") {
    query = query.eq(
      "is_active",
      false
    );
  }

  if (category) {
    query = query.eq(
      "category_id",
      category
    );
  }

  const {data: products} = await query.order("product_code");

  return (

    <div>

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Products
          </h1>

          <p className="text-gray-500">
            Manage products.
          </p>

        </div>

        <Link
          href="/admin/products/new"
          className="
            rounded-lg
            bg-black
            px-5
            py-3
            text-white
          "
        >
          + Add Product
        </Link>

      </div>

      <div className="mb-8">

        <form action="/admin/products" className="flex flex-wrap gap-3">
          <input name="search" 
            defaultValue={search} 
            placeholder="🔍 Search by product name or code..."
            className="flex-1 min-w-[260px] rounded-lg border p-3"
          />
        
          <select name="status" defaultValue={status} className="w-44 rounded-lg border p-3">

            <option value="">
              All Status
            </option>

            <option value="active">
              Active
            </option>

            <option value="hidden">
              Hidden
            </option>

          </select>

          <select name="category" defaultValue={category} className="w-52 rounded-lg border p-3">

            <option value="">
              All Categories
            </option>

            {categories?.map((item) => (

              <option
                key={item.id}
                value={item.id}
              >
                {item.name}
              </option>

            ))}

          </select>

          <button
            className="
              rounded-lg
              bg-black
              px-6
              text-white
              "
          >
          Apply
          </button>

          <Link
            href="/admin/products"
            className="
              rounded-lg
              border
              px-6
              py-3
              "
          >
            Reset
          </Link>
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                Code
              </th>

              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                Category
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>
            {products?.length === 0 && (
              <tr>
                <td
                colSpan={5}
                className="p-10 text-center text-gray-500"
                >
                No products found.
                </td>
              </tr>
            )}

            {products?.map((product) => (

              <tr
                key={product.id}
                className="border-t"
              >

                <td className="p-4">
                  {product.product_code}
                </td>

                <td className="p-4">

                  <div className="flex items-center gap-4">

                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="
                        h-14
                        w-14
                        rounded
                        border
                        object-contain
                      "
                    />

                    <div>

                      <div className="font-medium">
                        {product.name}
                      </div>

                      <div className="text-sm text-gray-500">
                        {product.slug}
                      </div>

                    </div>

                  </div>

                </td>

                <td className="p-4">
                  {product.categories?.name}
                </td>

                <td className="p-4">

                  {product.is_active ? (

                    <span className="text-green-600 font-medium">
                      ● Active
                    </span>

                  ) : (

                    <span className="text-red-600 font-medium">
                      ● Hidden
                    </span>

                  )}

                </td>

                <td className="p-4">

                  <div className="flex gap-4">

                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="text-blue-600"
                    >
                      Edit
                    </Link>

                    <ProductStatusButton
                      id={product.id}
                      active={product.is_active}
                    />

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}