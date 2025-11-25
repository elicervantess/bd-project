'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full pt-20 lg:pt-24 h-[calc(100vh-5rem)] lg:h-[calc(100vh-5rem)]">
      {/* Imagen de fondo */}
      <Image
        src="/images/hero.png"
        alt="Hero Veterinaria"
        fill
        className="object-cover object-center"
        priority
        quality={100}
      />
      {/* Overlay sutil para mejorar contraste si luego se agrega contenido */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-blue-900/10 to-transparent pointer-events-none" />
    </section>
  );
}
