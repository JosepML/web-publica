import { filas, type Idioma } from "./cliente";
import { getMedios, medio } from "./medios";
import type { Articulo } from "./tipos";

/** Artículos publicados, del más reciente al más antiguo */
export async function getArticulos(idioma: Idioma = "es"): Promise<Articulo[]> {
  const [articulos, categorias, medios] = await Promise.all([filas("articulos", idioma), filas("categorias_articulo", idioma), getMedios()]);
  return articulos
    // En inglés, el blog solo enseña los artículos que tienen traducción
    .filter((a) => idioma === "es" || (a as { id_idioma?: string }).id_idioma)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .map((a) => {
      const c = categorias.find((x) => x.id === a.categoria_id);
      return {
        id: a.id,
        slug: a.slug,
        idAntiguo: a.id_antiguo,
        titulo: a.titulo,
        fecha: a.fecha,
        extracto: a.extracto,
        categoria: c ? { slug: c.slug, nombre: c.nombre } : null,
        imagen: medio(medios, a.imagen_id),
        contenido: a.contenido,
        seo: { titulo: a.seo_titulo, descripcion: a.seo_descripcion },
      };
    });
}

export async function getArticulo(slug: string, idioma: Idioma = "es") {
  return (await getArticulos(idioma)).find((a) => a.slug === slug) ?? null;
}
