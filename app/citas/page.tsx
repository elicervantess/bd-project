'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Search, Calendar, Clock, User, PawPrint, Stethoscope } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Cita {
  id: number;
  fecha: string;
  motivo: string;
  estado: string;
  veterinario: {
    id: number;
    nombres: string;
    apellidos: string;
    especialidad: string;
  };
  mascota: {
    id: number;
    nombre: string;
    especie: string;
    raza: string;
  };
  dueno: {
    nombres: string;
    apellidos: string;
    telefono: string;
  };
}

export default function CitasPage() {
  const [citas, setCitas] = useState<Cita[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/citas');
      const data = await response.json();
      
      if (data.success) {
        setCitas(data.data);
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

  const getEstadoColor = (estado: string) => {
    const estadoLower = estado.toLowerCase();
    if (estadoLower.includes('confirmada') || estadoLower.includes('programada')) return 'bg-green-100 text-green-800 border-green-200';
    if (estadoLower.includes('pendiente')) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (estadoLower.includes('cancelada')) return 'bg-red-100 text-red-800 border-red-200';
    if (estadoLower.includes('completada')) return 'bg-blue-100 text-blue-800 border-blue-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatearFecha = (fecha: string) => {
    try {
      return format(new Date(fecha), "dd 'de' MMMM, yyyy 'a las' HH:mm", { locale: es });
    } catch {
      return fecha;
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-white">
        <Navbar />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl font-extrabold text-cyan-900 mb-2">Citas Registradas</h1>
                <p className="text-gray-600">{citas.length} citas encontradas</p>
              </div>
              <button
                onClick={() => setShowResults(false)}
                className="px-6 py-3 bg-cyan-600 text-white rounded-xl hover:bg-cyan-700 transition-all shadow-lg hover:shadow-xl"
              >
                Nueva Búsqueda
              </button>
            </div>

            {error && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnimatePresence>
                {citas.map((cita, index) => (
                  <motion.div
                    key={cita.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="h-3 bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400" />
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
                            <Calendar className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-gray-800">Cita #{cita.id}</h3>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                              <Clock className="w-4 h-4 mr-1" />
                              {formatearFecha(cita.fecha)}
                            </div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getEstadoColor(cita.estado)}`}>
                          {cita.estado}
                        </span>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 rounded-xl">
                          <p className="text-sm font-semibold text-blue-900 mb-2">Motivo de la cita:</p>
                          <p className="text-gray-700">{cita.motivo}</p>
                        </div>

                        <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl">
                          <PawPrint className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Mascota:</p>
                            <p className="text-gray-800 font-medium">{cita.mascota.nombre}</p>
                            <p className="text-sm text-gray-600">{cita.mascota.especie} • {cita.mascota.raza}</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl">
                          <Stethoscope className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Veterinario:</p>
                            <p className="text-gray-800 font-medium">
                              {cita.veterinario.nombres} {cita.veterinario.apellidos}
                            </p>
                            <p className="text-sm text-gray-600">{cita.veterinario.especialidad}</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-xl">
                          <User className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-gray-700">Dueño:</p>
                            <p className="text-gray-800 font-medium">
                              {cita.dueno.nombres} {cita.dueno.apellidos}
                            </p>
                            <p className="text-sm text-gray-600">{cita.dueno.telefono}</p>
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
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-white flex flex-col">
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
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 rounded-3xl blur-3xl opacity-40 animate-pulse" />
                <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center">
                    <div className="text-center">
                      <Calendar className="w-32 h-32 text-cyan-600 mx-auto mb-6" strokeWidth={1.5} />
                      <div className="grid grid-cols-3 gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
                          <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg">
                          <Clock className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center shadow-lg">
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
              className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-transparent bg-clip-text"
            >
              Buscar Citas
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl text-gray-600 mb-16"
            >
              Consulta todas las citas programadas en la clínica
            </motion.p>

            <motion.button
              onClick={handleSearch}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="group relative px-12 py-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center justify-center space-x-3">
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Buscando...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-7 h-7" />
                    <span>Buscar Todas las Citas</span>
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
