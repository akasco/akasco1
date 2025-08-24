// components/PromoBanner.js
import Image from "next/image";

export default function PromoBanner() {
  return (
    <section className="flex flex-col md:flex-row items-center max-w-7xl mx-auto py-16 px-6 gap-8">
      {/* Left Image with hover "+" */}
      <div className="relative w-full md:w-1/2 group">
        <Image
          src="/images/promo-promo1.png" // replace later
          alt="Promo Banner"
          width={600}
          height={400}
          className="rounded-lg object-cover w-full h-[400px]"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
          <button className="bg-white text-black px-4 py-2 rounded shadow hover:bg-gray-200">
            + Add to Cart
          </button>
        </div>
      </div>

      {/* Right Text */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl font-bold mb-4">Discover Our New Collection</h2>
        <p className="text-gray-600 mb-6">
          Explore the latest arrivals and handpicked favorites. Upgrade your
          style with our curated selections today.
        </p>
        <a
          href="/shop"
          className="inline-block bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
        >
          View All Products
        </a>
      </div>
    </section>
  );
}
