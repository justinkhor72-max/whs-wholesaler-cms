import type { MetadataRoute } from "next";

import { createClient }
from "@/lib/supabase/server";

export default async function sitemap():
Promise<MetadataRoute.Sitemap> {

  const supabase =
    await createClient();

  const { data: products } =
    await supabase
      .from("products")
      .select("slug, updated_at")
      .eq("is_active", true);

  const baseUrl =
    "https://whs-wholesaler.vercel.app";

  const routes = [

    "",

    "/about",

    "/products",

    "/contact",

  ].map((route) => ({

    url: `${baseUrl}${route}`,

    lastModified:
      new Date(),

  }));

  const productRoutes =
    products?.map((product) => ({

      url:
        `${baseUrl}/products/${product.slug}`,

      lastModified:
        product.updated_at,

    })) ?? [];

  return [

    ...routes,

    ...productRoutes,

  ];

}