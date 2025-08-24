import Image from "next/image";

export default function HalfBanner() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center max-w-7xl mx-auto px-4 my-12">
      {/* Left Side: Image with + hover */}
      <div className="relative group">
        <Image
          src="/images/halfbanner.png" // halfbanner
          alt="Half Banner"
          width={600}
          height={400}
          className="rounded-lg shadow-lg object-cover"
        />
        {/* + icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/40">
          <button className="text-5xl text-white font-bold">+</button>
        </div>
      </div>

      {/* Right Side: Text */}
      <div className="flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-4">New Collection</h2>
        <p className="text-gray-600 mb-6">
          Discover our latest arrivals and shop exclusive styles.
        </p>
        <button className="px-6 py-3 bg-[#D4AF37] text-white font-semibold rounded hover:bg-yellow-600 transition">
          View All Products
        </button>
      </div>
    </div>
  );
}
