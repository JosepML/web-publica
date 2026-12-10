import { metadatosTrabajos, PaginaTrabajos } from "@/paginas/Trabajos";

export const generateMetadata = () => metadatosTrabajos("es");
export default function Pagina() {
  return <PaginaTrabajos idioma="es" />;
}
