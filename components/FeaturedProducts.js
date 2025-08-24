import Image from "next/image";

export default function FeaturedProducts() {
  const products = [
    { name: "Product 1", price: "£25", image: "/images/product1.jpg" },
    { name: "Product 2", price: "£30", image: "/images/product2.jpg" },
    { name: "Product 3", price: "£20", image: "/images/product3.jpg" },
    { name: "Product 4", price: "£40", image: "/images/product4.jpg" }
  ];

  return (
    <section className="py-10 max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-center mb-6">Featured Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {products.map((p, i) => (
          <div key={i} className="border rounded shadow hover:shadow-lg p-4 text-center">
            <Image src={p.image} alt={p.name} width={200} height={200} />
            <h3 className="mt-2 font-semibold">{p.name}</h3>
            <p className="text-gray-600">{p.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
