import { metadatosContacto, PaginaContacto } from "@/paginas/Contacto";

export const generateMetadata = () => metadatosContacto("en");
export default function Pagina() {
  return <PaginaContacto idioma="en" />;
}
