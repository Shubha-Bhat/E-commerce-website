import React, { useEffect, useState } from "react";

export default function AdminPanel() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(stored);
  }, []);

  const clearOrders = () => {
    localStorage.removeItem("orders");
    setOrders([]);
    alert("🗑 All orders cleared!");
  };

  const updateStatus = (id, status) => {
    const updated = orders.map((order) =>
      order.id === id ? { ...order, status } : order
    );
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">📦 Admin Panel</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders available</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border rounded-lg">
            <thead className="bg-purple-100 text-purple-800">
              <tr>
                <th className="p-3 text-left">Order ID</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Items</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t">
                  <td className="p-3">{o.id}</td>
                  <td className="p-3">
                    <div className="font-bold">{o.customer.name}</div>
                    <div className="text-sm">{o.customer.email}</div>
                  </td>
                  <td className="p-3 text-sm">
                    {o.items.map((i) => (
                      <div key={i.id}>
                        {i.name} × {i.qty}
                      </div>
                    ))}
                  </td>
                  <td className="p-3 font-bold">₹{o.total}</td>
                  <td className="p-3 text-sm">
                    {new Date(o.date).toLocaleString()}
                  </td>
                  <td className="p-3">
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value)}
                      className="border rounded p-1"
                    >
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {orders.length > 0 && (
        <button
          onClick={clearOrders}
          className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
        >
          Clear All Orders
        </button>
      )}
    </div>
  );
}
