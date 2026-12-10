import { metadatosServicio, PaginaServicio, parametrosServicio } from "@/paginas/Servicio";

export const dynamicParams = false;
export const generateStaticParams = () => parametrosServicio("en");

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadatosServicio("en", await params);
}
export default async function Pagina({ params }: Props) {
  return <PaginaServicio idioma="en" {...(await params)} />;
}
