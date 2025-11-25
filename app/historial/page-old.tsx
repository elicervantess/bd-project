'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Search, FileText, Activity, Pill, Syringe } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function HistorialPage() {
  const handleSearch = () => {
    console.log('Búsqueda de historial iniciada');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-white flex flex-col">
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
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 rounded-3xl blur-3xl opacity-40 animate-pulse" />
                <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center">
                    <div className="text-center">
                      <FileText className="w-32 h-32 text-indigo-600 mx-auto mb-6" strokeWidth={1.5} />
                      <div className="grid grid-cols-3 gap-3 mb-6 px-8">
                        <div className="flex flex-col gap-2">
                          <div className="h-2 bg-indigo-300 rounded-full" />
                          <div className="h-2 bg-indigo-200 rounded-full" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Activity className="w-8 h-8 text-blue-500 mx-auto" />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Pill className="w-6 h-6 text-indigo-500 mx-auto" />
                          <Syringe className="w-6 h-6 text-blue-500 mx-auto" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-indigo-900">Historial Médico</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            <h1 className="text-6xl lg:text-7xl font-extrabold text-blue-900 mb-6 tracking-tight">
              Historial Médico
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">Accede a los registros clínicos completos</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex justify-center"
          >
            <button
              onClick={handleSearch}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-all" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-500 hover:from-indigo-700 hover:via-blue-600 hover:to-cyan-600 flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all hover:scale-110 active:scale-95">
                <Search className="w-16 h-16 text-white" strokeWidth={2.5} />
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
