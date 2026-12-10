import { metadatosLegal, PaginaAvisoLegal } from "@/paginas/Legal";

export const metadata = metadatosLegal("avisoLegal", "en");
export default function Pagina() {
  return <PaginaAvisoLegal idioma="en" />;
}
