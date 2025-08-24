import Image from "next/image";

export default function DoubleBanner() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto px-4 my-12">
      {[1, 2].map((num) => (
        <div
          key={num}
          className="relative group overflow-hidden rounded-lg shadow-lg"
        >
          <Image
            src={`/images/promo${num}.png`} // promo1.png
            alt={`Promo ${num}`}
            width={600}
            height={400}
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Button overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
            <button className="px-6 py-3 bg-[#D4AF37] text-white font-semibold rounded shadow-lg">
              Purchase Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
