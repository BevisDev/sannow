"use client";

import { useEffect, useState } from "react";

const Menu = () => {
  const [active, setActive] = useState(1);
  const [sports, setSports] = useState<Array<Sport>>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch("/mock/sports.json")
      .then((res) => res.json())
      .then((data) => {
        setSports(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching courts:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="flex items-center gap-4 overflow-x-auto rounded-lg border bg-white p-2 shadow-sm"></section>
  );
};

export default Menu;
