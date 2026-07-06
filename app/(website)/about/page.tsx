import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about WHS Wholesalers Sdn. Bhd., a trusted Malaysian food and beverage wholesale supplier.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      {/* Hero */}

      <section className="mb-16">

        <h1 className="text-4xl font-bold mb-4">
          About WHS Wholesalers Sdn. Bhd.
        </h1>

        <p className="text-lg text-gray-600 max-w-3xl">
          WHS Wholesalers Sdn. Bhd. is a trusted wholesale supplier
          based in Bukit Mertajam, Pulau Pinang. We are committed
          to providing quality products and reliable service to
          retailers, distributors, and business partners locally
          and internationally.
        </p>

      </section>

      {/* Company Overview */}

      <section className="mb-16">

        <h2 className="text-2xl font-semibold mb-4">
          Company Overview
        </h2>

        <p className="text-gray-600 leading-8">
          Our company focuses on supplying a wide range of products
          to meet the needs of businesses across different markets.
          Through strong supplier relationships and efficient
          distribution processes, we strive to deliver value,
          consistency, and dependable service to our customers.
        </p>

      </section>

      {/* Why Choose Us */}

      <section className="mb-16">

        <h2 className="text-2xl font-semibold mb-8">
          Why Choose Us
        </h2>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border p-6">
            <h3 className="font-semibold mb-3">
              Reliable Supply
            </h3>

            <p className="text-gray-600">
              Consistent product availability and dependable
              fulfillment for business customers.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h3 className="font-semibold mb-3">
              Quality Products
            </h3>

            <p className="text-gray-600">
              Carefully sourced products that meet customer
              expectations and market requirements.
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h3 className="font-semibold mb-3">
              Responsive Service
            </h3>

            <p className="text-gray-600">
              Quick response to enquiries and dedicated customer
              support.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="rounded-2xl bg-gray-100 p-8 text-center md:p-10">

        <h2 className="text-3xl font-bold mb-4">
          Looking for Wholesale Supply?
        </h2>

        <p className="text-gray-600 mb-6">
          Contact our team today to discuss your business needs.
        </p>

        <Link
          href="/contact"
          className="inline-block rounded-lg bg-black px-6 py-3 text-white"
        >
          Contact Us
        </Link>

      </section>

    </main>
  );
}