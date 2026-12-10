import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaBloques } from "@/components/bloques/PaginaBloques";
import { getPagina } from "@/lib/datos/paginas";
import { getPaginaConDatos } from "@/lib/datos/web";
import { type Idioma, rutasDe } from "@/lib/rutas";
import { alternativas } from "@/lib/seo/alternativas";

// Se pinta con los datos de la caché (src/lib/datos/cliente.ts): así la compilación no depende de que haya
// conexión con Supabase, y lo que Josep publica se ve en cuanto se vacía la caché.

export async function metadatosInicio(idioma: Idioma): Promise<Metadata> {
  const pagina = await getPagina("inicio", idioma);
  return {
    // absolute: el título de Inicio no lleva el nombre detrás (ya lo incluye)
    title: pagina?.seo.titulo ? { absolute: pagina.seo.titulo } : undefined,
    description: pagina?.seo.descripcion || undefined,
    alternates: alternativas(rutasDe(idioma).inicio, idioma),
  };
}

export async function PaginaInicio({ idioma }: { idioma: Idioma }) {
  const r = await getPaginaConDatos("inicio", idioma);
  if (!r) notFound();
  return <PaginaBloques bloques={r.pagina.bloques} datos={r.datos} pagina={{ id: r.pagina.id, slug: r.pagina.slug, titulo: r.pagina.titulo }} />;
}
