-- 01 · Idioma inglés y textos del sitio
-- Solo AÑADE filas en inglés (idioma='en'). No modifica ni borra nada del español.
-- Se puede ejecutar más de una vez: lo que ya existe se salta.
begin;

insert into public.idiomas (codigo, nombre, predeterminado, activo) values ('en', 'English', false, true) on conflict (codigo) do nothing;
insert into public.ajustes (clave, valor) values ('sitio_en', $j${"lema":"Cinematography, filmmaking and editing","ubicacion":"Alicante, Valencian Community, Spain"}$j$::jsonb) on conflict (clave) do nothing;

commit;
