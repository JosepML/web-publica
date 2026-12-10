import { metadatosArticulo, PaginaArticulo, parametrosArticulo } from "@/paginas/Articulo";

export const dynamicParams = false;
export const generateStaticParams = () => parametrosArticulo("es");

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadatosArticulo("es", await params);
}
export default async function Pagina({ params }: Props) {
  return <PaginaArticulo idioma="es" {...(await params)} />;
}
