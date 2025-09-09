"use client";
import Image from "next/image";
export default function home() {
  return (
    <section
      id="home"
      className="h-screen grid grid-cols-1 md:grid-cols-2 items-center justify-center px-6 md:px-20 pt-15 md:pt-0 bg-[#fafafa]"
    >
      <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
        <p className="text-lg text-[#0d0d0d] text-decoration-line: underline decoration-[#005b85] decoration-[3px]">
          Köszöntünk az oldalon!
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#005b85] leading-tight">
          Biztonsági tanácsadás, szerződéskötés
        </h1>
        <h2 className="text-[0d0d0d] text-lg md:text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute
          irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
          fugiat nulla pariatur.
        </h2>

        <div className="flex space-x-4 justify-between sm:flex-row mt-4 items-center">
          <a
            href="#about"
            className="px-5 py-3 md: border-3 border-[#005b85] bg-[#fafafa] text-[#005b85] rounded-lg hover:bg-[#005b85] hover:text-[#fafafa] transition"
          >
            Tudj meg többet!
          </a>
          <a
            href="#contact"
            className="px-5 py-3 border-3 border-[#005b85] bg-[#fafafa] text-[#005b85] rounded-lg hover:bg-[#005b85] hover:text-[#fafafa] transition"
          >
            Kapcsolat
          </a>
        </div>
      </div>

       <div className="md:ml-15 w-full md:w-[300px] lg:w-[700px]  items-center">
               <Image
                 src="/hero.jpg"
                 alt="Hero Image"
                 width={500}
                 height={400}
                 className="object-cover rounded-lg w-full h-auto"
               />
             </div>
    </section>
  );
}
