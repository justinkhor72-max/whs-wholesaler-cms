import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact MAXSALES F&B SDN BHD for wholesale enquiries, product information, partnerships and export opportunities.",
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
              +6012-476 1545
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
              href="mailto:khorhungleng@gmail.com"
              className="text-blue-600"
            >
              khorhungleng@gmail.com
            </a>
          </div>

          <div>
            <h2 className="font-semibold text-lg">
              Address
            </h2>

            <p className="text-gray-600">
              14, Lorong Impian 3,
              Taman Impian,
              14000 Bukit Mertajam,
              Pulau Pinang
            </p>
          </div>

        </div>

        <div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!4v1785394373478!6m8!1m7!1sgseJWLVKxbqvyyYyhgmzlg!2m2!1d5.316054251245033!2d100.479321423868!3f14.772873563218386!4f-0.6149425287356394!5f0.4000000000000002"
            className="h-[300px] w-full rounded-xl border md:h-[400px]"
          />

        </div>

      </div>

    </main>
  );
}