import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { logout } from "@/app/actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen md:flex">

      {/* Sidebar */}

      <aside className="w-full border-b bg-gray-900 p-6 text-white md:w-64 md:border-r md:border-b-0">

        <h2 className="mb-8 text-2xl font-bold">
          Maxsales Admin
        </h2>

        <nav className="flex flex-col gap-4">

          <Link href="/admin">
            Dashboard
          </Link>

          <Link href="/admin/products">
            Products
          </Link>

          <Link href="/admin/categories">
            Categories
          </Link>

          <Link href="/admin/settings">
            Settings
          </Link>

          <hr className="my-2 border-gray-700" />

          <Link href="/">
            View Website
          </Link>

          <form action={logout}>
            <button
              className="
                text-left
                text-red-400
              "
            >
              Logout
            </button>
          </form>

        </nav>

      </aside>

      {/* Content */}

      <main className="flex-1 p-8">
        {children}
      </main>

    </div>
  );
}