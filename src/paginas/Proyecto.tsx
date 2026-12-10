import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLdProyecto } from "@/components/seo/JsonLd";
import { FichaProyecto } from "@/components/trabajos/FichaProyecto";
import { getProyectos } from "@/lib/datos/proyectos";
import { getServicios } from "@/lib/datos/servicios";
import { type Idioma, rutasDe } from "@/lib/rutas";
import { alternativas } from "@/lib/seo/alternativas";
import { sinAcento } from "@/lib/seo/url";

export async function parametrosProyecto(idioma: Idioma) {
  const proyectos = await getProyectos(idioma);
  const slugs = new Set<string>();
  for (const p of proyectos) {
    if (p.slug) slugs.add(p.slug);
    if (p.idAntiguo) slugs.add(p.idAntiguo);
  }
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function metadatosProyecto(idioma: Idioma, { slug }: { slug: string }): Promise<Metadata> {
  const proyectos = await getProyectos(idioma);
  const p = proyectos.find((x) => x.slug === slug) ?? proyectos.find((x) => x.idAntiguo === slug);
  if (!p) return {};
  return {
    title: p.seo.titulo ? { absolute: p.seo.titulo } : sinAcento(p.titulo),
    description: sinAcento(p.seo.descripcion || p.textos.tarjeta) || undefined,
    alternates: alternativas(rutasDe(idioma).proyecto(p.slug), idioma),
    openGraph: p.poster ? { images: [p.poster.url] } : undefined,
  };
}

export async function PaginaProyecto({ idioma, slug }: { idioma: Idioma; slug: string }) {
  const RUTAS = rutasDe(idioma);
  const [proyectos, servicios] = await Promise.all([getProyectos(idioma), getServicios(idioma)]);
  const i = proyectos.findIndex((x) => x.slug === slug);
  if (i < 0) {
    // Si alguien entra con el id de la web antigua (`id_antiguo`), redirige de forma permanente a su slug actual
    const antiguo = proyectos.find((x) => x.idAntiguo === slug);
    if (antiguo) permanentRedirect(RUTAS.proyecto(antiguo.slug));
    notFound();
  }
  // El siguiente en el orden de Trabajos, y del último se vuelve al primero
  const siguiente = proyectos.length > 1 ? proyectos[(i + 1) % proyectos.length] : null;
  return (
    <>
      <JsonLdProyecto proyecto={proyectos[i]} idioma={idioma} />
      <FichaProyecto proyecto={proyectos[i]} siguiente={siguiente} servicios={servicios} />
    </>
  );
}
