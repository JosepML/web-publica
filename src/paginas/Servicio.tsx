import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLdServicio } from "@/components/seo/JsonLd";
import { PaginaServicio as VistaServicio } from "@/components/servicios/PaginaServicio";
import { getPaginaConDatos } from "@/lib/datos/web";
import { getServicios } from "@/lib/datos/servicios";
import { type Idioma, rutasDe } from "@/lib/rutas";
import { alternativas } from "@/lib/seo/alternativas";
import { sinAcento } from "@/lib/seo/url";

export async function parametrosServicio(idioma: Idioma) {
  const servicios = await getServicios(idioma);
  return servicios.map((s) => ({ slug: s.slug }));
}

/** Los datos de la web (los mismos que lee Inicio) y el servicio pedido */
async function cargar(slug: string, idioma: Idioma) {
  const r = await getPaginaConDatos("inicio", idioma);
  const servicio = r?.datos.servicios.find((s) => s.slug === slug);
  return r && servicio ? { ...r, servicio } : null;
}

export async function metadatosServicio(idioma: Idioma, { slug }: { slug: string }): Promise<Metadata> {
  const r = await cargar(slug, idioma);
  if (!r) return {};
  const s = r.servicio;
  return {
    title: s.seo.titulo ? { absolute: s.seo.titulo } : sinAcento(s.nombre),
    description: sinAcento(s.seo.descripcion || s.resumen),
    alternates: alternativas(rutasDe(idioma).servicio(s.slug), idioma),
    openGraph: s.imagen ? { images: [s.imagen.url] } : undefined,
  };
}

export async function PaginaServicio({ idioma, slug }: { idioma: Idioma; slug: string }) {
  const r = await cargar(slug, idioma);
  if (!r) notFound();
  const llamada = r.pagina.bloques.find((b) => b.tipo === "llamada") ?? null;
  // En Filmmaker, las tarjetas de sus especialidades (solo si llevan a su página)
  const filmmaker = r.pagina.bloques.find((b) => b.tipo === "filmmaker" && Array.isArray(b.datos.piezas) && b.datos.piezas.some((x) => typeof x === "object" && x && "href" in x && x.href));
  const especialidades = r.servicio.slug === "filmmaker" ? (filmmaker ?? null) : null;
  return (
    <>
      <JsonLdServicio servicio={r.servicio} ajustes={r.datos.ajustes} idioma={idioma} />
      <VistaServicio servicio={r.servicio} datos={r.datos} llamada={llamada} especialidades={especialidades} />
    </>
  );
}
