import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {

  return {

    rules: {

      userAgent: "*",

      allow: "/",

    },

    sitemap:
      "https://whs-wholesaler.vercel.app/sitemap.xml",

  };

}