import Link from "next/link";
import { getSettings } from "@/lib/settings";
import Image from "next/image";

export default async function Hero() {

  const settings = await getSettings();

  return (

    <section
      className="
        relative
        overflow-hidden
        py-24
        md:py-36
      "
    >

      {/* Background Banner */}

      {settings?.hero_banner_url && (

        <Image
          src={settings.hero_banner_url}
          alt={`${settings.company_name} Wholesale Products`}
          fill
          priority
          sizes="100vw"
          className="
            absolute
            inset-0
            object-cover
          "
        />

      )}

      {/* Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-black/50
        "
      />

      {/* Content */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-6
          text-center
          text-white
        "
      >

        <h1
          className="
            mb-6
            text-4xl
            font-bold
            md:text-6xl
          "
        >

          Trusted Wholesale Supplier

        </h1>

        <p
          className="
            mx-auto
            mb-10
            max-w-3xl
            text-lg
            text-gray-200
            md:text-xl
          "
        >

          {settings?.company_name} supplies premium
          food, beverages and frozen products to
          retailers, distributors and business
          partners across Malaysia and international
          markets.

        </p>

        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:justify-center
          "
        >

          <Link
            href="/products"
            className="
              rounded-lg
              bg-white
              px-6
              py-3
              font-medium
              text-black
              transition
              hover:bg-gray-200
            "
          >
            Browse Products
          </Link>

          <Link
            href="/contact"
            className="
              rounded-lg
              border
              border-white
              px-6
              py-3
              text-white
              transition
              hover:bg-white
              hover:text-black
            "
          >
            Contact Us
          </Link>

        </div>

      </div>

    </section>

  );

}