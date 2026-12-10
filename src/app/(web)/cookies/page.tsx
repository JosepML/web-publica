import { metadatosLegal, PaginaCookies } from "@/paginas/Legal";

export const metadata = metadatosLegal("cookies", "es");
export default function Pagina() {
  return <PaginaCookies idioma="es" />;
}
