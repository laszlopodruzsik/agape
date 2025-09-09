"use client";
import Card from "../card";
import { colleaguesData } from "../../data";

export default function colleagues() {
  return (
    <section
      id="colleagues"
      className="min-h-screen px-6 md:px-20 py-12 bg-[#005b85] scroll-mt-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center text-[#fafafa] mb-12">
        Munkatársaink
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-2 lg:gap-x-4">
        {colleaguesData.map(({ id, title, imageSrc, name, description }) => (
          <div
            key={id}
            className={
              title === "Felsővezető"
                ? "col-span-1 sm:col-span-2 lg:col-span-3 flex justify-center order-first"
                : ""
            }
          >
            <Card
              imageSrc={imageSrc}
              icon={""}
              key={id}
              title={title}
              name={name}
              description={description}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
