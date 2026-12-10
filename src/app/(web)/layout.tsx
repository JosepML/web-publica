import type { Metadata } from "next";
import { LayoutIdioma, metadatosIdioma } from "@/components/idioma/LayoutIdioma";
import { RaizHtml } from "@/components/idioma/RaizHtml";

export const generateMetadata = (): Promise<Metadata> => metadatosIdioma("es");

export default function LayoutWeb({ children }: { children: React.ReactNode }) {
  return (
    <RaizHtml lang="es">
      <LayoutIdioma idioma="es">{children}</LayoutIdioma>
    </RaizHtml>
  );
}
