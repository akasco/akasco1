import { useState, useEffect } from "react";
import Image from "next/image";

const banners = [
  "/images/banner1.webp",
  "/images/banner2.webp",
  "/images/banner3.webp",
];

const typingTexts = [
  "Big Sale This Week!",
  "New Arrivals Just Landed",
  "Exclusive Discounts Inside",
];

export default function BannerSlider() {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [text, setText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);

  // Change banner every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Typing effect
  useEffect(() => {
    const currentText = typingTexts[textIndex];
    let timeout;
    if (!deleting) {
      timeout = setTimeout(() => {
        setText(currentText.slice(0, typingIndex + 1));
        setTypingIndex((prev) => prev + 1);
        if (typingIndex === currentText.length) {
          setDeleting(true);
        }
      }, 100);
    } else {
      timeout = setTimeout(() => {
        setText(currentText.slice(0, typingIndex - 1));
        setTypingIndex((prev) => prev - 1);
        if (typingIndex === 0) {
          setDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
        }
      }, 50);
    }
    return () => clearTimeout(timeout);
  }, [typingIndex, deleting, textIndex]);

  return (
    <section className="relative w-full h-[500px] overflow-hidden">
      {/* Banner image */}
      <Image
        src={banners[currentBanner]}
        alt="Banner"
        fill
        className="object-cover"
      />

      {/* Text box */}
      <div className="absolute top-1/3 left-10 bg-black text-white p-5 rounded">
        <h2 className="text-3xl font-bold">{text}</h2>
        <button className="mt-4 px-6 py-2 bg-yellow-500 text-black font-semibold rounded">
          Shop Now
        </button>
      </div>
    </section>
  );
}
