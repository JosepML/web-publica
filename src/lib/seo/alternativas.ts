import type { Metadata } from "next";
import { type Idioma, rutaEnIdioma } from "@/lib/rutas";
import { urlAbsoluta } from "./url";

/**
 * Canónica y versiones en otros idiomas de una página (etiquetas hreflang). `ruta` es la dirección de la página en `idioma`.
 * Con `soloEn`: la página solo existe en ese idioma (un artículo sin traducir, por ejemplo): no se anuncia el otro.
 */
export function alternativas(ruta: string, idioma: Idioma, soloEn?: Idioma): Metadata["alternates"] {
  const es = rutaEnIdioma(ruta, "es");
  const en = rutaEnIdioma(ruta, "en");
  return {
    canonical: urlAbsoluta(idioma === "en" ? en : es),
    languages: soloEn ? { [soloEn]: urlAbsoluta(soloEn === "en" ? en : es) } : { es: urlAbsoluta(es), en: urlAbsoluta(en), "x-default": urlAbsoluta(es) },
  };
}
