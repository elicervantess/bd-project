'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Phone } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600" />
      <div className="absolute inset-0 bg-[url('/images/hero.png')] opacity-5 bg-cover bg-center" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight">
            ¿Listo para darle lo mejor a tu mascota?
          </h2>
          <p className="text-lg lg:text-xl text-white/95 max-w-3xl mx-auto">
            Agenda una cita hoy y descubre por qué somos la mejor opción para el cuidado de tu mejor amigo
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-6">
            <Link href="/citas">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-white/30 transition-all"
              >
                <span className="flex items-center space-x-3">
                  <Calendar className="w-6 h-6" />
                  <span>Agendar Ahora</span>
                </span>
              </motion.button>
            </Link>
            <motion.a
              href="tel:+521234567890"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white/10 backdrop-blur-xl border-2 border-white text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
            >
              <span className="flex items-center space-x-3">
                <Phone className="w-6 h-6" />
                <span>Llamar 24/7</span>
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
