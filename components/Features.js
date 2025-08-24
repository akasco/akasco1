// components/Features.js
import { FaShippingFast, FaUndo, FaHeadset, FaLock } from "react-icons/fa";

export default function Features() {
  const features = [
    {
      id: 1,
      icon: <FaShippingFast size={30} />,
      title: "Free Shipping over £25",
      subtitle: "Delivery moves so quickly",
    },
    {
      id: 2,
      icon: <FaUndo size={30} />,
      title: "Easy & Fast Returns",
      subtitle: "14 days free return policy",
    },
    {
      id: 3,
      icon: <FaHeadset size={30} />,
      title: "24/7 Customer Support",
      subtitle: "Online help by our agents",
    },
    {
      id: 4,
      icon: <FaLock size={30} />,
      title: "100% Secure Payments",
      subtitle: "PayPal / Mastercard / Visa",
    },
  ];

  return (
    <section className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center px-6">
        {features.map((feature) => (
          <div key={feature.id} className="flex flex-col items-center">
            <div className="mb-3 text-yellow-400">{feature.icon}</div>
            <h3 className="font-bold text-lg">{feature.title}</h3>
            <p className="text-gray-400 text-sm mt-1">{feature.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
