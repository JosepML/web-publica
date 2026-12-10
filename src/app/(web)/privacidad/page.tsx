import { metadatosLegal, PaginaPrivacidad } from "@/paginas/Legal";

export const metadata = metadatosLegal("privacidad", "es");
export default function Pagina() {
  return <PaginaPrivacidad idioma="es" />;
}
