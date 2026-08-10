import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getSettings } from "@/lib/settings";
import { productSchema } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {

  const { slug } = await params;

  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (!product) {

    return {
      title: "Product Not Found",
    };

  }

  return {

    title: product.name,

    description:
      product.description,

    openGraph: {

      title: product.name,

      description:
        product.description,

      images: [

        {
          url: product.image_url,
        },

      ],

    },

    twitter: {

      card: "summary_large_image",

      title: product.name,

      description:
        product.description,

      images: [
        product.image_url,
      ],

    },

  };

}

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const supabase = await createClient();

  const settings = await getSettings();

  const { data: product } = await supabase
    .from("products")
    .select(`
      *,
      categories(name)
    `)
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (!product) {
    notFound();
  }

  const schema = productSchema({
    name: product.name,
    description: product.description,
    image_url: product.image_url,
    product_code: product.product_code,
    packaging: product.packaging,
    slug: product.slug,
    category: product.categories?.name,
  });

  return (
    <>
      <main className="mx-auto max-w-6xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-2">

          {/* Product Image */}

          <div
            className="
              flex
              items-center
              justify-center
              rounded-2xl
              border
              p-6
            "
          >
            <Image
              src={product.image_url}
              alt={product.name}
              width={600}
              height={600}
              priority
              className="
                max-h-[500px]
                object-contain
              "
            />
          </div>

          {/* Product Info */}

          <div>

            <h1 className="mb-4 text-3xl font-bold md:text-4xl">
              {product.name}
            </h1>

            <div className="mb-6 space-y-2">

              <p>
                <span className="font-semibold">
                  Product Code:
                </span>{" "}
                {product.product_code}
              </p>

              <p>
                <span className="font-semibold">
                  Packaging:
                </span>{" "}
                {product.packaging}
              </p>

            </div>

            <p className="mb-8 text-gray-600">
              {product.description}
            </p>

            {/* Inquiry Buttons */}

            <div className="flex flex-col gap-4 sm:flex-row">

              <a
                href={`https://wa.me/${settings?.whatsapp ?? ""}?text=Hi, I am interested in ${product.name} (${product.product_code})`}
                target="_blank"
                className="rounded-lg bg-green-600 px-6 py-3 text-white"
              >
                WhatsApp Inquiry
              </a>

              <a
                href={`mailto:${settings?.email ?? ""}?subject=Product Inquiry - ${product.name}&body=Hello,%0D%0A%0D%0AI am interested in the following product:%0D%0A%0D%0AProduct: ${product.name}%0D%0AProduct Code: ${product.product_code}%0D%0A%0D%0APlease provide more information.%0D%0A`}
                className="rounded-lg border px-6 py-3"
              >
                Email Inquiry
              </a>

            </div>

            {/* CTA Box */}

            <div className="mt-10 rounded-2xl bg-gray-100 p-6">

              <h3 className="mb-2 text-lg font-semibold">
                Need Bulk Pricing?
              </h3>

              <p className="text-gray-600">
                Contact our sales team for wholesale pricing,
                product availability and export enquiries.
              </p>

            </div>

          </div>

        </div>

      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
    </>
  );
}