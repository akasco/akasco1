import axios from "axios";

const api = axios.create({
  baseURL: `${process.env.WC_STORE_URL}/wp-json/wc/v3/`,
  auth: {
    username: process.env.WC_CONSUMER_KEY,
    password: process.env.WC_CONSUMER_SECRET,
  },
});

// Get all products
export const getProducts = async () => {
  try {
    const { data } = await api.get("products");
    return data;
  } catch (error) {
    console.error("WooCommerce API error (getProducts):", error.message);
    return [];
  }
};

// ✅ Get a single product by slug
export const getProduct = async (slug) => {
  try {
    const { data } = await api.get("products", {
      params: { slug }, // WooCommerce allows filter by slug
    });
    return data[0] || null; // return first match
  } catch (error) {
    console.error("WooCommerce API error (getProduct):", error.message);
    return null;
  }
};
