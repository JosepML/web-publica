import { metadatosServicio, PaginaServicio, parametrosServicio } from "@/paginas/Servicio";

export const dynamicParams = false;
export const generateStaticParams = () => parametrosServicio("es");

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadatosServicio("es", await params);
}
export default async function Pagina({ params }: Props) {
  return <PaginaServicio idioma="es" {...(await params)} />;
}
