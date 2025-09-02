import React, { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(savedOrders);
  }, []);

  if (!orders.length) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
        <p className="text-gray-600">Place an order to see it here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-purple-700">Your Orders</h2>
      {orders.map((order) => (
        <div key={order.id} className="bg-white p-6 rounded-2xl shadow">
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold">Order ID: {order.id}</span>
            <span className="text-sm text-gray-600">
              {new Date(order.date).toLocaleString()}
            </span>
          </div>
          <ul className="space-y-2">
            {order.items.map((it) => (
              <li
                key={it.id}
                className="flex justify-between border-b pb-2 text-sm"
              >
                <span>
                  {it.name} × {it.qty}
                </span>
                <span>₹{it.price * it.qty}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between mt-3 font-bold">
            <span>Total:</span>
            <span>₹{order.total}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
