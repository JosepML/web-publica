"use client";

import { createContext, useContext } from "react";
import { type Idioma, type Rutas, rutasDe } from "@/lib/rutas";
import { type Traductor, traductorDe } from "@/lib/i18n/textos";

/** El idioma de la página que se está viendo. Lo fija el layout de cada idioma (raíz = español, /en = inglés). */
const Contexto = createContext<Idioma>("es");

export function ProveedorIdioma({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return <Contexto.Provider value={idioma}>{children}</Contexto.Provider>;
}

export const useIdioma = () => useContext(Contexto);
/** Direcciones de la web en el idioma de la página */
export const useRutas = (): Rutas => rutasDe(useContext(Contexto));
/** Traductor de los textos fijos (menú, botones, etiquetas): `t("Ver completo")` → «View full film» en inglés */
export const useT = (): Traductor => traductorDe(useContext(Contexto));
