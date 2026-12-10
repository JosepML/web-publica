import { metadatosEspecialidad, PaginaEspecialidad, parametrosEspecialidad } from "@/paginas/Especialidad";

export const dynamicParams = false;
export const generateStaticParams = () => parametrosEspecialidad("en");

type Props = { params: Promise<{ slug: string, especialidad: string }> };

export async function generateMetadata({ params }: Props) {
  return metadatosEspecialidad("en", await params);
}
export default async function Pagina({ params }: Props) {
  return <PaginaEspecialidad idioma="en" {...(await params)} />;
}
