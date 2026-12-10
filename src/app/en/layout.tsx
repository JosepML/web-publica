import type { Metadata } from "next";
import { LayoutIdioma, metadatosIdioma } from "@/components/idioma/LayoutIdioma";
import { RaizHtml } from "@/components/idioma/RaizHtml";

export const generateMetadata = (): Promise<Metadata> => metadatosIdioma("en");

export default function LayoutEn({ children }: { children: React.ReactNode }) {
  return (
    <RaizHtml lang="en">
      <LayoutIdioma idioma="en">{children}</LayoutIdioma>
    </RaizHtml>
  );
}
