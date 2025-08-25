"use client";

import useApi from "hooks/useAPi";
import { useState } from "react";

const Menu = () => {
  const [active, setActive] = useState(1);

  return (
    <section className="flex items-center gap-4 overflow-x-auto rounded-lg border bg-white p-2 shadow-sm">
      {sports.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition 
            ${
              active === item.id
                ? "bg-green-100 text-green-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
        >
          {/* <span className="text-lg">{sport.icon}</span> */}
          {item.name}
        </button>
      ))}
    </section>
  );
};

export default Menu;
