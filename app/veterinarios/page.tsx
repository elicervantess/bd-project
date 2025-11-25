'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Search, Stethoscope, Phone, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Veterinario {
  id: number;
  nombres: string;
  apellidos: string;
  telefono: string;
  especialidad: string;
}

export default function VeterinariosPage() {
  const [veterinarios, setVeterinarios] = useState<Veterinario[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/veterinarios');
      const data = await response.json();
      
      if (data.success) {
        setVeterinarios(data.data);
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

  const getEspecialidadColor = (especialidad: string) => {
    const especialidadLower = especialidad.toLowerCase();
    if (especialidadLower.includes('cirugía') || especialidadLower.includes('cirugia')) return 'from-red-400 to-pink-500';
    if (especialidadLower.includes('dermatología') || especialidadLower.includes('dermatologia')) return 'from-purple-400 to-indigo-500';
    if (especialidadLower.includes('cardiología') || especialidadLower.includes('cardiologia')) return 'from-rose-400 to-red-500';
    if (especialidadLower.includes('oftalmología') || especialidadLower.includes('oftalmologia')) return 'from-blue-400 to-cyan-500';
    if (especialidadLower.includes('general')) return 'from-green-400 to-teal-500';
    return 'from-indigo-400 to-purple-500';
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
        <Navbar />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl font-extrabold text-indigo-900 mb-2">Veterinarios Registrados</h1>
                <p className="text-gray-600">{veterinarios.length} veterinarios encontrados</p>
              </div>
              <button
                onClick={() => setShowResults(false)}
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl"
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
                {veterinarios.map((vet, index) => (
                  <motion.div
                    key={vet.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                  >
                    <div className={`h-3 bg-gradient-to-r ${getEspecialidadColor(vet.especialidad)}`} />
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getEspecialidadColor(vet.especialidad)} flex items-center justify-center shadow-lg`}>
                            <Stethoscope className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-semibold">ID: {vet.id}</p>
                          </div>
                        </div>
                        <Award className="w-6 h-6 text-yellow-500 group-hover:text-yellow-600 transition-colors" />
                      </div>

                      <div className="mb-4">
                        <h3 className="text-2xl font-bold text-gray-800 mb-1">
                          {vet.nombres}
                        </h3>
                        <h4 className="text-xl font-bold text-gray-700 mb-3">
                          {vet.apellidos}
                        </h4>
                        
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                          <Award className="w-4 h-4 mr-2 text-indigo-600" />
                          <span className="text-sm font-semibold text-indigo-900">{vet.especialidad}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100">
                        <div className="flex items-center text-gray-700">
                          <Phone className="w-5 h-5 mr-3 text-indigo-500 flex-shrink-0" />
                          <div>
                            <p className="text-xs text-gray-500 font-semibold">Teléfono</p>
                            <p className="text-sm font-medium">{vet.telefono}</p>
                          </div>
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white flex flex-col">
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
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-3xl blur-3xl opacity-40 animate-pulse" />
                <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                    <div className="text-center">
                      <Stethoscope className="w-32 h-32 text-indigo-600 mx-auto mb-6" strokeWidth={1.5} />
                      <div className="grid grid-cols-3 gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center shadow-lg">
                          <Stethoscope className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center shadow-lg">
                          <Award className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center shadow-lg">
                          <Stethoscope className="w-6 h-6 text-white" />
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
              className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-transparent bg-clip-text"
            >
              Buscar Veterinarios
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl text-gray-600 mb-16"
            >
              Conoce a nuestro equipo de profesionales veterinarios
            </motion.p>

            <motion.button
              onClick={handleSearch}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="group relative px-12 py-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center justify-center space-x-3">
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Buscando...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-7 h-7" />
                    <span>Buscar Todos los Veterinarios</span>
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
