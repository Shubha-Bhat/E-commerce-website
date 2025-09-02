import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { Navigate } from "react-router-dom";
import Order from "./pages/Order";
import AdminPanel from "./components/AdminPanel";

function App() {
  return (
    <div className="bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-100 min-h-screen">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        <Routes>
          {/* Public routes */}
          
   <Route path="/" element={<Navigate to="/login" replace />} />

  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />
  {/* protected */}
  <Route path="/" element={<ProtectedRoute><Login/></ProtectedRoute>} />
  <Route path="/home" element={<ProtectedRoute><Home/></ProtectedRoute>} />
  <Route path="/products" element={<ProtectedRoute><Product /></ProtectedRoute>} />
  <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
  <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
  <Route path="/order" element={<ProtectedRoute><Order /></ProtectedRoute>} />
    <Route path="/admin" element={<ProtectedRoute><AdminPanel/></ProtectedRoute>} />
</Routes>

      </div>
    </div>
  );
}

export default App;
