import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '@/styles/globals.css';

import { CartProvider } from './context/CartContext';   // ✅ use ../ not ./
import { WishlistProvider } from './context/WishlistContext';
import Layout from '../components/Layout';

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
