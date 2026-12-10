import { metadatosGracias, PaginaGracias } from "@/paginas/Gracias";

export const metadata = metadatosGracias("en");
export default function Pagina() {
  return <PaginaGracias idioma="en" />;
}
