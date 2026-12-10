import { metadatosBlog, PaginaBlog } from "@/paginas/Blog";

export const generateMetadata = () => metadatosBlog("en");
export default function Pagina() {
  return <PaginaBlog idioma="en" />;
}
