import { metadatosSobreMi, PaginaSobreMi } from "@/paginas/SobreMi";

export const generateMetadata = () => metadatosSobreMi("es");
export default function Pagina() {
  return <PaginaSobreMi idioma="es" />;
}
