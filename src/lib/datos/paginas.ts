import { filas, type Idioma } from "./cliente";
import { getMedios, medio } from "./medios";
import { localizarEnlaces } from "../rutas";
import type { DatosBloque, Medio, Pagina } from "./tipos";

/** Una página (Inicio, Sobre mí...) con sus bloques visibles en orden. null si no existe o no está publicada. */
export async function getPagina(slug: string, idioma: Idioma = "es"): Promise<Pagina | null> {
  const [paginas, bloques, medios] = await Promise.all([filas("paginas", idioma), filas("bloques"), getMedios()]);
  const p = paginas.find((x) => x.slug === slug);
  if (!p) return null;
  // En inglés, cada bloque en español se completa con el bloque de la página traducida que ocupa su mismo lugar:
  // solo cambian los textos que estén escritos; imágenes, enlaces, ids y números salen siempre del español.
  const idTraducida = (p as { id_idioma?: string }).id_idioma;
  const traducidos = idTraducida ? bloques.filter((b) => b.pagina_id === idTraducida) : [];
  return {
    id: p.id,
    slug: p.slug,
    titulo: p.titulo,
    imagen: medio(medios, p.imagen_id),
    seo: { titulo: p.seo_titulo, descripcion: p.seo_descripcion },
    bloques: bloques
      .filter((b) => b.pagina_id === p.id && b.visible)
      .sort((a, b) => a.orden - b.orden)
      .map((b) => {
        // Las secciones guardadas desde el panel dicen a cuál traducen (`_es`); las demás van por su sitio
        const en =
          traducidos.find((x) => (x.datos as { _es?: string } | null)?._es === b.id) ??
          traducidos.find((x) => !(x.datos as { _es?: string } | null)?._es && x.orden === b.orden && x.tipo === b.tipo);
        return { id: b.id, tipo: b.tipo, datos: localizarEnlaces(fusionarTextos(b.datos ?? {}, en?.datos), idioma) as DatosBloque };
      }),
  };
}

const lleno = (v: unknown) => typeof v === "string" && v.trim() !== "";

/** `base` (español) con los textos de `traduccion` encima: objetos y listas se recorren por posición; solo se sustituyen cadenas no vacías */
export function fusionarTextos(base: unknown, traduccion: unknown): unknown {
  if (typeof base === "string") return lleno(traduccion) ? traduccion : base;
  if (Array.isArray(base)) return Array.isArray(traduccion) ? base.map((x, i) => fusionarTextos(x, traduccion[i])) : base;
  if (base && typeof base === "object") {
    const t = traduccion && typeof traduccion === "object" && !Array.isArray(traduccion) ? (traduccion as Record<string, unknown>) : {};
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, fusionarTextos(v, t[k])]));
  }
  return base;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Los medios que citan los bloques (cualquier id de `medios` dentro de `datos`, a cualquier profundidad) */
export function mediosDeBloques(pagina: Pagina, medios: Record<string, Medio>) {
  const usados: Record<string, Medio> = {};
  const recorrer = (v: unknown) => {
    if (typeof v === "string") {
      if (UUID.test(v) && medios[v]) usados[v] = medios[v];
    } else if (Array.isArray(v)) v.forEach(recorrer);
    else if (v && typeof v === "object") Object.values(v).forEach(recorrer);
  };
  pagina.bloques.forEach((b) => recorrer(b.datos));
  return usados;
}

/** Slugs de todas las páginas publicadas (para el sitemap) */
export async function getSlugsPaginas(idioma: Idioma = "es"): Promise<string[]> {
  const paginas = await filas("paginas", idioma);
  return paginas.map((p) => p.slug);
}
