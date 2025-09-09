"use client";
import Image from "next/image";

export default function card({
  name,
  imageSrc,
  title,
  description,
  icon,
}: {
  name?: string;
  imageSrc: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="bg-[#fafafa] rounded-2xl shadow-lg p-6 md:p-8 lg:p-10 flex flex-col items-center text-center hover:shadow-2xl transition w-full max-w-sm md:max-w-md lg:max-w-lg min-h-[280px] lg:min-h-[350px] mx-auto">
      {imageSrc ? (
        <div className="mb-4 w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 relative">
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            className="object-cover rounded-full"
          />
        </div>
      ) : icon ? (
        <div className="mb-4 text-[#005b85]">
          <div className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14">{icon}</div>
        </div>
      ) : null}

      {name && (
        <h2 className="text-lg md:text-xl lg:text-2xl font-semibold mb-1 text-[#005b85]">
          {name}
        </h2>
      )}

      <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-2 text-[#0d0d0d]">
        {title}
      </h3>

      {description && (
        <p className="text-[#0d0d0d] text-sm md:text-base lg:text-lg">{description}</p>
      )}
    </div>
  );
}
