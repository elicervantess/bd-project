import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VetCare Pro - Clínica Veterinaria Premium",
  description: "Sistema de gestión veterinaria profesional. Cuidado de primera clase para tus mascotas con tecnología de punta.",
  keywords: "veterinaria, clínica veterinaria, mascotas, citas veterinarias, cuidado animal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

