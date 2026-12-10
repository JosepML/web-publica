import { metadatosJunoMedia, PaginaJunoMedia } from "@/paginas/JunoMedia";

export const generateMetadata = () => metadatosJunoMedia("es");
export default function Pagina() {
  return <PaginaJunoMedia idioma="es" />;
}
