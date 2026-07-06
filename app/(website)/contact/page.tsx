import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact WHS Wholesalers Sdn. Bhd. for wholesale enquiries, product information, partnerships and export opportunities.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      <h1 className="text-4xl font-bold mb-2">
        Contact Us
      </h1>

      <p className="text-gray-600 mb-12">
        We'd love to hear from you. Feel free to contact us
        for product enquiries and business opportunities.
      </p>

      <div className="grid gap-8 md:grid-cols-2">

        <div className="space-y-6">

          <div>
            <h2 className="font-semibold text-lg">
              Phone
            </h2>

            <p className="text-gray-600">
              +604-554 1546
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg">
              WhatsApp
            </h2>

            <a
              href="https://wa.me/60124761545"
              target="_blank"
              className="text-green-600"
            >
              +6012-476 1545
            </a>
          </div>

          <div>
            <h2 className="font-semibold text-lg">
              Email
            </h2>

            <a
              href="mailto:whslong@yahoo.com"
              className="text-blue-600"
            >
              whslong@yahoo.com
            </a>
          </div>

          <div>
            <h2 className="font-semibold text-lg">
              Address
            </h2>

            <p className="text-gray-600">
              5777, Jalan Seladang 1,
              Taman Selamat,
              14000 Bukit Mertajam,
              Pulau Pinang
            </p>
          </div>

        </div>

        <div>

          <iframe
            src="https://maps.google.com/maps?q=5777%20Jalan%20Seladang%201%20Taman%20Selamat%20Bukit%20Mertajam&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="h-[300px] w-full rounded-xl border md:h-[400px]"
          />

        </div>

      </div>

    </main>
  );
}