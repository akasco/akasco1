import { useState } from "react";
import Image from "next/image";
import { getProduct } from "../../lib/woocommerce";

export default function ProductPage({ product }) {
  const [quantity, setQuantity] = useState(1);

  // track selected attributes (like size, color)
  const [selectedAttributes, setSelectedAttributes] = useState({});

  const handleAttributeChange = (name, value) => {
    setSelectedAttributes((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddToCart = () => {
    console.log("Add to cart:", {
      name: product.name,
      qty: quantity,
      attributes: selectedAttributes,
    });
    alert(`Added ${quantity} × ${product.name} with ${JSON.stringify(selectedAttributes)} to cart`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Product Gallery */}
      <div>
        <Image
          src={product.images?.[0]?.src || "/placeholder.jpg"}
          alt={product.name}
          width={500}
          height={500}
          className="rounded-lg object-cover"
        />
      </div>

      {/* Product Info */}
      <div>
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

        {/* Price */}
        <p
          className="text-xl text-gray-800 mb-4"
          dangerouslySetInnerHTML={{ __html: product.price_html }}
        />

        {/* Short Description */}
        <div
          className="prose prose-sm mb-6"
          dangerouslySetInnerHTML={{ __html: product.short_description }}
        />

        {/* Variations (Size, Color, etc.) */}
        {product.attributes?.map((attr) => (
          <div key={attr.id} className="mb-4">
            <label className="block font-medium mb-1">{attr.name}</label>
            <select
              className="border rounded px-3 py-2 w-full"
              onChange={(e) => handleAttributeChange(attr.name, e.target.value)}
            >
              <option value="">Select {attr.name}</option>
              {attr.options.map((option, i) => (
                <option key={i} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}

        {/* Quantity Selector */}
        <div className="flex items-center gap-4 mb-6">
          <label className="font-medium">Quantity:</label>
          <div className="flex items-center border rounded">
            <button
              className="px-3 py-1 text-lg font-bold"
              onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
            >
              −
            </button>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-12 text-center border-x"
            />
            <button
              className="px-3 py-1 text-lg font-bold"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="px-6 py-3 bg-[#D4AF37] text-white font-semibold rounded-lg hover:bg-yellow-600 transition"
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}

// Server Side Fetch
export async function getServerSideProps({ params }) {
  const product = await getProduct(params.slug);
  return {
    props: { product },
  };
}
