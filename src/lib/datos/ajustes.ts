import { filas, type Idioma } from "./cliente";
import type { Ajustes } from "./tipos";

/** Valores por defecto: la web nunca se queda sin nombre ni contacto aunque falte la fila */
const PREDETERMINADOS: Ajustes = {
  nombre: "Josep Mira Lozano",
  lema: "Dirección de fotografía, filmmaker y edición",
  correo: "josep.mira@gmail.com",
  whatsapp: "34618867115",
  disponible: true,
  ubicacion: "Alicante",
  redes: {},
};

/** Textos de los ajustes que cambian de idioma (el resto, contacto y redes, es común) */
const PREDETERMINADOS_EN: Partial<Ajustes> = {
  lema: "Cinematography, filmmaking and editing",
  ubicacion: "Alicante, Spain",
};

/** Ajustes generales de la web (fila `sitio` de la tabla `ajustes`; en inglés se le suma lo de `sitio_en`) */
export async function getAjustes(idioma: Idioma = "es"): Promise<Ajustes> {
  const todas = await filas("ajustes");
  const valor = (todas.find((f) => f.clave === "sitio")?.valor ?? {}) as Partial<Ajustes>;
  const enIngles = idioma === "en" ? ({ ...PREDETERMINADOS_EN, ...((todas.find((f) => f.clave === "sitio_en")?.valor ?? {}) as Partial<Ajustes>) }) : {};
  return { ...PREDETERMINADOS, ...valor, ...enIngles, redes: { ...PREDETERMINADOS.redes, ...(valor.redes ?? {}) } };
}
