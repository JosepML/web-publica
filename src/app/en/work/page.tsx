import { metadatosTrabajos, PaginaTrabajos } from "@/paginas/Trabajos";

export const generateMetadata = () => metadatosTrabajos("en");
export default function Pagina() {
  return <PaginaTrabajos idioma="en" />;
}
