import Link from "next/link";

export default function ProductCard({
  product,
}: {
  product: any;
}) {
  return (

    <Link href={`/products/${product.slug}`}>

      <div
        className="
          overflow-hidden
          rounded-xl
          border
          bg-white
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-lg
        "
      >

        <div
          className="
            flex
            h-56
            items-center
            justify-center
            bg-white
            p-4
          "
        >

          <img
            src={product.image_url}
            alt={product.name}
            className="
              max-h-full
              max-w-full
              object-contain
            "
          />

        </div>

        <div className="p-4">

          <h3 className="text-xl font-semibold">
            {product.name}
          </h3>

          <p className="mt-3 text-gray-600">
            {product.description}
          </p>

          <p className="mt-4 font-medium">
            View Details →
          </p>

        </div>

      </div>

    </Link>

  );
}