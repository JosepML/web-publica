import { metadatosInicio, PaginaInicio } from "@/paginas/Inicio";

export const generateMetadata = () => metadatosInicio("en");
export default function Inicio() {
  return <PaginaInicio idioma="en" />;
}
