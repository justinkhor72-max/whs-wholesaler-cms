export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",

    name: "MAXSALES F&B SDN BHD",

    url: "https://maxsales.com.my",

    logo: "https://maxsales.com.my/logo.png",

    email: "khorhungleng@gmail.com",

    telephone: "+60124761545",

    address: {
      "@type": "PostalAddress",

      streetAddress:
        "14, Lorong Impian 3, Taman Impian",

      addressLocality:
        "Bukit Mertajam",

      addressRegion:
        "Penang",

      postalCode:
        "14000",

      addressCountry:
        "MY",
    },

    sameAs: [],
  };
}

export function localBusinessSchema() {
  return {

    "@context":"https://schema.org",

    "@type":"WholesaleStore",

    name:"MAXSALES F&B SDN BHD",

    url:"https://maxsales.com.my",

    image:"https://maxsales.com.my/opengraph-image.png",

    telephone:"+60124761545",

    email:"khorhungleng@gmail.com",

    address:{
      "@type":"PostalAddress",

      streetAddress:
        "14, Lorong Impian 3, Taman Impian",

      addressLocality:
        "Bukit Mertajam",

      addressRegion:
        "Penang",

      postalCode:
        "14000",

      addressCountry:
        "MY",
    }
  };
}

export function productSchema(product: {
  name: string;
  description: string | null;
  image_url: string;
  product_code: string;
  packaging: string | null;
  slug: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",

    name: product.name,

    description: product.description ?? "",

    image: [
      product.image_url,
    ],

    sku: product.product_code,

    category:
      product.category ?? "Wholesale Product",

    url: `https://maxsales.com.my/products/${product.slug}`,

    additionalProperty: product.packaging
      ? [
          {
            "@type": "PropertyValue",
            name: "Packaging",
            value: product.packaging,
          },
        ]
      : [],

    offers: {
      "@type": "Offer",

      seller: {
        "@type": "Organization",

        name: "MAXSALES F&B SDN BHD",
      },
    },
  };
}