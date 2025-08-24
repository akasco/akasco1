import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeItem, updateQty, total } = useCart();

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between items-center border p-4 rounded">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover" />
              <span className="flex-1 ml-4">{item.name}</span>
              <input
                type="number"
                value={item.qty}
                min="1"
                onChange={(e) => updateQty(item.id, e.target.value)}
                className="w-16 border px-2 py-1"
              />
              <span className="w-20 text-right">£{item.price * item.qty}</span>
              <button onClick={() => removeItem(item.id)} className="text-red-500 ml-4">Remove</button>
            </div>
          ))}

          <h2 className="text-xl font-bold text-right">Total: £{total}</h2>
          <a 
            href={`${process.env.WC_STORE_URL}/checkout`} 
            className="bg-black text-white px-6 py-3 float-right"
          >
            Proceed to Checkout
          </a>
        </div>
      )}
    </div>
  );
}
