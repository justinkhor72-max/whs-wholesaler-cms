import { getSettings } from "@/lib/settings";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact MAXSALES F&B SDN BHD for wholesale enquiries, product information, partnerships and export opportunities.",
};

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">

      <h1 className="mb-2 text-4xl font-bold">
        Contact Us
      </h1>

      <p className="mb-12 text-gray-600">
        We'd love to hear from you. Feel free to contact us
        for product enquiries and business opportunities.
      </p>

      <div className="grid gap-8 md:grid-cols-2">

        {/* Contact Information */}

        <div className="space-y-6">

          <div>
            <h2 className="text-lg font-semibold">
              Phone
            </h2>

            <p className="text-gray-600">
              {settings?.phone}
            </p>
          </div>

          {/* WhatsApp */}

          <div>
            <h2 className="text-lg font-semibold">
              WhatsApp
            </h2>

            <a
              href={`https://wa.me/${settings?.whatsapp ?? ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:underline"
            >
              {settings?.whatsapp}
            </a>
          </div>

          {/* WeChat */}

          <div>
            <h2 className="text-lg font-semibold">
              WeChat
            </h2>

            <p className="mb-3 text-gray-600">
              Scan the QR code below to add us on WeChat.
            </p>

            <div className="w-fit rounded-xl border bg-white p-3">
              <Image
                src="/images/wechat-qr.png"
                alt="MAXSALES F&B SDN BHD WeChat QR Code"
                width={220}
                height={220}
                className="rounded-lg"
              />
            </div>

            <p className="mt-3 text-sm text-gray-500">
              Scan to add us as a friend.
            </p>
          </div>

          {/* Email */}

          <div>
            <h2 className="text-lg font-semibold">
              Email
            </h2>

            <a
              href={`mailto:${settings?.email ?? ""}`}
              className="text-blue-600 hover:underline"
            >
              {settings?.email}
            </a>
          </div>

          {/* Address */}

          <div>
            <h2 className="text-lg font-semibold">
              Address
            </h2>

            <p className="text-gray-600">
              {settings?.address}
            </p>
          </div>

        </div>

        {/* Google Maps */}

        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!4v1785394373478!6m8!1m7!1sgseJWLVKxbqvyyYyhgmzlg!2m2!1d5.316054251245033!2d100.479321423868!3f14.772873563218386!4f-0.6149425287356394!5f0.4000000000000002"
            className="h-[300px] w-full rounded-xl border md:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="MAXSALES F&B SDN BHD location"
          />
        </div>

      </div>

    </main>
  );
}