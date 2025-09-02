import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/CartSlice.jsx";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { items, totalAmount } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    payment: "card",
  });
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (form.address.trim().length < 6) e.address = "Address too short";
    if (!form.city.trim()) e.city = "City required";
    if (!/^\d{5,6}$/.test(form.zip)) e.zip = "ZIP must be 5-6 digits";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    // build order
    const order = {
      id: "ORD-" + Date.now(),
      date: new Date().toISOString(),
      items,
      total: totalAmount,
      customer: form,
    };

    const prev = JSON.parse(localStorage.getItem("orders") || "[]");
    localStorage.setItem("orders", JSON.stringify([order, ...prev]));

    dispatch(clearCart());

    setOrderId(order.id);
    setOrderPlaced(true);
  };

  // ✅ Show success message after placing order
  if (orderPlaced) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <h2 className="text-3xl font-bold text-green-600 mb-4">
          🎉 Congratulations!
        </h2>
        <p className="text-lg mb-2">Your order has been placed successfully.</p>
        <p className="text-gray-600 mb-6">Order ID: {orderId}</p>
        <button
          onClick={() => navigate("/order")}
          className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
        >
          View My Orders
        </button>
      </div>
    );
  }

  // If cart empty
  if (!items.length) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow text-center">
        Your cart is empty.
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 bg-white rounded-2xl shadow p-6 space-y-4"
      >
        <h2 className="text-2xl font-bold text-purple-700">Checkout</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm">Full Name</label>
            <input
              className="w-full border rounded-lg px-3 py-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && (
              <div className="text-red-600 text-sm mt-1">{errors.name}</div>
            )}
          </div>
          <div>
            <label className="text-sm">Email</label>
            <input
              className="w-full border rounded-lg px-3 py-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && (
              <div className="text-red-600 text-sm mt-1">{errors.email}</div>
            )}
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Address</label>
            <input
              className="w-full border rounded-lg px-3 py-2"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
            {errors.address && (
              <div className="text-red-600 text-sm mt-1">{errors.address}</div>
            )}
          </div>
          <div>
            <label className="text-sm">City</label>
            <input
              className="w-full border rounded-lg px-3 py-2"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
            {errors.city && (
              <div className="text-red-600 text-sm mt-1">{errors.city}</div>
            )}
          </div>
          <div>
            <label className="text-sm">ZIP</label>
            <input
              className="w-full border rounded-lg px-3 py-2"
              value={form.zip}
              onChange={(e) => setForm({ ...form, zip: e.target.value })}
            />
            {errors.zip && (
              <div className="text-red-600 text-sm mt-1">{errors.zip}</div>
            )}
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Payment</label>
            <select
              className="w-full border rounded-lg px-3 py-2"
              value={form.payment}
              onChange={(e) => setForm({ ...form, payment: e.target.value })}
            >
              <option value="card">Card</option>
              <option value="cod">Cash on Delivery</option>
              <option value="upi">UPI</option>
            </select>
          </div>
        </div>

        <button className="w-full md:w-auto bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
          Place Order
        </button>
      </form>

      <div className="bg-white rounded-2xl shadow p-6 h-fit">
        <h3 className="font-bold mb-3">Order Summary</h3>
        <ul className="space-y-2">
          {items.map((i) => (
            <li key={i.id} className="flex justify-between text-sm">
              <span>
                {i.name} × {i.qty}
              </span>
              <span>₹{i.price * i.qty}</span>
            </li>
          ))}
        </ul>
        <div className="border-t mt-3 pt-3 flex justify-between font-bold">
          <span>Total</span>
          <span>₹{totalAmount}</span>
        </div>
      </div>
    </div>
  );
}
