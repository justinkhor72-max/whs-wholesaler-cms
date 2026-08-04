import Link from "next/link";
import { getSettings } from "@/lib/settings";

export default async function Navbar() {

  const settings = await getSettings();

  return (

    <nav className="border-b bg-white">

      <div
        className="
          mx-auto
          flex
          max-w-7xl
          flex-col
          gap-4
          px-6
          py-4
          md:flex-row
          md:items-center
          md:justify-between
        "
      >

        <Link
          href="/"
          className="flex items-center gap-3"
        >

          {settings?.logo_url && (

            <img
              src={settings.logo_url}
              alt={settings.company_name}
              className="
              h-14
              w-auto
              object-contain
              "
            />

          )}

          <span className="text-2xl font-bold">

            {settings?.company_name ||
              "Maxsales F&B Sdn Bhd"}

          </span>

        </Link>

        <div
          className="
            flex
            flex-wrap
            gap-4
            text-sm
            md:text-base
          "
        >

          <Link href="/">
            Home
          </Link>

          <Link href="/about">
            About
          </Link>

          <Link href="/products">
            Products
          </Link>

          <Link href="/contact">
            Contact
          </Link>

        </div>

      </div>

    </nav>

  );

}