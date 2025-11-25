'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Search, PawPrint, Calendar, Phone, Mail, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  color: string;
  sexo: string;
  fechaNacimiento: string;
  dueno: {
    dni: string;
    nombres: string;
    apellidos: string;
    telefono: string;
    email: string;
  };
}

export default function MascotasPage() {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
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

  const calcularEdad = (fechaNacimiento: string) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    const edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      return edad - 1;
    }
    return edad;
  };

  const getEspecieColor = (especie: string) => {
    const especieLower = especie.toLowerCase();
    if (especieLower.includes('perro')) return 'from-amber-400 to-orange-500';
    if (especieLower.includes('gato')) return 'from-purple-400 to-pink-500';
    if (especieLower.includes('ave') || especieLower.includes('pájaro')) return 'from-cyan-400 to-blue-500';
    return 'from-green-400 to-teal-500';
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-white">
        <Navbar />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl font-extrabold text-blue-900 mb-2">Mascotas Registradas</h1>
                <p className="text-gray-600">{mascotas.length} mascotas encontradas</p>
              </div>
              <button
                onClick={() => setShowResults(false)}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                Nueva Búsqueda
              </button>
            </div>

            {error && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {mascotas.map((mascota, index) => (
                  <motion.div
                    key={mascota.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                  >
                    <div className={`h-3 bg-gradient-to-r ${getEspecieColor(mascota.especie)}`} />
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${getEspecieColor(mascota.especie)} flex items-center justify-center shadow-lg`}>
                            <PawPrint className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-800">{mascota.nombre}</h3>
                            <p className="text-sm text-gray-500">ID: {mascota.id}</p>
                          </div>
                        </div>
                        <Heart className="w-6 h-6 text-pink-400 group-hover:text-pink-500 transition-colors" />
                      </div>

                      <div className="space-y-3 mb-4">
                        <div className="flex items-center text-gray-700">
                          <span className="font-semibold min-w-[80px]">Especie:</span>
                          <span className="text-gray-600">{mascota.especie}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <span className="font-semibold min-w-[80px]">Raza:</span>
                          <span className="text-gray-600">{mascota.raza}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <span className="font-semibold min-w-[80px]">Color:</span>
                          <span className="text-gray-600">{mascota.color}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <span className="font-semibold min-w-[80px]">Sexo:</span>
                          <span className="text-gray-600">{mascota.sexo}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="font-semibold min-w-[78px]">Edad:</span>
                          <span className="text-gray-600">{calcularEdad(mascota.fechaNacimiento)} años</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Dueño:</p>
                        <p className="text-gray-800 font-medium mb-2">
                          {mascota.dueno.nombres} {mascota.dueno.apellidos}
                        </p>
                        <div className="space-y-1">
                          <div className="flex items-center text-sm text-gray-600">
                            <Phone className="w-4 h-4 mr-2 text-blue-500" />
                            {mascota.dueno.telefono}
                          </div>
                          {mascota.dueno.email && (
                            <div className="flex items-center text-sm text-gray-600">
                              <Mail className="w-4 h-4 mr-2 text-blue-500" />
                              {mascota.dueno.email}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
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
                      <PawPrint className="w-32 h-32 text-blue-600 mx-auto mb-6" strokeWidth={1.5} />
                      <div className="grid grid-cols-3 gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                          <PawPrint className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
                          <PawPrint className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
                          <PawPrint className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-transparent bg-clip-text"
            >
              Buscar Mascotas
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl text-gray-600 mb-16"
            >
              Explora todas las mascotas registradas en nuestra clínica
            </motion.p>

            <motion.button
              onClick={handleSearch}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="group relative px-12 py-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center justify-center space-x-3">
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Buscando...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-7 h-7" />
                    <span>Buscar Todas las Mascotas</span>
                  </>
                )}
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
