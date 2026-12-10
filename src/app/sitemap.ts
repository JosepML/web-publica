import type { MetadataRoute } from "next";
import { getArticulos } from "@/lib/datos/articulos";
import { getSlugsPaginas } from "@/lib/datos/paginas";
import { getProyectos } from "@/lib/datos/proyectos";
import { getServicios } from "@/lib/datos/servicios";
import { type Idioma, rutaEnIdioma, rutaPagina, rutasDe } from "@/lib/rutas";
import { urlAbsoluta } from "@/lib/seo/url";

export const dynamic = "force-static";

type Entrada = MetadataRoute.Sitemap[number];

/** Una página en los dos idiomas: una entrada por idioma, cada una con las versiones del resto (hreflang) */
function enAmbos(rutaEs: string, extra: Pick<Entrada, "changeFrequency" | "priority" | "lastModified">, idiomas: Idioma[] = ["es", "en"]): Entrada[] {
  const languages = Object.fromEntries(idiomas.map((i) => [i, urlAbsoluta(rutaEnIdioma(rutaEs, i))]));
  return idiomas.map((i) => ({ url: urlAbsoluta(rutaEnIdioma(rutaEs, i)), ...extra, alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [servicios, proyectos, articulos, articulosEn, paginas] = await Promise.all([
    getServicios(),
    getProyectos(),
    getArticulos(),
    getArticulos("en"),
    getSlugsPaginas(),
  ]);
  const R = rutasDe("es");
  const traducidos = new Set(articulosEn.map((a) => a.slug));

  const fijas = [
    ...enAmbos(R.inicio, { changeFrequency: "weekly", priority: 1 }),
    ...enAmbos(R.trabajos, { changeFrequency: "weekly", priority: 0.9 }),
    ...enAmbos(R.recreaciones, { changeFrequency: "monthly", priority: 0.8 }),
    ...enAmbos(R.sobreMi, { changeFrequency: "monthly", priority: 0.8 }),
    ...enAmbos(R.juno, { changeFrequency: "monthly", priority: 0.7 }),
    ...enAmbos(R.blog, { changeFrequency: "weekly", priority: 0.8 }),
    ...enAmbos(R.contacto, { changeFrequency: "monthly", priority: 0.8 }),
  ];

  const deServicios = servicios.flatMap((s) => enAmbos(R.servicio(s.slug), { changeFrequency: "monthly", priority: 0.9 }));

  // Especialidades de servicio publicadas en `paginas` (p. ej. filmmaker-videoclips -> /servicios/filmmaker/videoclips)
  const deEspecialidades = paginas
    .filter((slug) => /^(filmmaker|direccion-de-fotografia|edicion)-.+/.test(slug))
    .flatMap((slug) => enAmbos(rutaPagina(slug), { changeFrequency: "monthly", priority: 0.75 }));

  const deProyectos = proyectos.flatMap((p) => enAmbos(R.proyecto(p.slug), { changeFrequency: "monthly", priority: 0.8 }));

  // Los artículos salen en inglés solo si están traducidos
  const deArticulos = articulos.flatMap((a) =>
    enAmbos(R.articulo(a.slug), { lastModified: a.fecha ? new Date(a.fecha) : undefined, changeFrequency: "monthly", priority: 0.7 }, traducidos.has(a.slug) ? ["es", "en"] : ["es"]),
  );

  return [...fijas, ...deServicios, ...deEspecialidades, ...deProyectos, ...deArticulos];
}
