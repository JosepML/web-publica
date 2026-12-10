// Lectura de la base de datos para la web pública estática. Solo en el build.
//
// - Cliente de Supabase con la clave pública y SIN sesión: la web pública ve exactamente lo que ve un
//   visitante (la RLS ya filtra lo publicado).
// - En export estático, cada tabla se lee durante la generación de páginas.

import { createClient } from "@supabase/supabase-js";
import { readFile } from "node:fs/promises";
import type { Database } from "@/lib/supabase/tipos";
export { urlBucket } from "./url";

export type NombreTabla = keyof Database["public"]["Tables"];
export type Fila<T extends NombreTabla> = Database["public"]["Tables"][T]["Row"];

/** Etiqueta de caché de todo el contenido */
export const ETIQUETA_CONTENIDO = "contenido";
/** Etiqueta de caché de una tabla */
export const etiquetaTabla = (tabla: NombreTabla) => `tabla:${tabla}`;

export const REVALIDAR = 60;

// Tablas con borrador y publicado: la RLS ya lo filtra, pero se pide explícitamente para que el resultado
// no dependa de quién lea (y para que el archivo de prueba se comporte igual)
const CON_ESTADO = new Set<NombreTabla>(["servicios", "proyectos", "articulos", "paginas", "clientes", "opiniones", "canales"]);

// Tablas con una fila por idioma (columna `idioma`, enlazadas por `grupo`). Cada idioma se lee por separado,
// para que una traducción nunca se mezcle con el original ni salga duplicada.
const CON_IDIOMA = new Set<NombreTabla>(["servicios", "proyectos", "articulos", "paginas", "opiniones", "canales", "tipos_proyecto", "categorias_articulo"]);

export type Idioma = "es" | "en";
export const IDIOMA_PREDETERMINADO: Idioma = "es";

/**
 * Campos que se traducen en cada tabla. Todo lo demás (imágenes, orden, años, ids de YouTube, direcciones web...)
 * sale siempre de la fila en español: así una traducción solo puede cambiar textos, nunca romper la ficha.
 */
const TRADUCIBLES: Partial<Record<NombreTabla, string[]>> = {
  servicios: ["nombre", "frase", "resumen", "mirada", "titulo_mirada", "aporto", "para_quien", "con_quien", "pasos", "preguntas", "llamada", "seo_titulo", "seo_descripcion"],
  proyectos: ["titulo", "papel", "tarjeta", "historia", "mi_papel", "como_lo_hicimos", "el_reto", "el_resultado", "frase", "titulos_seccion", "premios", "galeria", "detras_de_camaras", "videos", "seo_titulo", "seo_descripcion"],
  paginas: ["titulo", "seo_titulo", "seo_descripcion"],
  articulos: ["titulo", "extracto", "contenido", "seo_titulo", "seo_descripcion"],
  opiniones: ["texto", "contexto"],
  canales: ["nombre", "texto", "cifra"],
  tipos_proyecto: ["nombre"],
  categorias_articulo: ["nombre"],
};

/** Un campo «vacío» no pisa al español: cae al texto original */
const vacio = (v: unknown) =>
  v === null || v === undefined || (typeof v === "string" && v.trim() === "") || (Array.isArray(v) && v.length === 0) || (typeof v === "object" && !Array.isArray(v) && Object.keys(v as object).length === 0);

type Cruda = Record<string, unknown>;

let traducciones: Record<string, Cruda[]> | null | undefined;
/** Archivo local con traducciones (JM_TRADUCCIONES) para ver el inglés antes de cargarlo en la base de datos */
async function filasLocales(tabla: NombreTabla): Promise<Cruda[]> {
  const ruta = process.env.JM_TRADUCCIONES;
  if (!ruta) return [];
  traducciones ??= JSON.parse(await readFile(ruta, "utf8")) as Record<string, Cruda[]>;
  return traducciones[tabla] ?? [];
}

/** Clave natural de una fila: con ella casan las filas del archivo local (sin `grupo`) con su original en español */
const CLAVE_NATURAL: Partial<Record<NombreTabla, string>> = { opiniones: "autor", canales: "nombre" };
const claveDe = (tabla: NombreTabla, f: Cruda) => f[CLAVE_NATURAL[tabla] ?? "slug"];

const publicada = (tabla: NombreTabla, f: Cruda) => !CON_ESTADO.has(tabla) || f.estado === "publicado" || f.estado === undefined;

let supabase: ReturnType<typeof createClient<Database>> | null = null;

function cliente() {
  supabase ??= createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return supabase;
}

async function leerCruda(tabla: NombreTabla, idioma: Idioma): Promise<Cruda[]> {
  const prueba = process.env.JM_DATOS_PRUEBA;
  if (prueba) {
    const todo = JSON.parse(await readFile(prueba, "utf8")) as Record<string, Cruda[]>;
    const lista = todo[tabla] ?? [];
    const delIdioma = CON_IDIOMA.has(tabla) ? lista.filter((f) => ((f.idioma as string) ?? "es") === idioma) : lista;
    return CON_ESTADO.has(tabla) ? delIdioma.filter((f) => f.estado === "publicado") : delIdioma;
  }
  let consulta = cliente().from(tabla).select("*");
  if (CON_IDIOMA.has(tabla)) consulta = consulta.eq("idioma" as never, idioma as never);
  const { data, error } = await (CON_ESTADO.has(tabla) ? consulta.eq("estado" as never, "publicado" as never) : consulta);
  if (error) throw new Error(`No se pudo leer «${tabla}» de la base de datos: ${error.message}`);
  return (data ?? []) as unknown as Cruda[];
}

async function leer<T extends NombreTabla>(tabla: T, idioma: Idioma): Promise<Fila<T>[]> {
  const es = await leerCruda(tabla, "es");
  // Tablas sin idioma (bloques, ajustes...): las filas de la base de datos y, si las hay, las del archivo local
  if (!CON_IDIOMA.has(tabla)) return [...es, ...(await filasLocales(tabla))] as unknown as Fila<T>[];
  if (idioma === "es") return es as unknown as Fila<T>[];
  // Inglés: cada fila en español, con sus textos sustituidos por los de su traducción (misma `grupo`) cuando existen.
  // La fila conserva el id del español (de él cuelgan proyectos, servicios y bloques); el de la traducción va en `id_idioma`.
  const en = [...(await leerCruda(tabla, idioma)), ...(await filasLocales(tabla)).filter((f) => publicada(tabla, f))];
  const campos = TRADUCIBLES[tabla] ?? [];
  return es.map((fila) => {
    const t = en.find((x) => (fila.grupo != null && x.grupo === fila.grupo) || (x._clave != null && x._clave === claveDe(tabla, fila)));
    if (!t) return fila;
    const fusion: Cruda = { ...fila, id_idioma: t.id };
    for (const c of campos) if (!vacio(t[c])) fusion[c] = t[c];
    // Títulos de los vídeos, por posición: así no hace falta repetir ids ni direcciones en la traducción
    const titulos = t._videos_titulos;
    if (Array.isArray(titulos) && Array.isArray(fila.videos) && vacio(t.videos)) {
      fusion.videos = (fila.videos as Cruda[]).map((v, i) => (typeof titulos[i] === "string" && titulos[i] ? { ...v, titulo: titulos[i] } : v));
    }
    return fusion;
  }) as unknown as Fila<T>[];
}

/** Todas las filas visibles para el público de una tabla, en un idioma. */
export async function filas<T extends NombreTabla>(tabla: T, idioma: Idioma = IDIOMA_PREDETERMINADO): Promise<Fila<T>[]> {
  return leer(tabla, idioma);
}

/** En la web pública estática no hay vista previa con sesión. */
export const enVistaPrevia = async () => false;
