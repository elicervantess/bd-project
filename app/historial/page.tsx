'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Search, FileText, PawPrint, Syringe, Calendar, Weight, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Historial {
  id: number;
  peso: number;
  observaciones: string;
  mascota: {
    id: number;
    nombre: string;
    especie: string;
    raza: string;
  };
  vacuna: {
    id: number;
    nombre: string;
  } | null;
  cita: {
    id: number;
    fecha: string;
    motivo: string;
  } | null;
  dueno: {
    nombres: string;
    apellidos: string;
  };
}

export default function HistorialPage() {
  const [historiales, setHistoriales] = useState<Historial[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/historialmedico');
      const data = await response.json();
      
      if (data.success) {
        setHistoriales(data.data);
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

  const formatearFecha = (fecha: string) => {
    try {
      return format(new Date(fecha), "dd 'de' MMMM, yyyy", { locale: es });
    } catch {
      return fecha;
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-white">
        <Navbar />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl font-extrabold text-emerald-900 mb-2">Historiales Médicos</h1>
                <p className="text-gray-600">{historiales.length} registros encontrados</p>
              </div>
              <button
                onClick={() => setShowResults(false)}
                className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl"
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
                {historiales.map((historial, index) => (
                  <motion.div
                    key={historial.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="h-3 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400" />
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
                            <FileText className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-gray-800">Historial #{historial.id}</h3>
                            <p className="text-sm text-gray-500">Registro médico</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start space-x-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
                          <PawPrint className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-amber-900 mb-1">Mascota</p>
                            <p className="text-gray-800 font-medium text-lg">{historial.mascota.nombre}</p>
                            <p className="text-sm text-gray-600">{historial.mascota.especie} • {historial.mascota.raza}</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                          <User className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-blue-900 mb-1">Propietario</p>
                            <p className="text-gray-800 font-medium">
                              {historial.dueno.nombres} {historial.dueno.apellidos}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-xl border border-purple-100">
                          <Weight className="w-5 h-5 text-purple-600 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-purple-900">Peso registrado</p>
                            <p className="text-gray-800 font-bold text-xl">{historial.peso} kg</p>
                          </div>
                        </div>

                        {historial.vacuna && (
                          <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-xl border border-green-100">
                            <Syringe className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-semibold text-green-900 mb-1">Vacuna aplicada</p>
                              <p className="text-gray-800 font-medium">{historial.vacuna.nombre}</p>
                            </div>
                          </div>
                        )}

                        {historial.cita && (
                          <div className="flex items-start space-x-3 p-4 bg-cyan-50 rounded-xl border border-cyan-100">
                            <Calendar className="w-5 h-5 text-cyan-600 mt-1 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-semibold text-cyan-900 mb-1">Cita relacionada</p>
                              <p className="text-gray-700 text-sm">{historial.cita.motivo}</p>
                              <p className="text-gray-600 text-xs mt-1">{formatearFecha(historial.cita.fecha)}</p>
                            </div>
                          </div>
                        )}

                        {historial.observaciones && (
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <p className="text-sm font-semibold text-gray-700 mb-2">Observaciones</p>
                            <p className="text-gray-800 text-sm leading-relaxed">{historial.observaciones}</p>
                          </div>
                        )}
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-white flex flex-col">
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
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-3xl blur-3xl opacity-40 animate-pulse" />
                <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                    <div className="text-center">
                      <FileText className="w-32 h-32 text-emerald-600 mx-auto mb-6" strokeWidth={1.5} />
                      <div className="grid grid-cols-3 gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
                          <FileText className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg">
                          <Syringe className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
                          <Weight className="w-6 h-6 text-white" />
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
              className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-transparent bg-clip-text"
            >
              Buscar Historiales
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl text-gray-600 mb-16"
            >
              Accede a los registros médicos de todas las mascotas
            </motion.p>

            <motion.button
              onClick={handleSearch}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="group relative px-12 py-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white text-xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center justify-center space-x-3">
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Buscando...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-7 h-7" />
                    <span>Buscar Todos los Historiales</span>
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
