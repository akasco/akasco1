// pages/checkout.js
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart } = useContext(CartContext);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    postcode: "",
    country: "",
    shipping: "standard",
    payment: "paypal",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("🛒 Order placed:", { form, cart });
    alert("✅ Order submitted (check console)");
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Checkout Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded p-6 space-y-4"
      >
        <h2 className="text-xl font-bold mb-4">Billing Details</h2>

        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full"
        />

        {/* Address */}
        <input
          type="text"
          name="address"
          placeholder="Street Address"
          value={form.address}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full"
        />

        {/* City + Postcode */}
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="postcode"
            placeholder="Postcode"
            value={form.postcode}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Country */}
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={form.country}
          onChange={handleChange}
          required
          className="border p-2 rounded w-full"
        />

        {/* Shipping Method */}
        <div>
          <h3 className="font-semibold mt-4">Shipping Method</h3>
          <label className="block">
            <input
              type="radio"
              name="shipping"
              value="standard"
              checked={form.shipping === "standard"}
              onChange={handleChange}
            />{" "}
            Standard Shipping (3–5 days) – FREE
          </label>
          <label className="block">
            <input
              type="radio"
              name="shipping"
              value="express"
              checked={form.shipping === "express"}
              onChange={handleChange}
            />{" "}
            Express Shipping (1–2 days) – £4.99
          </label>
        </div>

        {/* Payment Method */}
        <div>
          <h3 className="font-semibold mt-4">Payment Method</h3>
          <label className="block">
            <input
              type="radio"
              name="payment"
              value="paypal"
              checked={form.payment === "paypal"}
              onChange={handleChange}
            />{" "}
            PayPal
          </label>
          <label className="block">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={form.payment === "card"}
              onChange={handleChange}
            />{" "}
            Credit/Debit Card
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-[#D4AF37] text-white px-4 py-2 rounded w-full font-semibold hover:opacity-90 mt-4"
        >
          Place Order
        </button>
      </form>

      {/* Order Summary */}
      <div className="bg-white shadow rounded p-6">
        <h2 className="text-xl font-bold mb-4">Your Order</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul className="divide-y">
              {cart.map((item, idx) => (
                <li key={idx} className="flex justify-between py-2">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>£{(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>£{total.toFixed(2)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
