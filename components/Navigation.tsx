"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  { name: "Dashboard", href: "/" },
  { name: "Recharge", href: "/recharge" },
  { name: "Transfer", href: "/transfer" },
  { name: "Pay Bill", href: "/pay-bill" },
  { name: "My Requests", href: "/requests" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200/60 shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="flex items-center justify-between h-16">
          
          {/* Left - Logo */}
          <div className="flex items-center justify-start lg:w-1/4">
            <Link href="/" className="flex items-center group flex-shrink-0">
              <div className="transition-transform duration-300 transform group-hover:scale-105">
                <Image 
                  src="/nav-logo.png" 
                  alt="Logo" 
                  width={40} 
                  height={40} 
                  className="w-auto h-auto object-contain"
                />
              </div>
              <span className="ml-3 font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-blue-900 to-blue-600">
                Ma Store
              </span>
            </Link>
          </div>

          {/* Center - Nav Links (Desktop) */}
          <div className="hidden lg:flex justify-center items-center lg:w-2/4 space-x-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${
                    isActive
                      ? "bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-500/20"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  } inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ease-in-out whitespace-nowrap`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right - Login Button & Mobile Toggle */}
          <div className="flex items-center justify-end space-x-4 lg:w-1/4">
            <Link 
              href="/login" 
              className="hidden sm:inline-flex bg-gradient-to-r from-[#1E6FDB] to-[#0B2C6B] hover:from-[#4DA3FF] hover:to-[#1E6FDB] text-white px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
            >
              Login
            </Link>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-blue-50 focus:outline-none transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {!isMobileMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Panel */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"} overflow-hidden bg-white/95 backdrop-blur-lg border-t border-gray-100/50 shadow-inner`}>
        <div className="px-4 pt-2 pb-4 space-y-1 sm:px-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`${
                  isActive
                    ? "bg-blue-50 text-blue-700 ring-1 ring-blue-500/20 shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                } block px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200`}
              >
                {item.name}
              </Link>
            );
          })}
          <div className="pt-4 pb-2 border-t border-gray-100 sm:hidden">
            <Link 
              href="/login" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-gradient-to-r from-[#1E6FDB] to-[#0B2C6B] text-white px-6 py-3 rounded-xl text-base font-bold shadow-md active:scale-95 transition-all"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
