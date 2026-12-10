// Direcciones de la web pública, en un solo sitio. Si cambia una ruta, se cambia aquí.
// La web existe en español (raíz) y en inglés (/en): cada idioma tiene su juego de direcciones.

export type Idioma = "es" | "en";
export const IDIOMAS: Idioma[] = ["es", "en"];

const ES = {
  inicio: "/",
  trabajos: "/trabajos",
  proyecto: (slug: string) => `/trabajos/${slug}`,
  servicio: (slug: string) => `/servicios/${slug}`,
  recreaciones: "/recreaciones",
  sobreMi: "/sobre-mi",
  juno: "/juno-media",
  blog: "/blog",
  articulo: (slug: string) => `/blog/${slug}`,
  contacto: "/contacto",
  gracias: "/gracias",
  avisoLegal: "/aviso-legal",
  privacidad: "/privacidad",
  cookies: "/cookies",
};

const EN: typeof ES = {
  inicio: "/en",
  trabajos: "/en/work",
  proyecto: (slug: string) => `/en/work/${slug}`,
  servicio: (slug: string) => `/en/services/${slug}`,
  recreaciones: "/en/recreations",
  sobreMi: "/en/about",
  juno: "/en/juno-media",
  blog: "/en/blog",
  articulo: (slug: string) => `/en/blog/${slug}`,
  contacto: "/en/contact",
  gracias: "/en/thanks",
  avisoLegal: "/en/legal-notice",
  privacidad: "/en/privacy",
  cookies: "/en/cookies",
};

export type Rutas = typeof ES;

/** Las direcciones de la web en un idioma */
export const rutasDe = (idioma: Idioma): Rutas => (idioma === "en" ? EN : ES);

/** Direcciones en español (las de toda la web hasta ahora). En código nuevo, `rutasDe(idioma)` */
export const RUTAS = ES;

/** Las páginas de cada especialidad de un servicio («filmmaker-videoclips») viven bajo él: /servicios/filmmaker/videoclips */
const ESPECIALIDAD = /^(filmmaker|direccion-de-fotografia|edicion)-(.+)$/;

/** Dirección pública de una página de `paginas` según su slug */
export function rutaPagina(slug: string, idioma: Idioma = "es") {
  const r = rutasDe(idioma);
  if (slug === "inicio") return r.inicio;
  const m = slug.match(ESPECIALIDAD);
  if (m) return `${r.servicio(m[1])}/${m[2]}`;
  return `/${slug}`;
}

/** Slug de la página de una especialidad a partir de su dirección */
export const slugEspecialidad = (servicio: string, especialidad: string) => `${servicio}-${especialidad}`;

/** Idioma de una dirección (con o sin barra final) */
export const idiomaDeRuta = (ruta: string): Idioma => (/^\/en(\/|$)/.test(ruta) ? "en" : "es");

// Pares de secciones fijas: español ↔ inglés
const FIJAS: [string, string][] = (Object.keys(ES) as (keyof Rutas)[])
  .filter((k) => typeof ES[k] === "string")
  .map((k) => [ES[k] as string, EN[k] as string]);
// Secciones con un segmento variable detrás (el slug se mantiene igual en los dos idiomas)
const CON_SLUG: [string, string][] = [
  ["/trabajos", "/en/work"],
  ["/servicios", "/en/services"],
  ["/blog", "/en/blog"],
];

/**
 * La misma página en el otro idioma (para el selector ES/EN y las etiquetas hreflang).
 * Los slugs de proyectos, servicios y artículos son los mismos en los dos idiomas.
 */
export function rutaEnIdioma(ruta: string, destino: Idioma): string {
  const limpia = ruta.replace(/\/+$/, "") || "/";
  const origen = idiomaDeRuta(limpia);
  if (origen === destino) return limpia;
  const [de, a] = destino === "en" ? [0, 1] : [1, 0];
  const fija = FIJAS.find((p) => p[de] === limpia);
  if (fija) return fija[a];
  for (const par of CON_SLUG) if (limpia.startsWith(`${par[de]}/`)) return par[a] + limpia.slice(par[de].length);
  return destino === "en" ? EN.inicio : ES.inicio;
}

/** Un enlace interno escrito en los datos (`/trabajos`, `/#servicios`...) en el idioma pedido. Los externos y las anclas no cambian. */
export function hrefEnIdioma(href: string, idioma: Idioma): string {
  if (idioma !== "en" || !href.startsWith("/") || href.startsWith("//") || idiomaDeRuta(href) === "en") return href;
  const m = href.match(/^([^?#]*)(.*)$/)!;
  const ruta = m[1] || "/";
  return (ruta === "/" ? `${EN.inicio}/` : rutaEnIdioma(ruta, "en")) + m[2];
}

/** Recorre unos datos y deja en `idioma` todos sus enlaces internos (campos `href`) */
export function localizarEnlaces<T>(datos: T, idioma: Idioma): T {
  if (idioma !== "en") return datos;
  const ir = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(ir);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "href" && typeof x === "string" ? hrefEnIdioma(x, idioma) : ir(x)]));
    return v;
  };
  return ir(datos) as T;
}
