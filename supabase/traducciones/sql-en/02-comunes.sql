-- 02 · Tipos de proyecto, categorías del blog, canales y opiniones
-- Solo AÑADE filas en inglés (idioma='en'). No modifica ni borra nada del español.
-- Se puede ejecutar más de una vez: lo que ya existe se salta.
begin;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', '09550f4a-df87-4874-8e96-7d62b1d5420f', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Short film"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'cortometraje'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', '388e0f54-3fb6-45a6-8471-4a05d6965c7e', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Music video"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'videoclip'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', '49ff6c4b-77a0-48b6-82cf-87b1e6f04571', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Advertising"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'publicidad'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', 'a390cc2e-38dc-4e28-83ed-091a851e2757', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Documentary"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'documental'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', '2f75b75e-b441-4b9d-8ed6-899399c830a7', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Events"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'eventos'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', 'b94aca91-b7a8-4840-8948-ebf46d1262d5', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Social media"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'redes-sociales'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', '5c923204-2ec5-4603-8d26-6abf91f54ac9', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Recreation"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'recreacion'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', 'fcdc63a3-fabe-46e8-82c0-f37554c38e3d', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Aftermovies and concerts"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'conciertos'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', 'faf2a785-f434-499d-84e6-aa57ef5c1761', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Weddings"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'bodas'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', 'ad26c452-70b0-4302-8c4b-8f8587e6837e', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Corporate"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'corporativo'
on conflict do nothing;

insert into public.tipos_proyecto
select (jsonb_populate_record(null::public.tipos_proyecto, to_jsonb(p) || jsonb_build_object('id', '8606ddc3-9e14-4fc6-84bc-0d74f4bc2d5d', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Visuals and AI"}$j$::jsonb)).*
from public.tipos_proyecto p
where p.idioma = 'es' and p.slug = 'visuales-e-ia'
on conflict do nothing;

insert into public.categorias_articulo
select (jsonb_populate_record(null::public.categorias_articulo, to_jsonb(p) || jsonb_build_object('id', 'e4aa7cd6-9bdd-4547-8dad-e0c8e469aba8', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Craft"}$j$::jsonb)).*
from public.categorias_articulo p
where p.idioma = 'es' and p.slug = 'oficio'
on conflict do nothing;

insert into public.categorias_articulo
select (jsonb_populate_record(null::public.categorias_articulo, to_jsonb(p) || jsonb_build_object('id', '52db8cd2-8d3b-49f1-8e3e-34b92925c625', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Cinematography"}$j$::jsonb)).*
from public.categorias_articulo p
where p.idioma = 'es' and p.slug = 'direccion-de-fotografia'
on conflict do nothing;

insert into public.categorias_articulo
select (jsonb_populate_record(null::public.categorias_articulo, to_jsonb(p) || jsonb_build_object('id', '5eb7e566-b998-4f35-862e-d00683d52e8f', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Gear"}$j$::jsonb)).*
from public.categorias_articulo p
where p.idioma = 'es' and p.slug = 'equipo'
on conflict do nothing;

insert into public.categorias_articulo
select (jsonb_populate_record(null::public.categorias_articulo, to_jsonb(p) || jsonb_build_object('id', '2b43c782-3770-4634-89e2-9630e55b5ab9', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Behind the scenes"}$j$::jsonb)).*
from public.categorias_articulo p
where p.idioma = 'es' and p.slug = 'detras-de-camaras'
on conflict do nothing;

insert into public.canales
select (jsonb_populate_record(null::public.canales, to_jsonb(p) || jsonb_build_object('id', 'f903c1a0-4163-4766-8718-c4c9bf4acaa3', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Del Fan, Para el Fan","texto":"Where I started sharing my passion for cinema, long before I made a living shooting.","cifra":"13,000 subscribers"}$j$::jsonb)).*
from public.canales p
where p.idioma = 'es' and p.nombre = 'Del Fan, Para el Fan'
on conflict do nothing;

insert into public.canales
select (jsonb_populate_record(null::public.canales, to_jsonb(p) || jsonb_build_object('id', '4e2eaae7-a1bc-4427-834b-8aef376ffb46', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"nombre":"Josep Mira","texto":"I recreate iconic film shots on a small budget and show how they were made."}$j$::jsonb)).*
from public.canales p
where p.idioma = 'es' and p.nombre = 'Josep Mira'
on conflict do nothing;

insert into public.opiniones
select (jsonb_populate_record(null::public.opiniones, to_jsonb(p) || jsonb_build_object('id', 'e785707b-4fcd-4190-8b30-8c51fb1f72b7', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"texto":"WOOOOW, absolutely brilliant.","contexto":"Aftermovie"}$j$::jsonb)).*
from public.opiniones p
where p.idioma = 'es' and p.autor = 'Cantante'
on conflict do nothing;

insert into public.opiniones
select (jsonb_populate_record(null::public.opiniones, to_jsonb(p) || jsonb_build_object('id', '2624c836-db52-4919-81c9-d8048a09f47f', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"texto":"It's so good, Josep. Really cool, really, really cool.","contexto":"Aftermovie"}$j$::jsonb)).*
from public.opiniones p
where p.idioma = 'es' and p.autor = 'Artista'
on conflict do nothing;

insert into public.opiniones
select (jsonb_populate_record(null::public.opiniones, to_jsonb(p) || jsonb_build_object('id', 'a883cd00-940d-4e81-88a5-bcaf2acb4a33', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"texto":"Honestly, it's incredible, we loved it. It turned out truly beautiful, it's spectacular.","contexto":"Wedding film"}$j$::jsonb)).*
from public.opiniones p
where p.idioma = 'es' and p.autor = 'Novios'
on conflict do nothing;

insert into public.opiniones
select (jsonb_populate_record(null::public.opiniones, to_jsonb(p) || jsonb_build_object('id', '5330687a-11b0-434a-8934-22b82a560d56', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"texto":"Wow, I got emotional. I love it. It's simply... PERFECT. Thank you so much.","contexto":"Event"}$j$::jsonb)).*
from public.opiniones p
where p.idioma = 'es' and p.autor = 'Organizador'
on conflict do nothing;

insert into public.opiniones
select (jsonb_populate_record(null::public.opiniones, to_jsonb(p) || jsonb_build_object('id', '62f9cd0b-86d9-498c-8e67-c24c8cb7e7b9', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"texto":"I've seen the highlights video and it's great. The transitions look fantastic.","contexto":"Event highlights video"}$j$::jsonb)).*
from public.opiniones p
where p.idioma = 'es' and p.autor = 'Organización'
on conflict do nothing;

insert into public.opiniones
select (jsonb_populate_record(null::public.opiniones, to_jsonb(p) || jsonb_build_object('id', '920282ff-4be2-4729-8d50-d294246f5367', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"texto":"Josep! You're an absolute machine, mate! It blew us all away.","contexto":"Event video"}$j$::jsonb)).*
from public.opiniones p
where p.idioma = 'es' and p.autor = 'Cliente'
on conflict do nothing;

commit;
