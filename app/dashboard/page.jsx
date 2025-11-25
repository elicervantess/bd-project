"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function Dashboard() {
  const [citas, setCitas] = useState([]);
  const [error, setError] = useState("");
  const params = useSearchParams();
  const vetId = params.get("v");

  useEffect(() => {
    if (vetId) fetchCitas();
  }, [vetId]);

  const fetchCitas = async () => {
    try {
      const res = await fetch(`/api/veterinario/citas?v=${vetId}`);
      if (!res.ok) throw new Error("Error al obtener citas");
      const data = await res.json();
      setCitas(data);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar las citas");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Citas del Veterinario #{vetId}</h1>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="space-y-4">
        {citas.map((cita) => (
          <div key={cita.id_cita} className="bg-white p-4 rounded-xl shadow">
            <p className="text-lg font-semibold">Mascota: {cita.mascota}</p>
            <p>{new Date(cita.fecha).toLocaleString()}</p>
            <p className="text-gray-700">{cita.motivo}</p>
            <p className="text-blue-600 font-medium">Estado: {cita.estado}</p>
          </div>
        ))}
        {citas.length === 0 && !error && (
          <p className="text-gray-500">No tiene citas registradas.</p>
        )}
      </div>
    </div>
  );
}
