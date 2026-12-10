import type { Metadata } from "next";
import { Instrument_Serif, Montserrat } from "next/font/google";
import { RedireccionAntigua } from "@/components/comun/RedireccionAntigua";
import { ProveedorTransicion } from "@/components/comun/Transicion";
import { AvisoVistaPrevia } from "@/components/edicion/AvisoVistaPrevia";
import { ConsentimientoCookies } from "@/components/legales/ConsentimientoCookies";
import { Marco } from "@/components/marco/Marco";
import { JsonLdPersona } from "@/components/seo/JsonLd";
import { getAjustes } from "@/lib/datos/ajustes";
import { enVistaPrevia } from "@/lib/datos/cliente";
import { type Idioma, rutasDe } from "@/lib/rutas";
import { URL_SITIO, urlAbsoluta } from "@/lib/seo/url";
import { ProveedorIdioma } from "./ProveedorIdioma";
import "@/styles/tokens.css";
import "@/styles/web.css";
import "@/styles/edicion.css";

// Montserrat para todo el texto (lo pidió Josep) e Instrument Serif cursiva solo para la palabra de acento
const base = Montserrat({ variable: "--font-base", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const acento = Instrument_Serif({ variable: "--font-acento", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

/** Metadatos comunes de cada idioma (los de cada página los completa ella con sus alternativas hreflang) */
export async function metadatosIdioma(idioma: Idioma): Promise<Metadata> {
  const ajustes = await getAjustes(idioma);
  const indexar = process.env.NEXT_PUBLIC_INDEXAR === "1";
  const tituloPorDefecto = `${ajustes.nombre} · ${ajustes.lema}`;
  return {
    metadataBase: new URL(URL_SITIO),
    title: { default: tituloPorDefecto, template: `%s · ${ajustes.nombre}` },
    description: ajustes.lema,
    alternates: {
      canonical: urlAbsoluta(rutasDe(idioma).inicio),
      languages: { es: urlAbsoluta(rutasDe("es").inicio), en: urlAbsoluta(rutasDe("en").inicio), "x-default": urlAbsoluta(rutasDe("es").inicio) },
    },
    openGraph: {
      type: "website",
      locale: idioma === "en" ? "en_GB" : "es_ES",
      alternateLocale: idioma === "en" ? "es_ES" : "en_GB",
      siteName: ajustes.nombre,
      title: tituloPorDefecto,
      description: ajustes.lema,
    },
    twitter: { card: "summary_large_image", title: tituloPorDefecto, description: ajustes.lema },
    // Hasta el lanzamiento (fase 7) la web nueva no se indexa salvo que NEXT_PUBLIC_INDEXAR="1"
    robots: { index: indexar, follow: indexar },
  };
}

export async function LayoutIdioma({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  const [ajustes, previa] = await Promise.all([getAjustes(idioma), enVistaPrevia()]);
  return (
    <div className={`${base.variable} ${acento.variable}`}>
      <ProveedorIdioma idioma={idioma}>
        <JsonLdPersona ajustes={ajustes} />
        <RedireccionAntigua />
        <ProveedorTransicion>
          <Marco ajustes={ajustes}>
            {children}
            {previa && <AvisoVistaPrevia />}
            <ConsentimientoCookies />
          </Marco>
        </ProveedorTransicion>
      </ProveedorIdioma>
    </div>
  );
}
