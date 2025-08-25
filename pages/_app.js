import '@/styles/globals.css';
import { CartProvider } from '../context/CartContext';
import Layout from '../components/Layout';
// Import WishlistProvider if you have it
import { WishlistProvider } from '../context/WishlistContext';

export default function App({ Component, pageProps }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </WishlistProvider>
    </CartProvider>
  );
}
