"use client";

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

  return (
    <nav className="bg-[#0B2C6B] shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="p-1 bg-white rounded-lg">
                <Image 
                  src="/logo.png" 
                  alt="Logo" 
                  width={32} 
                  height={32} 
                  className="rounded-md"
                />
              </div>
            </Link>
            <div className="hidden sm:-my-px sm:ml-10 sm:flex sm:space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${
                    pathname === item.href
                      ? "border-[#4DA3FF] text-white"
                      : "border-transparent text-blue-100 hover:text-white hover:border-blue-200"
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-semibold transition-all duration-200`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link 
              href="/login" 
              className="bg-[#1E6FDB] hover:bg-[#4DA3FF] text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-md active:scale-95"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className="sm:hidden border-t border-blue-900 overflow-x-auto whitespace-nowrap px-4 py-2 bg-[#082355]">
          <div className="flex space-x-6">
               {navItems.map((item) => (
                  <Link
                  key={item.name}
                  href={item.href}
                  className={`${
                      pathname === item.href
                      ? "text-[#4DA3FF] font-bold"
                      : "text-blue-200 hover:text-white"
                  } text-xs uppercase tracking-widest`}
                  >
                  {item.name}
                  </Link>
              ))}
          </div>
      </div>
    </nav>
  );
}
