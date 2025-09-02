import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const total = useSelector(s => s.cart.totalQuantity);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        <Link to="/" className="text-white font-extrabold text-2xl tracking-wide">🛍️ MyShop</Link>

        <div className="hidden md:flex items-center gap-6 text-white">
          <NavLink to="/home" className="hover:text-yellow-300">Home</NavLink>
          <NavLink to="/products" className="hover:text-yellow-300">Products</NavLink>
          <NavLink to="/order" className="hover:text-yellow-300">Orders</NavLink>
          <NavLink to="/cart" className="relative hover:text-yellow-300">
            Cart
            {total > 0 && (
              <span className="absolute -top-2 -right-3 bg-yellow-300 text-black rounded-full text-xs px-2 py-0.5">{total}</span>
            )}
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="bg-white/20 text-white px-3 py-1.5 rounded-lg hover:bg-white/30">Login</Link>
              <Link to="/signup" className="bg-yellow-400 text-black px-3 py-1.5 rounded-lg hover:bg-yellow-300">Sign Up</Link>
            </>
          ) : (
            <>
              <button 
                onClick={logout} 
                className="bg-white/20 text-white px-3 py-1.5 rounded-lg hover:bg-white/30">
                Logout
              </button>
              <button 
                onClick={() => navigate("/admin")} 
                className="bg-yellow-400 text-black px-3 py-1.5 rounded-lg hover:bg-yellow-300">
                Admin Panel
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden flex justify-around bg-purple-600 py-2 text-white text-sm">
        <Link to="/login">Login</Link>
        <Link to="/products">Products</Link>
        <Link to="/order">Orders</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/home">Home</Link>
      </div>
    </nav>
  );
}
