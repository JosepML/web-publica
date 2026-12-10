import { metadatosContacto, PaginaContacto } from "@/paginas/Contacto";

export const generateMetadata = () => metadatosContacto("es");
export default function Pagina() {
  return <PaginaContacto idioma="es" />;
}
