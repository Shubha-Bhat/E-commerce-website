import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice.jsx";

export default function ProductCard({ p }) {
  const dispatch = useDispatch();
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition w-full">

      <img src={p.image} alt={p.name} className="w-full h-58 object-full" />

      <div className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-bold">{p.name}</h3>
          <span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-700 rounded">
            {p.category}
          </span>
        </div>
        <p className="text-gray-600 mt-1">₹{p.price}</p>
        
        {/* Ratings */}
        <div className="mt-2 flex items-center gap-1 text-yellow-500">
          {"★".repeat(Math.floor(p.rating))}
          {"☆".repeat(5 - Math.floor(p.rating))}
          <span className="text-gray-600 text-sm ml-2">{p.rating}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() =>
            dispatch(
              addToCart({
                id: p.id,
                name: p.name,
                price: p.price,
                image: p.image,
              })
            )
          }
          className="mt-4 w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-purple-600 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
