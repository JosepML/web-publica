import { metadatosLegal, PaginaCookies } from "@/paginas/Legal";

export const metadata = metadatosLegal("cookies", "en");
export default function Pagina() {
  return <PaginaCookies idioma="en" />;
}
