"use client";

export default function footer() {
  return (
    <footer className="bg-[#005b85] text-[#fafafa] px-6 md:px-20 py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left mb-8">
        Elérhetőségek:
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
        <a href="tel:+36309988768">
          <p className="font-semibold">Telefon</p>
          <p className="text-sm">+36 30 998 8768</p>
        </a>

        <a href="mailto:jano.richard@jrsoft.hu">
          <p className="font-semibold">Email</p>
          <p className="text-sm">jano.richard@jrsoft.hu</p>
        </a>

        <a
          href="https://maps.app.goo.gl/BKrJhnQ1v8sPdJqb8"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="font-semibold">Cím</p>
          <p className="text-sm">8200 Veszprém, Orgona u. 3.</p>
        </a>
      </div>

      <div className="border-t border-[fafafa] mt-8 pt-6 text-center text-sm">
        <p>© {new Date().getFullYear()} Agape. Minden jog fenntartva.</p>
      </div>
    </footer>
  );
}
