import { getProducts } from "../lib/woocommerce";
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";

export default function Shop({ products }) {
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);

  const perPage = 8;

  // Get all categories
  const categories = [
    "all",
    ...new Set(
      products.flatMap((p) => p.categories.map((c) => c.name.toLowerCase()))
    ),
  ];

  // Find global min and max price from products
  const globalMin = Math.min(...products.map((p) => parseFloat(p.price) || 0));
  const globalMax = Math.max(...products.map((p) => parseFloat(p.price) || 0));

  useEffect(() => {
    setMinPrice(globalMin);
    setMaxPrice(globalMax);
  }, [globalMin, globalMax]);

  // Apply filters
  const filteredProducts = products.filter((p) => {
    const inCategory =
      selectedCategory === "all"
        ? true
        : p.categories.some((c) => c.name.toLowerCase() === selectedCategory);

    const price = parseFloat(p.price) || 0;
    const inPriceRange = price >= minPrice && price <= maxPrice;

    return inCategory && inPriceRange;
  });

  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const start = (page - 1) * perPage;
  const paginatedProducts = filteredProducts.slice(start, start + perPage);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Title */}
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold mb-2">Shop All Products</h1>
        <div className="w-20 h-1 bg-black mx-auto"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 flex gap-8">
        {/* Sidebar Filter */}
        <aside className="w-1/4 bg-white rounded-lg shadow p-6 h-fit">
          {/* Category Filter */}
          <h2 className="text-xl font-semibold mb-4">Filter by Category</h2>
          <ul className="space-y-2 mb-8">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded ${
                    selectedCategory === cat
                      ? "bg-black text-white"
                      : "hover:bg-gray-200"
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              </li>
            ))}
          </ul>

          {/* Price Filter */}
          <h2 className="text-xl font-semibold mb-4">Filter by Price</h2>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>£{minPrice}</span>
              <span>£{maxPrice}</span>
            </div>
            <input
              type="range"
              min={globalMin}
              max={globalMax}
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              className="w-full accent-black"
            />
            <input
              type="range"
              min={globalMin}
              max={globalMax}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-black"
            />
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No products found.
              </p>
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 py-10">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span className="font-semibold">
              Page {page} of {totalPages || 1}
            </span>
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages || totalPages === 0}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

// Fetch products from WooCommerce API
export async function getStaticProps() {
  const products = await getProducts();

  return {
    props: { products },
    revalidate: 60,
  };
}
