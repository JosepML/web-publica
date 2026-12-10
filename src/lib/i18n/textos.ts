// Textos fijos de la web (menú, botones, etiquetas, avisos) en cada idioma.
//
// Se escribe el texto en español tal cual aparece en la web y el diccionario lo cambia por su versión en inglés:
//   t("Ver completo")                      → «Watch the full film» en /en
//   t("Ver el vídeo de {titulo}", { titulo })
// Si un texto no está en el diccionario sale en español: nada se rompe, solo queda sin traducir (el script
// `npm run i18n:faltan` los lista). Los textos que edita Josep (proyectos, servicios, páginas) NO van aquí: están en la
// base de datos, con su versión en inglés al lado.

import type { Idioma } from "@/lib/rutas";
import { EN } from "./diccionario-en";

export type Traductor = (texto: string, datos?: Record<string, string | number>) => string;

const rellenar = (texto: string, datos?: Record<string, string | number>) =>
  datos ? texto.replace(/\{(\w+)\}/g, (m, k: string) => (k in datos ? String(datos[k]) : m)) : texto;

const traductorEs: Traductor = (texto, datos) => rellenar(texto, datos);
const traductorEn: Traductor = (texto, datos) => rellenar(EN[texto] ?? texto, datos);

export const traductorDe = (idioma: Idioma): Traductor => (idioma === "en" ? traductorEn : traductorEs);

/** Textos que se usan en servidor (páginas, metadatos) */
export const traducir = (idioma: Idioma, texto: string, datos?: Record<string, string | number>) => traductorDe(idioma)(texto, datos);
