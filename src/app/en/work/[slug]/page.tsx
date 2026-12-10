import { metadatosProyecto, PaginaProyecto, parametrosProyecto } from "@/paginas/Proyecto";

export const dynamicParams = false;
export const generateStaticParams = () => parametrosProyecto("en");

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadatosProyecto("en", await params);
}
export default async function Pagina({ params }: Props) {
  return <PaginaProyecto idioma="en" {...(await params)} />;
}
