// components/CategoryCarousel.js
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    id: 1,
    name: "Haircare",
    slug: "haircare",
    image: "/categories/cat1.jpeg", // ✅ uses your /public/categories folder
  },
  {
    id: 2,
    name: "Skincare",
    slug: "skincare",
    image: "/categories/cat2.jpeg",
  },
  {
    id: 3,
    name: "Towels",
    slug: "towels",
    image: "/categories/cat3.jpeg",
  },
  {
    id: 4,
    name: "Bedding",
    slug: "bedding",
    image: "/categories/cat4.jpeg",
  },
];

export default function CategoryCarousel() {
  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/shop/${cat.slug}`}
            className="block group rounded-lg overflow-hidden shadow hover:shadow-lg transition"
          >
            <div className="relative w-full h-48">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-2 text-center font-semibold">{cat.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
