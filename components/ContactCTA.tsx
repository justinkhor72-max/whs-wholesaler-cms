import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="bg-gray-100 py-16">

      <div className="mx-auto max-w-4xl px-6 text-center">

        <h2 className="mb-4 text-3xl font-bold">
          Looking for Wholesale Supply?
        </h2>

        <p className="mb-8 text-gray-600">
          Contact our team today for product enquiries,
          quotations and business opportunities.
        </p>

        <div className="flex justify-center gap-4">

          <a
            href="https://wa.me/60124761545"
            target="_blank"
            className="rounded-lg bg-green-600 px-6 py-3 text-white"
          >
            WhatsApp Us
          </a>

          <Link
            href="/contact"
            className="rounded-lg border px-6 py-3"
          >
            Contact Page
          </Link>

        </div>

      </div>

    </section>
  );
}