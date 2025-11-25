'use client';

import { motion } from 'framer-motion';
import { PawPrint, Calendar, Users, Star } from 'lucide-react';

const stats = [
  { value: '2,500+', label: 'Mascotas Felices', icon: PawPrint },
  { value: '150+', label: 'Citas Mensuales', icon: Calendar },
  { value: '12', label: 'Veterinarios', icon: Users },
  { value: '98%', label: 'Satisfacción', icon: Star },
];

export default function Stats() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-blue-50/40 to-white">
      <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(circle_at_center,white,transparent)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-3xl bg-white shadow-md hover:shadow-xl border border-blue-100/60 hover:border-cyan-200 transition-all p-6 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 p-3 text-white shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                  <motion.div
                    className="text-xs font-semibold text-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={false}
                  >
                    + crecimiento
                  </motion.div>
                </div>
                <div className="text-3xl font-extrabold tracking-tight text-blue-900 mb-1">{s.value}</div>
                <div className="text-sm font-medium text-gray-600">{s.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
