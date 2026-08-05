import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  organizationSchema,
  localBusinessSchema,
} from "@/lib/schema";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {

  metadataBase: new URL("https://www.maxsales.com.my/"),

  title: {
    default: "MAXSALES F&B SDN BHD | Malaysia Food & Beverage Wholesale Supplier",
    template: "%s | MAXSALES F&B SDN BHD",
  },

  description:
    "MAXSALES F&B SDN BHD is a trusted Malaysian wholesale supplier of food, beverages, snacks, household, and personal care products, serving retailers and business partners nationwide.",

  keywords: [
    "MAXSALES F&B SDN BHD",
    "Malaysia wholesale supplier",
    "Malaysia food wholesaler",
    "Malaysia beverage wholesaler",
    "Frozen food supplier Malaysia",
    "Snack wholesaler Malaysia",
    "Household products wholesaler",
    "Personal care wholesaler",
    "FMCG distributor Malaysia",
    "Food and beverage distributor",
    "Bulk food supplier",
    "Wholesale products Malaysia",
  ],

  authors: [
    {
      name: "MAXSALES F&B SDN BHD",
    },
  ],

  creator: "Justin Khor",

  publisher: "MAXSALES F&B SDN BHD",

  openGraph: {

    title:
      "MAXSALES F&B SDN BHD",

    description:
      "Trusted Malaysian wholesale supplier of food, beverages, snacks, household and personal care products.",

    url: "https://www.maxsales.com.my/",

    siteName: "MAXSALES F&B SDN BHD",

    locale: "en_MY",

    type: "website",

    images: [

      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "MAXSALES F&B SDN BHD",
      },

    ],

  },

  twitter: {

    card: "summary_large_image",

    title:
      "MAXSALES F&B SDN BHD",

    description:
      "Trusted Malaysian wholesale supplier.",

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
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              organizationSchema()
            ),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              localBusinessSchema()
            ),
          }}
        />
      </body>
    </html>
  );
}