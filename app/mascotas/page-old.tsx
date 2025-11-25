'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { Search, PawPrint, Plus, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MascotasPage() {
  const [mascotas, setMascotas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/mascotas');
      const data = await response.json();
      
      if (data.success) {
        setMascotas(data.data);
        setShowResults(true);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Error al conectar con la base de datos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-white">
        <Navbar />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl font-extrabold text-blue-900 mb-2">Mascotas</h1>
                <p className="text-gray-600">{mascotas.length} mascotas encontradas</p>
              </div>
              <button
                onClick={() => setShowResults(false)}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
              >
                Nueva Búsqueda
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mascotas.map((mascota, index) => (
                <motion.div
                  key={mascota.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-blue-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                      <PawPrint className="w-8 h-8 text-white" />
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                      ID: {mascota.id}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">{mascota.nombre}</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><span className="font-semibold">Especie:</span> {mascota.especie}</p>
                    {mascota.raza && <p><span className="font-semibold">Raza:</span> {mascota.raza}</p>}
                    {mascota.edad && <p><span className="font-semibold">Edad:</span> {mascota.edad} años</p>}
                    <p><span className="font-semibold">Dueño:</span> {mascota.dueno || mascota.dueño}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {mascotas.length === 0 && !error && (
              <div className="text-center py-12">
                <PawPrint className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No hay mascotas registradas</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-white flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <div className="mb-12 flex justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 rounded-3xl blur-3xl opacity-40 animate-pulse" />
                <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                    <div className="text-center">
                      <PawPrint className="w-32 h-32 text-blue-500 mx-auto mb-6" />
                      <div className="flex gap-6 justify-center">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 shadow-lg" />
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-lg" />
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg" />
                      </div>
                      <p className="mt-6 text-2xl font-bold text-blue-900">Tus Compañeros</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            <h1 className="text-6xl lg:text-7xl font-extrabold text-blue-900 mb-6 tracking-tight">
              Mascotas
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">Gestiona el perfil de tus compañeros peludos</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex justify-center"
          >
            <button
              onClick={handleSearch}
              disabled={loading}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-all" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 hover:from-blue-700 hover:via-cyan-600 hover:to-teal-600 flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (
                  <Loader2 className="w-16 h-16 text-white animate-spin" strokeWidth={2.5} />
                ) : (
                  <Search className="w-16 h-16 text-white" strokeWidth={2.5} />
                )}
              </div>
            </button>
          </motion.div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 text-center"
            >
              <div className="inline-block px-6 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700">
                {error}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
