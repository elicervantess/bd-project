'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-950 to-gray-900" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <div className="relative w-28 h-16">
                <Image
                  src="/images/logo.png"
                  alt="VetCare Pro"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-md">
              Clínica veterinaria certificada ISO 9001 con más de 15 años de experiencia brindando 
              cuidado excepcional con tecnología de vanguardia.
            </p>
            <div className="flex items-center space-x-3">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors"
              >
                <span className="text-lg">📘</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="#"
                className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center hover:bg-pink-500 transition-colors"
              >
                <span className="text-lg">📷</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="#"
                className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition-colors"
              >
                <span className="text-lg">🐦</span>
              </motion.a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-white">Servicios</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/mascotas" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center space-x-2 group text-sm">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  <span>Gestión de Mascotas</span>
                </Link>
              </li>
              <li>
                <Link href="/citas" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center space-x-2 group text-sm">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  <span>Agendar Citas</span>
                </Link>
              </li>
              <li>
                <Link href="/historial" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center space-x-2 group text-sm">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  <span>Historial Médico</span>
                </Link>
              </li>
              <li>
                <Link href="/veterinarios" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center space-x-2 group text-sm">
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  <span>Veterinarios</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-white">Horarios</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Lunes - Viernes:</span>
                <span className="text-cyan-400 font-semibold">8:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sábados:</span>
                <span className="text-cyan-400 font-semibold">9:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Domingos:</span>
                <span className="text-cyan-400 font-semibold">10:00 - 16:00</span>
              </li>
              <li className="pt-2 border-t border-gray-800">
                <span className="text-amber-400 font-bold">Emergencias 24/7</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-white">Contacto</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="tel:+521234567890" className="hover:text-cyan-400 transition-colors">
                  📞 +52 123 456 7890
                </a>
              </li>
              <li>
                <a href="mailto:info@vetcarepro.com" className="hover:text-cyan-400 transition-colors">
                  ✉️ info@vetcarepro.com
                </a>
              </li>
              <li className="pt-2">
                📍 Av. Principal #123<br />
                <span className="ml-4">Ciudad, Estado, CP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-xs text-center md:text-left">
            © 2025 VetCare Pro. Todos los derechos reservados.
          </p>
          <p className="text-gray-400 text-xs flex items-center space-x-1">
            <span>Hecho con</span>
            <Heart className="w-3 h-3 text-red-500 fill-current" />
            <span>para tus mascotas</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
