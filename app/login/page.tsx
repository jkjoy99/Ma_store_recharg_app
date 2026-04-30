"use client";

import { useState } from "react";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Login attempt for ${email}`);
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F7FA]">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
            <div className="p-3 bg-white shadow-lg rounded-2xl border border-blue-50">
                <Image 
                    src="/logo.png" 
                    alt="Logo" 
                    width={60} 
                    height={60} 
                    className="rounded-xl"
                />
            </div>
        </div>
        <h2 className="text-center text-3xl font-black text-[#0B2C6B] tracking-tight">
          Welcome Back
        </h2>
        <p className="mt-2 text-center text-slate-500 font-medium">
          Securely access your TK Store dashboard
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-6 shadow-2xl shadow-blue-900/5 rounded-3xl sm:px-12 border border-blue-50">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-[#0B2C6B]">
                Email Address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] sm:text-sm text-slate-900 transition-all outline-none bg-[#F5F7FA]/50"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-[#0B2C6B]">
                Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] sm:text-sm text-slate-900 transition-all outline-none bg-[#F5F7FA]/50"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-[#1E6FDB] focus:ring-[#1E6FDB] border-slate-300 rounded-md"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 font-bold">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-bold text-[#1E6FDB] hover:text-[#4DA3FF] transition-colors">
                  Forgot password?
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-200 text-sm font-bold text-white bg-[#1E6FDB] hover:bg-[#4DA3FF] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E6FDB] transition-all active:scale-[0.98]"
              >
                Sign In
              </button>
            </div>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-blue-50" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-slate-400 font-bold">New user?</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                className="w-full inline-flex justify-center py-3 px-4 border border-slate-200 rounded-xl shadow-sm bg-[#F5F7FA] text-sm font-bold text-[#0B2C6B] hover:bg-blue-50 transition-all"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
