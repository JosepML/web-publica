import { metadatosLegal, PaginaPrivacidad } from "@/paginas/Legal";

export const metadata = metadatosLegal("privacidad", "en");
export default function Pagina() {
  return <PaginaPrivacidad idioma="en" />;
}
