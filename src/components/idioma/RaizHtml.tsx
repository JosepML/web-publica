import { Cormorant_Garamond, Inter } from "next/font/google";
import type { Idioma } from "@/lib/rutas";
import "@/app/globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sans = Inter({
  variable: "--font-sans-face",
  subsets: ["latin"],
});

/** <html> y <body> de la web, en el idioma de cada versión (raíz = español, /en = inglés) */
export function RaizHtml({ lang, children }: Readonly<{ lang: Idioma; children: React.ReactNode }>) {
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
