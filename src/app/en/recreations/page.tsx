import { metadatosRecreaciones, PaginaRecreaciones } from "@/paginas/Recreaciones";

export const generateMetadata = () => metadatosRecreaciones("en");
export default function Pagina() {
  return <PaginaRecreaciones idioma="en" />;
}
