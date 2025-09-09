"use client";
import Card from "../card";
import { servicesData } from "../../data";

export default function services() {
  return (
    <section
      id="services"
      className="min-h-screen px-6 md:px-20 py-12 bg-[#fafafa] scroll-mt-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center text-[#005b85] mb-12">
        Szolgáltatásaink
      </h2>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-2 lg:gap-x-4">
        {servicesData.map(({ id, title, icon, description }) => (
          <Card
            key={id}
            imageSrc=""
            icon={icon}
            title={title}
            description={description}
          />
        ))}
      </div>
    </section>
  );
}
