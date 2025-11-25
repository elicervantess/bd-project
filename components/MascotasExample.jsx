'use client';

import { useState, useEffect } from 'react';

export default function MascotasExample() {
  const [mascotas, setMascotas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar mascotas al montar el componente
  useEffect(() => {
    fetchMascotas();
  }, []);

  const fetchMascotas = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/mascotas');
      const data = await response.json();
      
      if (data.success) {
        setMascotas(data.data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Error al cargar mascotas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (mascotaData) => {
    try {
      const response = await fetch('/api/mascotas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mascotaData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setMascotas([data.data, ...mascotas]);
        alert('Mascota creada exitosamente!');
      } else {
        alert('Error: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error al crear mascota');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de eliminar esta mascota?')) return;
    
    try {
      const response = await fetch(`/api/mascotas/${id}`, {
        method: 'DELETE'
      });
      
      const data = await response.json();
      
      if (data.success) {
        setMascotas(mascotas.filter(m => m.id !== id));
        alert('Mascota eliminada exitosamente!');
      } else {
        alert('Error: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error al eliminar mascota');
    }
  };

  const handleUpdate = async (id, updatedData) => {
    try {
      const response = await fetch(`/api/mascotas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setMascotas(mascotas.map(m => m.id === id ? data.data : m));
        alert('Mascota actualizada exitosamente!');
      } else {
        alert('Error: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error al actualizar mascota');
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Mis Mascotas</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mascotas.map(mascota => (
          <div key={mascota.id} className="border rounded-lg p-4 shadow">
            <h3 className="text-xl font-semibold">{mascota.nombre}</h3>
            <p className="text-gray-600">{mascota.especie} - {mascota.raza}</p>
            <p className="text-sm text-gray-500">Edad: {mascota.edad} años</p>
            <p className="text-sm text-gray-500">Dueño: {mascota.dueno}</p>
            
            <div className="mt-4 flex gap-2">
              <button 
                onClick={() => handleUpdate(mascota.id, { ...mascota, edad: mascota.edad + 1 })}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Editar
              </button>
              <button 
                onClick={() => handleDelete(mascota.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => handleCreate({
          nombre: 'Nueva Mascota',
          especie: 'Perro',
          raza: 'Mestizo',
          edad: 1,
          dueno: 'Usuario Test'
        })}
        className="mt-6 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        + Agregar Mascota de Prueba
      </button>
    </div>
  );
}
