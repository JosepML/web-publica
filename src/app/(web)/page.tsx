import { metadatosInicio, PaginaInicio } from "@/paginas/Inicio";

export const generateMetadata = () => metadatosInicio("es");
export default function Inicio() {
  return <PaginaInicio idioma="es" />;
}
