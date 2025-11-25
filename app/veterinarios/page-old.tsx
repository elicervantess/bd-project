'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Search, Stethoscope, Award, HeartPulse, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function VeterinariosPage() {
  const handleSearch = () => {
    console.log('Búsqueda de veterinarios iniciada');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-white flex flex-col">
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
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 rounded-3xl blur-3xl opacity-40 animate-pulse" />
                <div className="relative w-80 h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center">
                    <div className="text-center">
                      <Stethoscope className="w-32 h-32 text-teal-600 mx-auto mb-6" strokeWidth={1.5} />
                      <div className="flex gap-4 justify-center mb-6">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg">
                          <Award className="w-7 h-7 text-white" />
                        </div>
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
                          <HeartPulse className="w-7 h-7 text-white" />
                        </div>
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg">
                          <UserCheck className="w-7 h-7 text-white" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-teal-900">Especialistas</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            <h1 className="text-6xl lg:text-7xl font-extrabold text-blue-900 mb-6 tracking-tight">
              Veterinarios
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">Encuentra a nuestros especialistas certificados</p>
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
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-all" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-teal-600 via-cyan-500 to-blue-500 hover:from-teal-700 hover:via-cyan-600 hover:to-blue-600 flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all hover:scale-110 active:scale-95">
                <Search className="w-16 h-16 text-white" strokeWidth={2.5} />
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
