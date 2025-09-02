import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeQty, removeFromCart, clearCart } from "../redux/CartSlice.jsx";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const { items, totalQuantity, totalAmount } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Set maximum quantity limit
  const MAX_QTY = 5;

  if (!items.length) {
    return (
      <div className="bg-white rounded-2xl shadow p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="mb-6 text-gray-600">
          Add items from Products to see them here.
        </p>
        <Link
          to="/products"
          className="px-4 py-2 bg-purple-600 text-white rounded-lg"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-2xl shadow p-4">
        {items.map((it) => (
          <div key={it.id} className="flex items-center gap-4 border-b py-4">
            <img
              src={it.image}
              alt={it.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <div className="font-semibold">{it.name}</div>
              <div className="text-sm text-gray-600">₹{it.price}</div>
            </div>
            <div className="flex items-center gap-2">
              {/* Decrease quantity */}
              <button
                onClick={() =>
                  dispatch(
                    changeQty({ id: it.id, qty: Math.max(1, it.qty - 1) })
                  )
                }
                className="px-3 py-1 rounded bg-gray-100"
              >
                -
              </button>

              {/* Input box */}
              <input
                value={it.qty}
                onChange={(e) => {
                  let val = Number(e.target.value) || 1;
                  if (val > MAX_QTY) {
                    alert(`You can only order maximum ${MAX_QTY} units.`);
                    val = MAX_QTY;
                  }
                  dispatch(changeQty({ id: it.id, qty: val }));
                }}
                className="w-12 text-center border rounded"
              />

              {/* Increase quantity */}
              <button
                onClick={() => {
                  if (it.qty < MAX_QTY) {
                    dispatch(changeQty({ id: it.id, qty: it.qty + 1 }));
                  } else {
                    alert(`You can only order maximum ${MAX_QTY} units.`);
                  }
                }}
                className="px-3 py-1 rounded bg-gray-100"
              >
                +
              </button>
            </div>
            <div className="w-20 text-right font-semibold">
              ₹{it.price * it.qty}
            </div>
            <button
              onClick={() => dispatch(removeFromCart(it.id))}
              className="text-red-600 hover:underline ml-2"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          onClick={() => dispatch(clearCart())}
          className="mt-4 text-sm text-gray-600 hover:underline"
        >
          Clear cart
        </button>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-2xl shadow p-6 h-fit">
        <div className="flex justify-between">
          <span>Items</span>
          <span>{totalQuantity}</span>
        </div>
        <div className="flex justify-between mt-2 font-bold">
          <span>Total</span>
          <span>₹{totalAmount}</span>
        </div>
        <button
          onClick={() => navigate("/checkout")}
          className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-pink-600"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
