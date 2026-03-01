"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const AuthPage: React.FC = () => {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting:", { email, password, mode: isLogin ? 'Login' : 'Signup' });
    // This is where you'll eventually call your Backend API
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1a1a] text-white font-sans">
      <div className="w-full max-w-md p-8 bg-[#222] rounded-xl shadow-2xl border border-gray-800">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-blue-500">
            Trello
          </h1>
          <p className="text-gray-400 mt-2">
            {isLogin ? 'Welcome back! Please login.' : 'Create your account to get started.'}{" "}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 bg-[#111] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
              placeholder="name@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 bg-[#111] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition duration-200"
          onClick={()=> router.push("/trello")}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Toggle State */}
        <div className="mt-8 text-center text-sm">
          <span className="text-gray-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </span>
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-blue-400 hover:text-blue-300 font-medium transition"
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
