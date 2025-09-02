import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa"; // 👈 User & Lock icons
import { Link } from "react-router-dom";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // 🔑 For now just log in without validation
    login();
    navigate("/home");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-100">
      {/* 👇 Moved upwards using negative margin-top */}
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-xl h-[550px] flex flex-col justify-center mt-[-80px]">
        <h2 className="text-4xl font-bold text-center text-purple-700 mb-6 mt-[-120px]">Sign In</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email Field */}
          <div className="flex items-center border rounded-lg px-4 py-2 mt-4">
            <FaUser className="text-gray-500 mr-3" /> {/* user icon */}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full outline-none mb-2 "
              required
            />
          </div>

          {/* Password Field */}
          <div className="flex items-center border rounded-lg px-4 py-2 mt-8 mb-10">
            <FaLock className="text-gray-500 mr-3" /> {/* lock icon */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full outline-none mb-2"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition"
          >
            Login
          </button>
        </form>
         <p className="text-center text-gray-600 mt-10">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-red-600 font-semibold hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
