'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'María G.', pet: 'Max (Labrador)', comment: 'Atención impecable y humana. Max se recuperó rapidísimo.', image: '/images/hero.png' },
  { name: 'Carlos R.', pet: 'Luna (Gato)', comment: 'El seguimiento clínico digital me da muchísima tranquilidad.', image: '/images/hero.png' },
  { name: 'Ana M.', pet: 'Rocky (Husky)', comment: 'Equipamiento de primera y diagnósticos confiables.', image: '/images/hero.png' },
  { name: 'Laura P.', pet: 'Nina (Beagle)', comment: 'Protocolos de vacunación claros y ordenados.', image: '/images/hero.png' }
];

export default function Testimonials() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-white via-blue-50/50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg text-sm font-semibold mb-6">
            Testimonios Reales
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-blue-900">
            Historias de
            <span className="block bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">confianza</span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-base lg:text-lg">
            Familias que viven la experiencia de una clínica centrada en su mascota.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 opacity-0 group-hover:opacity-20 blur-xl transition" />
              <div className="relative z-10 h-full rounded-3xl bg-white/90 backdrop-blur-sm border border-amber-100 shadow-lg hover:shadow-2xl transition-all p-7 flex flex-col">
                <div className="flex items-center mb-4 gap-3">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden ring-4 ring-amber-400/30 shadow-md">
                    <Image src={t.image} alt={t.name} fill className="object-cover" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-blue-900">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.pet}</div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-5 flex-grow">“{t.comment}”</p>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
