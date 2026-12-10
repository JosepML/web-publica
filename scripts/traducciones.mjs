// Convierte las traducciones al inglés (supabase/traducciones/en/*.json) en:
//   --local <archivo.json>   archivo para JM_TRADUCCIONES: ver el inglés en local SIN tocar la base de datos
//   --sql <carpeta>          scripts SQL para cargar el inglés en Supabase (aditivos: solo insertan filas nuevas)
//
//   node scripts/traducciones.mjs --local ../traducciones-en.json --sql supabase/traducciones/sql-en
//
// Reglas: cada traducción es una FILA NUEVA con idioma='en' y el mismo `grupo` que su original en español.
// Nunca se modifica ni borra nada del español. Se puede ejecutar más de una vez (on conflict do nothing).

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const origen = resolve(aqui, "../supabase/traducciones/en");
const arg = (n) => {
  const i = process.argv.indexOf(n);
  return i >= 0 ? process.argv[i + 1] : null;
};
const leer = (f) => JSON.parse(readFileSync(join(origen, f), "utf8"));
const lote = (n) => Array.from({ length: n }, (_, i) => i + 1);

/** uuid estable a partir de un texto: repetir el script da siempre los mismos ids */
const uuid = (texto) => {
  const h = createHash("md5").update(texto).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
};
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const json = (o) => `$j$${JSON.stringify(o)}$j$::jsonb`;

// tabla → columna con la que se localiza la fila en español
const CLAVE = { servicios: "slug", proyectos: "slug", paginas: "slug", articulos: "slug", tipos_proyecto: "slug", categorias_articulo: "slug", opiniones: "autor", canales: "nombre" };

// ── Lectura ────────────────────────────────────────────────────────────────
const comunes = leer("comunes.json");
const grupos = {
  tipos_proyecto: comunes.tipos_proyecto,
  categorias_articulo: comunes.categorias_articulo,
  canales: comunes.canales,
  opiniones: comunes.opiniones,
  servicios: leer("servicios.json"),
  paginas: [...leer("paginas-1.json"), ...leer("paginas-2.json")],
  articulos: leer("articulos.json"),
  proyectos: lote(4).flatMap((i) => Object.entries(leer(`proyectos-${i}.json`)).map(([slug, v]) => ({ slug, ...v }))),
};

/** Quita los campos de control y deja solo lo traducido */
function parche(tabla, fila) {
  const { slug, clave, bloques, videos_titulos, ...resto } = fila;
  return resto;
}
const claveDe = (tabla, fila) => (tabla === "opiniones" || tabla === "canales" ? fila.clave : fila.slug);
const idEn = (tabla, fila) => uuid(`en:${tabla}:${claveDe(tabla, fila)}`);

// ── Archivo local (JM_TRADUCCIONES) ────────────────────────────────────────
function local() {
  const salida = { ajustes: [{ clave: "sitio_en", valor: comunes.ajustes.sitio_en }], bloques: [] };
  for (const [tabla, filas] of Object.entries(grupos)) {
    salida[tabla] = filas.map((f) => {
      const fila = { ...parche(tabla, f), id: idEn(tabla, f), idioma: "en", estado: "publicado", _clave: claveDe(tabla, f) };
      if (f.videos_titulos) fila._videos_titulos = f.videos_titulos;
      if (tabla === "paginas") {
        for (const b of f.bloques ?? []) {
          salida.bloques.push({ id: uuid(`en:bloque:${f.slug}:${b.orden}:${b.tipo}`), pagina_id: fila.id, orden: b.orden, tipo: b.tipo, datos: b.datos, visible: true });
        }
      }
      return fila;
    });
  }
  return salida;
}

// ── SQL ────────────────────────────────────────────────────────────────────
const copia = (tabla, f) => {
  const col = CLAVE[tabla];
  const valor = claveDe(tabla, f);
  let extra = `jsonb_build_object('id', ${q(idEn(tabla, f))}, 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado')`;
  if (f.videos_titulos) {
    const t = json(f.videos_titulos);
    extra += ` || jsonb_build_object('videos', (select jsonb_agg(case when coalesce(${t} ->> ((e.ord - 1)::int), '') <> '' then e.v || jsonb_build_object('titulo', ${t} ->> ((e.ord - 1)::int)) else e.v end order by e.ord) from jsonb_array_elements(p.videos) with ordinality as e(v, ord)))`;
  }
  return `insert into public.${tabla}
select (jsonb_populate_record(null::public.${tabla}, to_jsonb(p) || ${extra} || ${json(parche(tabla, f))})).*
from public.${tabla} p
where p.idioma = 'es' and p.${col} = ${q(valor)}
on conflict do nothing;
`;
};

function sqlPagina(f) {
  let s = copia("paginas", f);
  const id = idEn("paginas", f);
  for (const b of f.bloques ?? []) {
    s += `insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select ${q(uuid(`en:bloque:${f.slug}:${b.orden}:${b.tipo}`))}, ${q(id)}, ${b.orden}, ${q(b.tipo)},
  ${json(b.datos)} || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = ${q(f.slug)} and e.orden = ${b.orden} and e.tipo = ${q(b.tipo)})), true
where exists (select 1 from public.paginas where id = ${q(id)})
on conflict (id) do nothing;
`;
  }
  return s;
}

const cabecera = (titulo) => `-- ${titulo}\n-- Solo AÑADE filas en inglés (idioma='en'). No modifica ni borra nada del español.\n-- Se puede ejecutar más de una vez: lo que ya existe se salta.\nbegin;\n\n`;
const pie = "\ncommit;\n";

function sql(carpeta) {
  mkdirSync(carpeta, { recursive: true });
  const escribir = (nombre, titulo, cuerpo) => writeFileSync(join(carpeta, nombre), cabecera(titulo) + cuerpo + pie);

  escribir(
    "01-idioma-y-ajustes.sql",
    "01 · Idioma inglés y textos del sitio",
    `insert into public.idiomas (codigo, nombre, predeterminado, activo) values ('en', 'English', false, true) on conflict (codigo) do nothing;
insert into public.ajustes (clave, valor) values ('sitio_en', ${json(comunes.ajustes.sitio_en)}) on conflict (clave) do nothing;
`
  );
  escribir(
    "02-comunes.sql",
    "02 · Tipos de proyecto, categorías del blog, canales y opiniones",
    ["tipos_proyecto", "categorias_articulo", "canales", "opiniones"].map((t) => grupos[t].map((f) => copia(t, f)).join("\n")).join("\n")
  );
  escribir("03-servicios.sql", "03 · Servicios", grupos.servicios.map((f) => copia("servicios", f)).join("\n"));
  escribir("04-paginas.sql", "04 · Páginas y bloques", grupos.paginas.map(sqlPagina).join("\n"));
  escribir("05-blog.sql", "05 · Artículos del blog", grupos.articulos.map((f) => copia("articulos", f)).join("\n"));
  const proy = grupos.proyectos;
  for (let i = 0, n = 6; i < proy.length; i += 11, n++) {
    escribir(`0${n}-proyectos-${n - 5}.sql`, `0${n} · Proyectos (${i + 1} a ${Math.min(i + 11, proy.length)})`, proy.slice(i, i + 11).map((f) => copia("proyectos", f)).join("\n"));
  }
}

const salidaLocal = arg("--local");
const salidaSql = arg("--sql");
if (!salidaLocal && !salidaSql) {
  console.error("Uso: node scripts/traducciones.mjs --local <archivo.json> --sql <carpeta>");
  process.exit(1);
}
if (salidaLocal) {
  const o = local();
  writeFileSync(resolve(salidaLocal), JSON.stringify(o, null, 1));
  console.log(`Archivo local: ${salidaLocal} (${Object.entries(o).map(([t, f]) => `${t}: ${f.length}`).join(", ")})`);
}
if (salidaSql) {
  sql(resolve(salidaSql));
  console.log(`SQL en ${salidaSql}`);
}
