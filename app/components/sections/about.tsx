"use client";
import Image from "next/image";

export default function about() {
  return (
    <section
      id="about"
      className="h-screen grid grid-cols-1 md:grid-cols-2 items-center justify-center px-6 md:px-20 pt-14 md:pt-0 bg-[#005b85]"
    >
      <article className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
        <p className="text-lg text-[#fafafa] underline decoration-[#fafafa] decoration-[3px]">
          Tudjon meg többet rólunk!
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-[#fafafa] leading-tight">
          Cégünkről
        </h1>
        <h2 className="text-[#fafafa] text-lg md:text-xl">
          Független tanácsadó szervezetként térítésmentes biztosítási
          tanácsadást nyújtunk az ügyfeleink részére és igényük szerint, a
          legkedvezőbb testreszabott biztosítási konstrukció megkeresése
          számunkra a kiemelt feladat.
        </h2>

        <div className="flex justify-center md:justify-start sm:flex-row mt-4 items-center">
          <a
            href="#contact"
            className="px-5 py-3 border-3 border-[#fafafa] bg-[#005b85] text-[#fafafa] rounded-lg hover:bg-[#fafafa] hover:text-[#0b0b0b] transition"
          >
            Kapcsolat
          </a>
        </div>
      </article>

      <div className="md:ml-15 w-full md:w-[300px] lg:w-[700px]  items-center">
        <Image
          src="/about.jpg"
          alt="About Image"
          width={500}
          height={400}
          className="object-cover rounded-lg w-full h-auto"
        />
      </div>
    </section>
  );
}
