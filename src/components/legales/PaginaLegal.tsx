import Link from "next/link";
import { Revelar, Titular } from "@/components/piezas";
import { DATOS_LEGALES } from "@/lib/datos/legales";
import { traductorDe } from "@/lib/i18n/textos";
import { type Idioma, rutasDe } from "@/lib/rutas";

type SeccionActiva = "aviso-legal" | "privacidad" | "cookies";

const pestanas = (idioma: Idioma): { id: SeccionActiva; etiqueta: string; href: string }[] => {
  const RUTAS = rutasDe(idioma);
  const t = traductorDe(idioma);
  return [
    { id: "aviso-legal", etiqueta: t("Aviso legal"), href: RUTAS.avisoLegal },
    { id: "privacidad", etiqueta: t("Política de privacidad"), href: RUTAS.privacidad },
    { id: "cookies", etiqueta: t("Política de cookies"), href: RUTAS.cookies },
  ];
};

export function PaginaLegal({
  activa,
  titulo,
  idioma = "es",
  children,
}: {
  activa: SeccionActiva;
  titulo: string;
  idioma?: Idioma;
  children: React.ReactNode;
}) {
  const t = traductorDe(idioma);
  return (
    <main className="px-4 pb-24 pt-28 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-4xl">
        <Titular nivel={1} antetitulo={t("Información legal")} titulo={titulo} />

        <Revelar retraso={0.1}>
          <nav aria-label={t("Páginas legales")} className="mt-8 flex flex-wrap gap-2">
            {pestanas(idioma).map((p) => {
              const esActiva = p.id === activa;
              return (
                <Link
                  key={p.id}
                  href={p.href}
                  aria-current={esActiva ? "page" : undefined}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    esActiva
                      ? "border-transparent bg-[var(--jm-acento)] text-white"
                      : "border-[var(--jm-borde)] bg-white/[0.03] text-[var(--jm-suave)] hover:border-white/25 hover:text-[var(--jm-texto)]"
                  }`}
                >
                  {p.etiqueta}
                </Link>
              );
            })}
          </nav>
        </Revelar>

        <Revelar retraso={0.16}>
          <div className="cristal mt-8 space-y-8 rounded-[32px] p-6 text-base leading-relaxed text-[var(--jm-suave)] sm:p-10">
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--jm-tenue)]">
              {t("Última actualización")}: {t(DATOS_LEGALES.ultimaActualizacion)}
            </p>
            {idioma === "en" && (
              <p className="text-sm italic text-[var(--jm-tenue)]">
                {t("Traducción de cortesía. El texto legal que vale es el de la versión en español.")}
              </p>
            )}
            {children}
          </div>
        </Revelar>
      </div>
    </main>
  );
}
