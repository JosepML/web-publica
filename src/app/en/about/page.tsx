import { metadatosSobreMi, PaginaSobreMi } from "@/paginas/SobreMi";

export const generateMetadata = () => metadatosSobreMi("en");
export default function Pagina() {
  return <PaginaSobreMi idioma="en" />;
}
