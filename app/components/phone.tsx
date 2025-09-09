"use client";
import { Phone } from "lucide-react";

export default function phone() {
  return (
    <a
      href="tel:+36309988768"
      className="fixed bottom-6 left-6 z-50 md:hidden border-3 border-[#005b85] bg-[#fafafa] text-[0b0b0b0] w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center animate-pulse-slow"
      aria-label="Hívjon"
    >
      <Phone className="w-8 h-8 md:w-10 md:h-10" />
    </a>
  );
}
