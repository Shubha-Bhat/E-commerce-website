import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

function Signup() {
  const { login } = useAuth(); // you might replace with real register later
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // For now just log in after signup
    login();
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-100">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-xl h-[550px] flex flex-col justify-center mt-[-80px]">
        <h2 className="text-4xl font-bold text-center text-purple-700 mb-6 mt-[-120px]">
          Sign Up
        </h2>

        <form onSubmit={handleSignup} className="space-y-4">
          {/* Email Field */}
          <div className="flex items-center border rounded-lg px-4 py-2 mt-4">
            <FaUser className="text-gray-500 mr-3" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full outline-none mb-2"
              required
            />
          </div>

          {/* Password Field */}
          <div className="flex items-center border rounded-lg px-4 py-2 mt-6">
            <FaLock className="text-gray-500 mr-3" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full outline-none mb-2"
              required
            />
          </div>

          {/* Confirm Password Field */}
          <div className="flex items-center border rounded-lg px-4 py-2 mt-6 mb-6">
            <FaLock className="text-gray-500 mr-3" />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full outline-none mb-2"
              required
            />
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-red-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
