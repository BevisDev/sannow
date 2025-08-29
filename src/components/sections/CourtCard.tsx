"use client";

import Image from "next/image";

const CourtCard = () => {
  return (
    <section
      className="group rounded-2xl overflow-hidden border bg-white shadow-sm hover:shadow-md transition"
      role="article"
      // aria-label={`Sân ${name}`}
    >
      {/* <div className="relative h-48 w-full">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
          {type}
        </span>
        <p className="text-green-600 font-semibold mt-2">{price}</p>
        <h3 className="font-bold mt-1">{name}</h3>
        <p className="text-gray-500 text-sm mt-1">{address}</p>
      </div> */}
    </section>
  );
};

export default CourtCard;
