import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {

  metadataBase: new URL("https://whs-wholesaler.vercel.app"),

  title: {
    default: "WHS Wholesalers | Malaysia Food & Beverage Wholesale Supplier",
    template: "%s | WHS Wholesalers",
  },

  description:
    "WHS Wholesalers Sdn. Bhd. is a trusted Malaysian wholesale supplier providing beverages, frozen food, grocery products and FMCG solutions for retailers, distributors and international partners.",

  keywords: [
    "Malaysia wholesaler",
    "Food wholesaler",
    "Beverage wholesaler",
    "Frozen food supplier",
    "Wholesale Malaysia",
    "FMCG distributor",
    "Bulk food supplier",
    "WHS Wholesalers",
  ],

  authors: [
    {
      name: "WHS Wholesalers Sdn. Bhd.",
    },
  ],

  creator: "WHS Wholesalers",

  publisher: "WHS Wholesalers",

  openGraph: {

    title:
      "WHS Wholesalers | Malaysia Food & Beverage Wholesale Supplier",

    description:
      "Supplying quality beverages, frozen food and grocery products to retailers, distributors and business partners.",

    url: "https://whs-wholesaler.vercel.app",

    siteName: "WHS Wholesalers",

    locale: "en_MY",

    type: "website",

    images: [

      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "WHS Wholesalers",
      },

    ],

  },

  twitter: {

    card: "summary_large_image",

    title:
      "WHS Wholesalers",

    description:
      "Malaysia Food & Beverage Wholesale Supplier",

    images: [
      "/twitter-image.png",
    ],

  },

  robots: {

    index: true,

    follow: true,

    googleBot: {

      index: true,

      follow: true,

      "max-image-preview": "large",

      "max-video-preview": -1,

      "max-snippet": -1,

    },

  },

};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}