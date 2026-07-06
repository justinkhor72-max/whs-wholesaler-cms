import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {

  const supabase = await createClient();

  const { count: productCount } =
    await supabase
      .from("products")
      .select("*", {
        count: "exact",
        head: true,
      });

  const { count: categoryCount } =
    await supabase
      .from("categories")
      .select("*", {
        count: "exact",
        head: true,
      });

  const { count: featuredCount } =
    await supabase
      .from("products")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("is_featured", true);

  const { count: hiddenCount } =
    await supabase
      .from("products")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("is_active", false);

  const { data: latestProducts } =
    await supabase
      .from("products")
      .select(`
        id,
        product_code,
        name,
        image_url
      `)
      .order("created_at", {
        ascending: false,
      })
      .limit(5);

  const { data: categorySummary } = 
    await supabase
      .from("categories")
      .select(`
        id,
        name,
        products(count)
      `)
      .eq("is_active", true);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (

    <div className="space-y-10">

      <div>

        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Welcome back, {user?.email?.split("@")[0]} 👋
        </p>

        <p>
          Manage your wholesale products and categories from one place.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Link href="/admin/products">
          <StatCard
            title="Products"
            value={productCount ?? 0}
            color="blue"
            clickable
          />
        </Link>

        <Link href="/admin/categories">
          <StatCard
            title="Categories"
            value={categoryCount ?? 0}
            color="green"
            clickable
          />
        </Link>

        <StatCard
          title="Featured"
          value={featuredCount ?? 0}
          color="yellow"
        />

        <StatCard
          title="Hidden"
          value={hiddenCount ?? 0}
          color="red"
        />

      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border bg-white p-6">

        <h2 className="mb-5 text-2xl font-bold">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">

          <Link
            href="/admin/products/new"
            className="rounded-lg bg-black px-5 py-3 text-white"
          >
            + Product
          </Link>

          <Link
            href="/admin/categories/new"
            className="rounded-lg bg-black px-5 py-3 text-white"
          >
            + Category
          </Link>

          <Link
            href="/"
            className="rounded-lg border px-5 py-3"
          >
            View Website
          </Link>

        </div>

      </div>

      {/* Recent Products */}

      <div className="rounded-xl border bg-white">

        <div className="border-b p-6">

          <h2 className="mt-2 text-2xl font-bold">
            Recent Products
          </h2>

        </div>

        <div>
          {latestProducts?.length === 0 ? (

            <div className="p-10 text-center">
              <p className="text-gray-500">
                No products yet.
              </p>

              <Link
                href="/admin/products/new"
                className="
                  mt-4
                  inline-block
                  rounded-lg
                  bg-black
                  px-5
                  py-3
                  text-white
                ">
                + Add First Product
              </Link>
            </div>

            ) : (

            latestProducts?.map((product) => (

              <div
                key={product.product_code}
                className="flex items-center justify-between border-b p-4"
              >

                <div className="flex items-center gap-4">

                  <img
                    src={product.image_url}
                    className="h-12 w-12 rounded border object-contain"
                  />

                  <div>

                    <div className="font-medium">
                      {product.name}
                    </div>

                    <div className="text-sm text-gray-500">
                      {product.product_code}
                    </div>

                  </div>

                </div>

                <Link href={`/admin/products/${product.id}/edit`}>
                  Edit
                </Link>

              </div>
            ))
            )}
        </div>

      </div>

      {/* Products by Category */}

      <div className="rounded-xl border bg-white">
        <div className="border-b p-6">
          <h2 className="text-2xl font-bold">
            Products by Category
          </h2>

        </div>

        <div className="space-y-5 p-6">
          {categorySummary?.map((category) => {
            const count =
              category.products?.[0]?.count ?? 0;

            return (
              <div key={category.id}>
                <div className="mb-2 flex justify-between">
                  <span className="font-medium">
                    {category.name}
                  </span>

                  <span className="text-gray-500">
                    {count}
                  </span>
                </div>

                <div className="h-3 rounded-full bg-gray-200">
                  <div
                    className="h-3 rounded-full bg-black"
                    style={{
                      width: `${Math.min(count * 15,100)}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hidden Products Warning */}
      {/* {(hiddenCount ?? 0) > 0 && (
        <div className=" rounded-xl border border-yellow-300 bg-yellow-50 p-5">
          <p className="font-semibold text-yellow-800">
            ⚠ {hiddenCount} hidden products
          </p>

          <p className="mt-1 text-sm text-yellow-700">
            These products are hidden from customers.
          </p>
        </div>
      )} */}

    </div>

  );

}

function StatCard({
  title,
  value,
  color,
  clickable = false,
}: {
  title: string;
  value: number;
  color: "blue" | "green" | "yellow" | "red";
  clickable?: boolean;
}) {

  const colors = {
    blue: "border-blue-500 hover:bg-blue-50",
    green: "border-green-500 hover:bg-green-50",
    yellow: "border-yellow-500 hover:bg-yellow-50",
    red: "border-red-500 hover:bg-red-50",
  };

  return (

    <div
      className={`
        rounded-xl
        border-l-4
        bg-white
        p-6
        shadow-sm
        ${clickable
          ? "cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:scale-[1.02]"
          : ""
        }
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
        hover:scale-[1.02]
        cursor-pointer
        ${colors[color]}
      `}
    >

      <p className="text-gray-500">
        {title}
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        {value}
      </h2>

      {clickable && (

        <p className="mt-4 text-sm text-gray-500">
          Manage →
        </p>

      )}

    </div>

  );
}