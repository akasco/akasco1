// pages/index.js
import Head from "next/head";
import BannerSlider from "../components/BannerSlider";
import CategoryCarousel from "../components/CategoryCarousel";
import HalfBanner from "../components/HalfBanner";
import FeaturedProducts from "../components/FeaturedProducts";
import DoubleBanner from "../components/DoubleBanner";
import Testimonials from "../components/Testimonials";
import Articles from "../components/Articles";
import Brands from "../components/Brands";
import InfoCards from "../components/InfoCards";

export default function Home() {
  return (
    <>
      <Head>
        <title>Akasco – Home</title>
        <meta
          name="description"
          content="Akasco Ltd – Trusted UK retailer for fashion, home, beauty & lifestyle products."
        />
      </Head>

      {/* Hero banner slider */}
      <BannerSlider />

      {/* Category carousel */}
      <CategoryCarousel />

      {/* Half banner */}
      <HalfBanner />

      {/* Featured / Trending products */}
      <FeaturedProducts />

      {/* Double promo banners */}
      <DoubleBanner />

      {/* Testimonials */}
      <Testimonials />

      {/* Top Popular Articles */}
      <Articles />

      {/* Brands logos */}
      <Brands />

      {/* InfoCards section */}
      <InfoCards />
    </>
  );
}
