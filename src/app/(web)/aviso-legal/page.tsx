import { metadatosLegal, PaginaAvisoLegal } from "@/paginas/Legal";

export const metadata = metadatosLegal("avisoLegal", "es");
export default function Pagina() {
  return <PaginaAvisoLegal idioma="es" />;
}
