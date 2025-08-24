import { useState, useEffect } from "react";

export default function TopBar() {
  const messages = [
    "Free delivery over £25",
    "New arrivals every week",
    "Exclusive offers – Don’t miss out",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4000); // change message every 4 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-white py-2 text-center">
      <p className="font-medium transition-opacity duration-500 ease-in-out">
        {messages[index]}
      </p>
    </div>
  );
}
