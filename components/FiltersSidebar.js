// components/FiltersSidebar.js
import { useRouter } from "next/router";
import { useState, useEffect } from "react";

export default function FiltersSidebar() {
  const router = useRouter();
  const q = router.query;

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("date-desc"); // date-desc | date-asc | price-asc | price-desc
  const [inStock, setInStock] = useState(false);
  const [onSale, setOnSale] = useState(false);

  // hydrate from URL on mount
  useEffect(() => {
    if (q.min_price) setMinPrice(q.min_price);
    if (q.max_price) setMaxPrice(q.max_price);
    if (q.orderby && q.order) {
      if (q.orderby === "price" && q.order === "asc") setSort("price-asc");
      else if (q.orderby === "price" && q.order === "desc") setSort("price-desc");
      else if (q.orderby === "date" && q.order === "asc") setSort("date-asc");
      else setSort("date-desc");
    }
    if (q.stock_status === "instock") setInStock(true);
    if (q.on_sale === "true") setOnSale(true);
  }, [q]);

  function applyFilters(e) {
    e.preventDefault();
    const query = { ...router.query };

    // price
    if (minPrice) query.min_price = String(minPrice); else delete query.min_price;
    if (maxPrice) query.max_price = String(maxPrice); else delete query.max_price;

    // sort mapping
    if (sort === "price-asc") { query.orderby = "price"; query.order = "asc"; }
    else if (sort === "price-desc") { query.orderby = "price"; query.order = "desc"; }
    else if (sort === "date-asc") { query.orderby = "date"; query.order = "asc"; }
    else { query.orderby = "date"; query.order = "desc"; }

    // stock / sale
    if (inStock) query.stock_status = "instock"; else delete query.stock_status;
    if (onSale) query.on_sale = "true"; else delete query.on_sale;

    router.push({ pathname: router.pathname, query }, undefined, { scroll: false });
  }

  function resetFilters() {
    const query = { ...router.query };
    delete query.min_price;
    delete query.max_price;
    delete query.orderby;
    delete query.order;
    delete query.stock_status;
    delete query.on_sale;
    setMinPrice("");
    setMaxPrice("");
    setSort("date-desc");
    setInStock(false);
    setOnSale(false);
    router.push({ pathname: router.pathname, query }, undefined, { scroll: false });
  }

  return (
    <aside className="w-64 shrink-0 bg-white rounded shadow p-4 h-fit">
      <h3 className="text-xl font-bold mb-4">Filter</h3>

      <form onSubmit={applyFilters} className="space-y-5">
        {/* Price */}
        <div>
          <label className="block text-sm font-semibold mb-2">Price (£)</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              className="w-full border rounded px-2 py-1"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <span className="text-gray-500">–</span>
            <input
              type="number"
              min="0"
              className="w-full border rounded px-2 py-1"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-semibold mb-2">Sort by</label>
          <select
            className="w-full border rounded px-2 py-1"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="date-desc">Newest</option>
            <option value="date-asc">Oldest</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
            />
            <span>In stock</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={onSale}
              onChange={(e) => setOnSale(e.target.checked)}
            />
            <span>On sale</span>
          </label>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="px-4 py-2 bg-[#D4AF37] text-white rounded hover:opacity-90"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 border rounded hover:bg-gray-50"
          >
            Reset
          </button>
        </div>
      </form>
    </aside>
  );
}
