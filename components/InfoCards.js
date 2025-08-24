// components/InfoCards.js
import { FaTruck, FaUndo, FaHeadset, FaLock } from "react-icons/fa";

export default function InfoCards() {
  const infos = [
    {
      icon: <FaTruck size={30} />,
      title: "Free Shipping Over £25",
      desc: "Delivery moves so quickly",
    },
    {
      icon: <FaUndo size={30} />,
      title: "Easy & Free Returns",
      desc: "14 days return policy",
    },
    {
      icon: <FaHeadset size={30} />,
      title: "24/7 Customer Support",
      desc: "Online help by our agents",
    },
    {
      icon: <FaLock size={30} />,
      title: "100% Secure Payments",
      desc: "PayPal / Mastercard / Visa",
    },
  ];

  return (
    <section className="bg-black text-white py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {infos.map((info, index) => (
          <div key={index}>
            {/* Gold icons */}
            <div className="flex justify-center mb-4 text-[#D4AF37]">
              {info.icon}
            </div>
            <h3 className="font-bold">{info.title}</h3>
            <p className="text-gray-400 text-sm">{info.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
