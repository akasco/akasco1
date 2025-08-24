// components/Articles.js
import Image from "next/image";

export default function Articles() {
  const articles = [
    {
      id: 1,
      title: "How to Style Your Home on a Budget",
      excerpt:
        "Discover simple and affordable tips to make your home look modern and stylish.",
      image: "/images/article1.jpg",
      link: "/blog/style-your-home",
    },
    {
      id: 2,
      title: "Top 10 Skincare Essentials",
      excerpt:
        "Explore must-have skincare products that will keep your skin glowing year-round.",
      image: "/images/article2.jpg",
      link: "/blog/skincare-essentials",
    },
    {
      id: 3,
      title: "Latest Fashion Trends in 2025",
      excerpt:
        "Stay ahead with the hottest fashion trends you need to try this season.",
      image: "/images/article3.jpg",
      link: "/blog/fashion-trends",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Top Popular Articles</h2>
          <div className="w-20 h-1 bg-black mx-auto mt-2"></div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-gray-50 rounded-lg shadow hover:shadow-lg transition overflow-hidden"
            >
              <div className="relative w-full h-48">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <a
                  href={article.link}
                  className="inline-block text-sm font-medium text-white bg-black px-4 py-2 rounded hover:bg-gray-800"
                >
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
