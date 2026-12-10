// Página 404 global. Con dos layouts raíz (español e inglés) Next ya no tiene un layout común para el 404,
// así que esta página pone su propio <html lang="es"> y los mismos título y descripción que tenía antes.
import type { Metadata } from "next";
import { HTTPAccessErrorFallback } from "next/dist/client/components/http-access-fallback/error-fallback";

export const metadata: Metadata = {
  title: "Josep Mira Lozano · Dirección de fotografía y filmmaker",
  description: "Director de fotografía, filmmaker y editor.",
};

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <HTTPAccessErrorFallback status={404} message="This page could not be found." />
      </body>
    </html>
  );
}
