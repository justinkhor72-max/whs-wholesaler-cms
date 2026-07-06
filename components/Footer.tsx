import Link from "next/link";
import CurrentYear from "./CurrentYear";
import { getSettings } from "@/lib/settings";

export default async function Footer() {

  const settings = await getSettings();

  return (

    <footer className="border-t bg-gray-50">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Company */}

          <div>

            <h3 className="text-xl font-bold">

              {settings?.company_name}

            </h3>

            <p className="mt-3 text-sm text-gray-600">

              Trusted wholesale supplier serving local
              and international markets.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h4 className="mb-3 font-semibold">
              Quick Links
            </h4>

            <div className="flex flex-col gap-2 text-gray-600">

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

          {/* Contact */}

          <div>

            <h4 className="mb-3 font-semibold">
              Contact Information
            </h4>

            <div className="space-y-2 text-sm text-gray-600">

              <p>

                📞 {settings?.phone}

              </p>

              <p>

                💬 {settings?.whatsapp}

              </p>

              <p>

                ✉ {settings?.email}

              </p>

              <p className="whitespace-pre-line">

                📍 {settings?.address}

              </p>

            </div>

          </div>

        </div>

        {/* Social */}

        {(settings?.facebook ||
          settings?.instagram) && (

          <div className="mt-10 border-t pt-6">

            <div className="flex justify-center gap-6">

              {settings.facebook && (

                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black"
                >
                  Facebook
                </a>

              )}

              {settings.instagram && (

                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black"
                >
                  Instagram
                </a>

              )}

            </div>

          </div>

        )}

        {/* Copyright */}

        <div className="mt-8 border-t pt-6 text-center text-sm text-gray-500">

          © <CurrentYear /> {settings?.company_name}

        </div>

      </div>

    </footer>

  );

}