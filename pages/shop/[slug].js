// pages/shop/[slug].js
import Image from "next/image";
import FiltersSidebar from "../../components/FiltersSidebar";

export default function CategoryPage({ category, products }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex gap-8">
      {/* LEFT: Filters */}
      <FiltersSidebar />

      {/* RIGHT: Products */}
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-6">{category?.name || "Category"}</h1>

        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded shadow p-4">
                <div className="relative w-full h-64">
                  <Image
                    src={p.images?.[0]?.src || "/placeholder.jpg"}
                    alt={p.name}
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <h2 className="mt-3 font-semibold">{p.name}</h2>
                <p
                  className="text-gray-700"
                  dangerouslySetInnerHTML={{ __html: p.price_html }}
                />
                <a
                  href={p.permalink}
                  className="inline-block mt-3 px-4 py-2 bg-[#D4AF37] text-white rounded hover:opacity-90"
                >
                  View Product
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export async function getServerSideProps({ params, query }) {
  const { WC_STORE_URL, WC_CONSUMER_KEY, WC_CONSUMER_SECRET } = process.env;

  // 1) Get category by slug to find its numeric ID
  const catRes = await fetch(
    `${WC_STORE_URL}/wp-json/wc/v3/products/categories?slug=${params.slug}&consumer_key=${WC_CONSUMER_KEY}&consumer_secret=${WC_CONSUMER_SECRET}`
  );
  const cats = await catRes.json();
  if (!cats?.length) {
    return { props: { category: null, products: [] } };
  }
  const category = cats[0];

  // 2) Build product query with filters from URL
  const url = new URL(`${WC_STORE_URL}/wp-json/wc/v3/products`);
  url.searchParams.set("consumer_key", WC_CONSUMER_KEY);
  url.searchParams.set("consumer_secret", WC_CONSUMER_SECRET);
  url.searchParams.set("per_page", "24");
  url.searchParams.set("category", String(category.id)); // must be numeric ID

  // pass-through filters
  if (query.min_price) url.searchParams.set("min_price", query.min_price);
  if (query.max_price) url.searchParams.set("max_price", query.max_price);
  if (query.stock_status) url.searchParams.set("stock_status", query.stock_status);
  if (query.on_sale === "true") url.searchParams.set("on_sale", "true");
  if (query.orderby) url.searchParams.set("orderby", query.orderby);
  if (query.order) url.searchParams.set("order", query.order);
  if (query.page) url.searchParams.set("page", query.page);

  const prodRes = await fetch(url.toString());
  const products = await prodRes.json();

  return {
    props: { category, products },
  };
}
