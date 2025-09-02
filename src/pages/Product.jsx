import React, { useMemo, useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const categories = ["All","Electronics","Books","Fashion","Home",];

export default function Product() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sort, setSort] = useState("relevance"); // price-asc, price-desc

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase()) &&
      (cat === "All" || p.category === cat) &&
      p.price <= maxPrice
    );
    if (sort === "price-asc") list.sort((a,b)=>a.price-b.price);
    if (sort === "price-desc") list.sort((a,b)=>b.price-a.price);
    return list;
  }, [q, cat, maxPrice, sort]);

  return (
    <div>
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Find your favorites</h2>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow p-4 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          value={q}
          onChange={e=>setQ(e.target.value)}
          placeholder="Search products..."
          className="border rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-purple-300"
        />
        <select value={cat} onChange={e=>setCat(e.target.value)} className="border rounded-lg px-4 py-2 w-full">
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">Max ₹{maxPrice}</label>
          <input type="range" min={50} max={15000} value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} className="w-full"/>
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)} className="border rounded-lg px-4 py-2 w-full">
          <option value="relevance">Sort: Relevance</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-6">
        {filtered.map(p => <ProductCard key={p.id} p={p} />)}
        {filtered.length === 0 && (
          <div className="col-span-full text-center text-gray-600 py-10">No products match your filters.</div>
        )}
      </div>
    </div>
  );
}
