'use client';

import { motion } from 'framer-motion';
import { Shield, Heart, Award, Zap, Stethoscope, Syringe, Activity, Microscope } from 'lucide-react';

const features = [
  { icon: Shield, title: 'Urgencias 24/7', description: 'Equipo preparado para cualquier emergencia con protocolos avanzados.', gradient: 'from-blue-600 via-cyan-500 to-teal-400' },
  { icon: Heart, title: 'Cuidado Integral', description: 'Bienestar físico y emocional en cada visita clínica.', gradient: 'from-cyan-500 via-blue-500 to-indigo-500' },
  { icon: Microscope, title: 'Laboratorio Propio', description: 'Resultados ágiles y precisos para diagnósticos confiables.', gradient: 'from-indigo-600 via-blue-600 to-cyan-400' },
  { icon: Award, title: 'Certificaciones', description: 'Calidad auditada bajo estándares internacionales (ISO).', gradient: 'from-blue-700 via-blue-500 to-cyan-500' },
  { icon: Zap, title: 'Tecnología Avanzada', description: 'Equipamiento digital de última generación para imágenes y monitoreo.', gradient: 'from-teal-500 via-cyan-500 to-blue-600' },
  { icon: Stethoscope, title: 'Especialistas', description: 'Profesionales en múltiples áreas coordinados para tu mascota.', gradient: 'from-blue-600 via-indigo-600 to-cyan-500' },
  { icon: Syringe, title: 'Vacunación Segura', description: 'Protocolos actualizados y trazabilidad completa de inmunizaciones.', gradient: 'from-cyan-600 via-blue-500 to-teal-500' },
  { icon: Activity, title: 'Seguimiento Digital', description: 'Historial clínico centralizado y accesible a la familia.', gradient: 'from-indigo-700 via-blue-600 to-cyan-500' }
];

export default function Features() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-white via-cyan-50/40 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg text-sm font-semibold mb-6">
            Excelencia Clínica
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-blue-900">
            Servicios que generan
            <span className="block bg-gradient-to-r from-cyan-500 via-blue-600 to-teal-500 bg-clip-text text-transparent">confianza</span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-base lg:text-lg">
            Un ecosistema clínico pensado para que tu mascota reciba lo mejor, desde prevención hasta tratamientos especializados.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-30 blur-xl transition-all`} />
                <div className="relative z-10 h-full rounded-3xl bg-white/90 backdrop-blur-sm border border-blue-100 shadow-lg hover:shadow-2xl transition-all p-7 flex flex-col">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.gradient} text-white flex items-center justify-center shadow-xl mb-6`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-blue-900 mb-3 tracking-tight">{f.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-grow">{f.description}</p>
                  <div className="mt-5 text-xs font-semibold text-cyan-600 inline-flex items-center gap-1">
                    Más detalles
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
