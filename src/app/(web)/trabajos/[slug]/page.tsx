import { metadatosProyecto, PaginaProyecto, parametrosProyecto } from "@/paginas/Proyecto";

export const dynamicParams = false;
export const generateStaticParams = () => parametrosProyecto("es");

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadatosProyecto("es", await params);
}
export default async function Pagina({ params }: Props) {
  return <PaginaProyecto idioma="es" {...(await params)} />;
}
