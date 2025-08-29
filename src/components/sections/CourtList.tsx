"use client";

import { useEffect, useState } from "react";

const CourtList = () => {
  const [courts, setCourts] = useState<Array<Court>>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch("/mock/list_court.json")
      .then((res) => res.json())
      .then((data) => {
        setCourts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching courts:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Sân phổ biến</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courts.map((item, idx) => (
          <div key={idx}>
            <p>{item.id}</p>
            <p>{item.name}</p>
            <p>{item.sport}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourtList;
