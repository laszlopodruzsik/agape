"use client";
import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { text: "kezdőlap", href: "#home", id: 1 },
    { text: "cég", href: "#about", id: 2 },
    { text: "szolgáltatások", href: "#services", id: 3 },
    { text: "munkatársaink", href: "#colleagues", id: 4 },
    { text: "kapcsolat", href: "#contact", id: 5 },
  ];

  return (
    <nav className="bg-[#fafafa] shadow-md fixed top-0 left-0 w-full z-50 text-transform: capitalize">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a href="#home">
              <Image
                src="/logo.svg"
                alt="agape"
                width={150}
                height={50}
                className="object-contain"
              />
            </a>
          </div>

          <div className="hidden md:flex space-x-6">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-[#0d0d0d] hover:text-[#005b85] font-medium"
              >
                {item.text}
              </a>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#0d0d0d] hover:text-[#005b85]"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden flex flex-col items-center justify-center space-y-8 z-40 bg-[#fafafa]">
          <ul className="flex flex-col w-full items-center space-y-2 p-4">
            {navigationItems.map((item) => (
              <li
                key={item.id}
                className=" w-3/5 border-b-2 border-[#005b85] last:border-b-0 mx-auto"
              >
                <div key={item.id} className="w-full text-center">
                  <a
                    href={item.href}
                    className="block text-[#0d0d0d] hover:text-[#005b85] text-3xl py-0 my-6 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.text}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
