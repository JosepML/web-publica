import { metadatosBlog, PaginaBlog } from "@/paginas/Blog";

export const generateMetadata = () => metadatosBlog("es");
export default function Pagina() {
  return <PaginaBlog idioma="es" />;
}
