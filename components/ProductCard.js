import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const rating = parseFloat(product.average_rating) || 0; // WooCommerce rating
  const maxStars = 5;

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
      {/* Product Image */}
      <Link href={`/product/${product.slug}`}>
        <div className="relative w-full h-64 cursor-pointer">
          <Image
            src={product.images[0]?.src || "/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover rounded-t-lg"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-4 flex-1 flex flex-col justify-between">
        <Link href={`/product/${product.slug}`}>
          <h2 className="text-lg font-semibold line-clamp-2 hover:text-gray-700">
            {product.name}
          </h2>
        </Link>

        {/* ⭐ Rating Stars */}
        <div className="flex items-center mt-1">
          {Array.from({ length: maxStars }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              fill={i < rating ? "gold" : "lightgray"}
              viewBox="0 0 24 24"
              stroke="none"
              className="w-5 h-5"
            >
              <path d="M12 .587l3.668 7.431L24 9.75l-6 5.847L19.336 24 12 19.896 4.664 24 6 15.597 0 9.75l8.332-1.732z" />
            </svg>
          ))}
          <span className="ml-2 text-sm text-gray-500">
            ({product.rating_count})
          </span>
        </div>

        {/* 💰 Price */}
        <p
          className="text-gray-800 font-medium mt-2"
          dangerouslySetInnerHTML={{ __html: product.price_html }}
        />
      </div>

      {/* Button */}
      <Link
        href={`/product/${product.slug}`}
        className="mt-4 inline-block px-4 py-2 bg-[#D4AF37] text-white text-sm rounded hover:bg-yellow-600 text-center"
      >
        View Product
      </Link>
    </div>
  );
}
