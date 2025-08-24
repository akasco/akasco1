// components/Testimonials.js
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Emily Johnson",
      text: "Akasco always delivers quickly and the products are top quality. Love shopping here!",
      avatar: "/images/avatar1.jpg",
    },
    {
      id: 2,
      name: "Michael Lee",
      text: "Excellent service, fast delivery, and great prices. Highly recommend!",
      avatar: "/images/avatar2.jpg",
    },
    {
      id: 3,
      name: "Sophia Martinez",
      text: "I’ve bought home and beauty products, always satisfied. 5 stars!",
      avatar: "/images/avatar3.jpg",
    },
  ];

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Title */}
        <h2 className="text-3xl font-bold mb-2">What Our Customers Say</h2>
        <div className="w-16 h-1 bg-black mx-auto mb-10"></div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <div className="flex flex-col items-center">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={70}
                  height={70}
                  className="rounded-full mb-4"
                />
                <p className="text-gray-600 italic mb-4">“{t.text}”</p>
                <h4 className="font-semibold">{t.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
