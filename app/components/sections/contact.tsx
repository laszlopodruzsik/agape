"use client";
import { Mail, Phone, MapPin } from "lucide-react";

export default function contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-16 bg-[#fafafa]"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center text-[#005b85] mb-8">
        Kapcsolat
      </h2>
      <p className="text-center text-[#0b0b0b] max-w-2xl mb-12">
        Lépjen kapcsolatba velünk bármikor, munkatársaink szívesen segítenek
        Önnek a megfelelő biztosítási megoldások megtalálásában.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <a
          href="mailto:jano.richard@jrsoft.hu"
          className="bg-[#fafafa] rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl hover:bg-gray-50 transition cursor-pointer"
        >
          <Mail className="text-[#005b85] w-10 h-10 mb-4" />
          <h3 className="text-lg font-semibold text-[#005b85] mb-2">Email</h3>
          <p className="text-[#0d0d0d]">jano.richard@jrsoft.hu</p>
        </a>

        <a
          href="tel:+36309988768"
          className="bg-[#fafafa] rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl hover:bg-gray-50 transition cursor-pointer"
        >
          <Phone className="text-[#005b85] w-10 h-10 mb-4" />
          <h3 className="text-lg font-semibold text-[#005b85] mb-2">Telefon</h3>
          <p className="text-[#0d0d0d]">+36 30 998 8768</p>
        </a>

        <a
          href="https://maps.app.goo.gl/BKrJhnQ1v8sPdJqb8"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#fafafa] rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl hover:bg-gray-50 transition cursor-pointer"
        >
          <MapPin className="text-[#005b85] w-10 h-10 mb-4" />
          <h3 className="text-lg font-semibold text-[#005b85] mb-2">Cím</h3>
          <p className="text-[0d0d0d]">8200 Veszprém, Orgona u. 3.</p>
        </a>
      </div>

      <div className="mt-12">
        <a
          href="mailto:jano.richard@jrsoft.hu"
          className="px-6 py-3 border-3 border-[#005b85] bg-[#fafafa] text-[#005b85] rounded-lg hover:bg-[#005b85] hover:text-[#fafafa] transition"
        >
          Írjon nekünk!
        </a>
      </div>
    </section>
  );
}
