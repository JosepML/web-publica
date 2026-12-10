import { metadatosRecreaciones, PaginaRecreaciones } from "@/paginas/Recreaciones";

export const generateMetadata = () => metadatosRecreaciones("es");
export default function Pagina() {
  return <PaginaRecreaciones idioma="es" />;
}
