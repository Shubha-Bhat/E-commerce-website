import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const products = [
    { id: 1, name: "Electronic Gadgets", price: 299, image: "/images/gadgets.jpeg" },
    { id: 2, name: "Home Appliances", price: 799, image: "/images/appliances.jpeg" },
    { id: 3, name: "Accessories", price: 199, image: "/images/Accessories.jpeg" },
    { id: 4, name: "Fashion", price: 299, image: "/images/fashion.jpeg" },
    { id: 5, name: "Food", price: 99, image: "/images/food.jpeg" },
    { id: 6, name: "Furnitures", price: 399, image: "/images/furniture.jpeg" },
  ];

  return (
   <div className="p-6">
  {/* 🔹 Hero Section */}
  <div className="relative bg-gradient-to-r from-blue-500 to-pink-400 text-white rounded-2xl shadow-lg mb-12 overflow-hidden flex items-center">
    
    {/* Left Text Section */}
    <div className="p-10 md:p-16 lg:p-20 max-w-xl z-10">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Welcome to ShopSphere!!
      </h1>
      <p className="text-lg mb-6">
        Discover the latest gadgets at unbeatable prices. Shop now and upgrade your lifestyle.
      </p>
      <Link
        to="/products"
        className="bg-white text-pink-400 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
      >
        Shop Now
      </Link>
    </div>

    {/* Right Image Section */}
    <div className="absolute inset-0">
      <img
        src="/images/banner2.jpeg"
        alt="Hero Banner"
        className="w-full h-full object-cover opacity-90"
      />
      {/* Overlay Gradient for Blend Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/70 to-pink-500/60"></div>
    </div>
  </div>


      {/* 🔹 Categories */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {["Smartphones", "Laptops", "Headphones", "Accessories"].map((cat, i) => (
          <div
            key={i}
            className="bg-gray-100 rounded-xl p-6 text-center font-semibold hover:bg-blue-100 cursor-pointer transition"
          >
            {cat}
          </div>
        ))}
      </div>

      {/* 🔹 Featured Products */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition duration-300 flex flex-col"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 object-cover"
            />
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4">${product.price}</p>
              <Link
                to={`/products/${product.id}`}
                className="mt-auto bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 text-center"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
