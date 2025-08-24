// components/Brands.js
import Image from "next/image";
import Slider from "react-slick";

export default function Brands() {
  const brands = [
    { id: 1, name: "Brand 1", logo: "/brands/brand1.jpeg" },
    { id: 2, name: "Brand 2", logo: "/brands/brand2.webp" },
    { id: 3, name: "Brand 3", logo: "/brands/brand3.png" },
    { id: 4, name: "Brand 4", logo: "/brands/brand4.png" },
    { id: 5, name: "Brand 5", logo: "/brands/brand5.png" },
    { id: 6, name: "Brand 6", logo: "/brands/brand6.png" },
  ];

  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <h2 className="text-2xl font-bold text-center mb-8">Our Brands</h2>

        {/* Carousel */}
        <Slider {...settings}>
          {brands.map((brand) => (
            <div key={brand.id} className="px-4">
              <div className="flex items-center justify-center bg-white p-4 rounded shadow hover:shadow-lg transition">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={120}
                  height={60}
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
