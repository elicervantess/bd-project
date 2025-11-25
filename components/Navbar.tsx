'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Phone, Home, PawPrint, Calendar, FileText, Stethoscope } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.95)']
  );
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(8px)', 'blur(20px)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Inicio', icon: Home },
    { href: '/mascotas', label: 'Mascotas', icon: PawPrint },
    { href: '/citas', label: 'Citas', icon: Calendar },
    { href: '/historial', label: 'Historial', icon: FileText },
    { href: '/veterinarios', label: 'Veterinarios', icon: Stethoscope },
  ];

  return (
    <>
      <motion.nav
        style={{ 
          backgroundColor,
          backdropFilter: backdropBlur,
          WebkitBackdropFilter: backdropBlur
        }}
        className={cn(
          'w-full transition-all duration-500',
          isScrolled ? 'shadow-2xl shadow-blue-500/10' : 'shadow-lg shadow-blue-500/5'
        )}
      >
        <div className="max-w-[1800px] mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo MÁS GRANDE */}
            <Link href="/" className="relative group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="relative w-28 h-16 lg:w-32 lg:h-20">
                  <Image
                    src="/images/logo.png"
                    alt="VetCare Pro Logo"
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation - MÁS SEPARADA */}
            <div className="hidden lg:flex items-center gap-20">
              {navLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <Link key={link.href} href={link.href}>
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -2 }}
                      className="group relative px-4 py-2"
                    >
                      {/* Fondo gradiente en hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0.5 bg-white rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Contenido */}
                      <div className="relative flex items-center space-x-3">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-5 h-5 text-gray-700 group-hover:text-blue-600 transition-colors duration-300" />
                        </motion.div>
                        <span className="font-bold text-base text-gray-700 group-hover:text-blue-600 transition-colors duration-300">
                          {link.label}
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                );
              })}
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden lg:flex items-center">
              <Link href="/citas">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg hover:shadow-xl hover:from-blue-500 hover:to-cyan-400 transition-all duration-300"
                >
                  <span className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Agendar Cita</span>
                  </span>
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          x: isMobileMenuOpen ? 0 : '100%',
          opacity: isMobileMenuOpen ? 1 : 0
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-24 right-0 bottom-0 w-full max-w-sm bg-white/95 backdrop-blur-2xl z-40 lg:hidden shadow-2xl"
      >
        <div className="flex flex-col h-full p-8 space-y-4">
          {navLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.div
                key={link.href}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group relative flex items-center space-x-4 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 transition-all duration-300"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {link.label}
                  </span>
                </Link>
              </motion.div>
            );
          })}
          
          <Link href="/citas" onClick={() => setIsMobileMenuOpen(false)}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-8 px-8 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-2xl shadow-blue-500/50"
            >
              <span className="flex items-center justify-center space-x-2">
                <Phone className="w-5 h-5" />
                <span>Agendar Cita</span>
              </span>
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
        />
      )}

      <style jsx global>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </>
  );
}
