import { metadatosJunoMedia, PaginaJunoMedia } from "@/paginas/JunoMedia";

export const generateMetadata = () => metadatosJunoMedia("en");
export default function Pagina() {
  return <PaginaJunoMedia idioma="en" />;
}
