-- 04 · Páginas y bloques
-- Solo AÑADE filas en inglés (idioma='en'). No modifica ni borra nada del español.
-- Se puede ejecutar más de una vez: lo que ya existe se salta.
begin;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', 'da313858-c196-4824-8390-dd7375fb5b6e', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Home","seo_titulo":"Josep Mira Lozano · Cinematographer and filmmaker in Alicante, Spain","seo_descripcion":"I tell stories with light. Cinematography, shooting and editing for short films, music videos, commercials and events in Alicante and the Valencian Community."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'inicio'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '561635cc-46c6-4459-847b-debd225acba5', 'da313858-c196-4824-8390-dd7375fb5b6e', 0, 'portada',
  $j${"texto":"My name is Josep, and for more than nine years I've been telling stories with light, framing and rhythm. Every shot I sign carries a bit of me.","titulo":"Stories made of light.","papeles":["a cinematographer","a filmmaker","an editor"],"antetitulo":"Cinematographer · Filmmaker · Editor"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 0 and e.tipo = 'portada')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '40be33f2-a9be-4e40-8598-ae89e2a906f2', 'da313858-c196-4824-8390-dd7375fb5b6e', 1, 'servicios',
  $j${"texto":"Three ways to work together. Pick one and we'll talk it over.","titulo":"How can I help?","antetitulo":"What I do"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 1 and e.tipo = 'servicios')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '64b85214-8f0e-456c-8552-b467a598244f', 'da313858-c196-4824-8390-dd7375fb5b6e', 2, 'filmmaker',
  $j${"texto":"For production companies, brands or individuals: from corporate video to weddings, every job with a film eye.","enlace":{"texto":"How I work as a filmmaker"},"piezas":[{"nombre":"Ads and corporate video","texto":"For brands and companies that want to tell something with soul, not just show a product."},{"nombre":"Music videos","texto":"The song rules: an image that breathes to the rhythm of the music."},{"nombre":"Concerts and aftermovies","texto":"I edit like a musician, so the image dances to the beat of the live show."},{"nombre":"Sports events","texto":"Effort, technique and tension, with the viewer on the edge of their seat."},{"nombre":"Social media content","texto":"Vertical pieces made for the phone, with the rhythm of each profile."},{"nombre":"Weddings","texto":"A film you'll want to watch again, not a summary of the day."}],"titulo":"What I can shoot for you","antetitulo":"Filmmaker"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 2 and e.tipo = 'filmmaker')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '210608e1-05cc-4390-88d6-d3d6ee0e7ad6', 'da313858-c196-4824-8390-dd7375fb5b6e', 3, 'trabajos',
  $j${"titulo":"Work I'm proud of","antetitulo":"Selected work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 3 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '973c1c2d-84d2-4861-810b-0896533329bc', 'da313858-c196-4824-8390-dd7375fb5b6e', 4, 'sobre-mi',
  $j${"cita":"The camera becomes an extension of my eye.","texto":"I started with music and acting, and video is where it all came together. Since then I've shot shorts, music videos, ads, concerts and weddings, and for over nine years I've recreated iconic film shots on YouTube on a shoestring. I love teamwork, solving problems on set and making people forget the camera.","enlace":{"texto":"Get to know me"},"titulo":"Hi, I'm Josep","papeles":["Cinematographer","Filmmaker","Editor","Camera operator","Gaffer","Video director"],"etiqueta":"+9 years · Alicante","antetitulo":"Who I am"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 4 and e.tipo = 'sobre-mi')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'b25776ff-4228-4114-8d89-2529566f89a1', 'da313858-c196-4824-8390-dd7375fb5b6e', 5, 'cifras',
  $j${"cifras":[{"texto":"telling stories: first on YouTube, then on set","unidad":"years"},{"texto":"Adrián Muñoz's EP Oscuridad","unidad":"views"}],"titulo":"More than nine years behind the camera","antetitulo":"In numbers"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 5 and e.tipo = 'cifras')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '07bb7f1f-e8c7-40b7-82bc-2f5348ab0e39', 'da313858-c196-4824-8390-dd7375fb5b6e', 6, 'proceso',
  $j${"pasos":[{"titulo":"I listen","texto":"You tell me the story, the tone and what you want the viewer to feel. No rush and no endless forms."},{"titulo":"I imagine","texto":"I propose a look: references, light, framing, rhythm. We review it together before we shoot."},{"titulo":"I shoot","texto":"I take care of the image so you can focus on what you do. Discreet when it's called for, ambitious when it can be."},{"titulo":"I see it through","texto":"Editing, colour and sound with the same care as the shoot, until the result is the one we dreamed of."}],"titulo":"From your idea to the screen, *step by step*","antetitulo":"How we work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 6 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '62de6363-24d7-4a87-866e-20c1ae228e83', 'da313858-c196-4824-8390-dd7375fb5b6e', 7, 'clientes',
  $j${"juno":{"texto":"I work side by side with JUNO Media on productions for brands like these.","enlace":{"texto":"How we work together"}},"titulo":"They've trusted me","antetitulo":"Clients"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 7 and e.tipo = 'clientes')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'ab1ec3fb-1162-4aba-87bf-6369c2ea265d', 'da313858-c196-4824-8390-dd7375fb5b6e', 8, 'opiniones',
  $j${"titulo":"What people who've trusted me say","antetitulo":"Testimonials"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 8 and e.tipo = 'opiniones')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '5b2a7e9a-ce88-4d7f-8fad-59aa4a83171d', 'da313858-c196-4824-8390-dd7375fb5b6e', 9, 'blog',
  $j${"enlace":{"texto":"All articles"},"titulo":"What I learn along the way","antetitulo":"Blog"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 9 and e.tipo = 'blog')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '371341f7-106a-418f-85b4-8b62db47d8c1', 'da313858-c196-4824-8390-dd7375fb5b6e', 10, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me. I'd love to hear it and think about how to bring it to the screen.","titulo":"Got a story to tell?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'inicio' and e.orden = 10 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = 'da313858-c196-4824-8390-dd7375fb5b6e')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', '6f3e38f2-750b-4554-8cb3-39dfd52133a9', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Recreations","seo_titulo":"Film recreations · Josep Mira Lozano","seo_descripcion":"I recreate iconic film shots on very little: Nosferatu, The Godfather and The Empire Strikes Back, with no CGI."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'recreaciones'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '81aec824-740c-4d38-851e-34645f8710d5', '6f3e38f2-750b-4554-8cb3-39dfd52133a9', 0, 'texto',
  $j${"texto":"Recreating a shot from a great film is the best school I know. I take it apart piece by piece, light, framing, texture, and put it back together at home with whatever I have to hand. It's how I show that cinema is ingenuity before budget.","titulo":"*Recreations*","llamada":"What if the next thing we create is your story?","antetitulo":"Film recreations","etiquetaAntes":"Original","etiquetaDespues":"My recreation"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'recreaciones' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = '6f3e38f2-750b-4554-8cb3-39dfd52133a9')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', 'b6ed6819-ed31-4f7f-8e57-1b024af0a267', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"About","seo_titulo":"About me · Josep Mira Lozano","seo_descripcion":"I'm Josep Mira Lozano, cinematographer, filmmaker and editor. I come from music and have spent more than nine years telling stories with images."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'sobre-mi'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '1c894882-c570-450a-848f-bb3166ac9c47', 'b6ed6819-ed31-4f7f-8e57-1b024af0a267', 0, 'sobre-mi',
  $j${"cita":"The camera doesn't make the filmmaker, but vision does.","texto":"Cinematographer, filmmaker and editor. And before anything else, someone who loves telling stories.","titulo":"Hi, I'm Josep","papeles":["Cinematographer","Filmmaker","Editor","Camera operator","Gaffer"],"etiqueta":"+9 years · Alicante","antetitulo":"About me"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'sobre-mi' and e.orden = 0 and e.tipo = 'sobre-mi')), true
where exists (select 1 from public.paginas where id = 'b6ed6819-ed31-4f7f-8e57-1b024af0a267')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '3c6ba638-1285-49c5-8319-c8f85c3ab906', 'b6ed6819-ed31-4f7f-8e57-1b024af0a267', 1, 'texto',
  $j${"texto":"For more than nine years my aim has been the same: to connect with people through stories.\n\nI started with music and acting, but it was in video, and later in film, that I found a way to bring together everything I love. I studied the higher vocational diploma in audiovisual direction at IES Veles e Vents, where I shot *El Viajero*, a science-fiction short made with four people and almost no budget. In 2024, my short *Y el año que viene, ¿qué?* made the podium at Cupra's ESCAC Dreammakers Contest, with J. A. Bayona on the jury.\n\nAlongside that, I've spent over nine years sharing my passion on YouTube. I started on a channel called “Del Fan, Para el Fan”, and today, on my own, I recreate iconic film shots with very little: *Nosferatu*, *The Godfather*, *The Empire Strikes Back*. It's my way of proving that film is ingenuity before money, and of learning a bit more with every shot.","titulo":"Connecting with people through *stories*","antetitulo":"My story"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'sobre-mi' and e.orden = 1 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = 'b6ed6819-ed31-4f7f-8e57-1b024af0a267')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '7b947162-6522-4608-80eb-35df624a5d1a', 'b6ed6819-ed31-4f7f-8e57-1b024af0a267', 2, 'proceso',
  $j${"pasos":[{"titulo":"The story rules","texto":"Before cameras or lights, I want to know what you want to tell, and to whom."},{"titulo":"Rhythm is in me","texto":"I come from music and it shows in the edit: the image dances with the music."},{"titulo":"I find a way","texto":"If the budget is short, ingenuity makes up for it. A heater grille can be Vito Corleone's window."},{"titulo":"Team","texto":"Every project is a collaboration. I like to add to it and to make everyone on set feel part of it."}],"titulo":"What I bring to every *project*","antetitulo":"How I work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'sobre-mi' and e.orden = 2 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = 'b6ed6819-ed31-4f7f-8e57-1b024af0a267')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '0ffa4fdf-2114-4abf-8f51-3988d6bfe3b0', 'b6ed6819-ed31-4f7f-8e57-1b024af0a267', 3, 'cifras',
  $j${"cifras":[{"texto":"telling stories: first on YouTube, then on set","unidad":"years"},{"texto":"Adrián Muñoz's EP Oscuridad","unidad":"views"}],"titulo":"What these *stories* have achieved","antetitulo":"Recognition"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'sobre-mi' and e.orden = 3 and e.tipo = 'cifras')), true
where exists (select 1 from public.paginas where id = 'b6ed6819-ed31-4f7f-8e57-1b024af0a267')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '34648d4f-8801-4956-80e7-0ea2ed095265', 'b6ed6819-ed31-4f7f-8e57-1b024af0a267', 4, 'clientes',
  $j${"juno":{"texto":"Many of my projects are born side by side with JUNO Media. Together we've worked for these brands.","enlace":{"texto":"How we work together"}},"titulo":"They've trusted me","antetitulo":"Clients"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'sobre-mi' and e.orden = 4 and e.tipo = 'clientes')), true
where exists (select 1 from public.paginas where id = 'b6ed6819-ed31-4f7f-8e57-1b024af0a267')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'e0d28353-6337-4f4c-81bb-fc43e3d8abe9', 'b6ed6819-ed31-4f7f-8e57-1b024af0a267', 5, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"If your next project needs a point of view that connects with people, I'd love to hear from you.","titulo":"What's your next *project*?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'sobre-mi' and e.orden = 5 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = 'b6ed6819-ed31-4f7f-8e57-1b024af0a267')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', '52444d7f-4a1f-4e07-838d-a72e4d7c256d', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Work","seo_titulo":"Work · Josep Mira Lozano","seo_descripcion":"Short films, music videos, commercials, documentaries, events and social media content: cinematography, shooting and editing by Josep Mira Lozano."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'trabajos'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '4d02c4e3-ccdd-45d9-8ee1-eaeb35186884', '52444d7f-4a1f-4e07-838d-a72e4d7c256d', 0, 'texto',
  $j${"texto":"Shorts, music videos, commercials, documentaries, events and social media. Filter by service or by type.","titulo":"Stories I've helped *tell*","filtros":{"todos":[{"nombre":"Short films and documentary"},{"nombre":"Music videos"},{"nombre":"Advertising"},{"nombre":"Events"},{"nombre":"Aftermovies and concerts"},{"nombre":"Weddings"},{"nombre":"Social media"},{"nombre":"Corporate"},{"nombre":"Visuals and AI"}],"edicion":[{"nombre":"Short films and documentary"},{"nombre":"Music videos"},{"nombre":"Events"},{"nombre":"Aftermovies and concerts"},{"nombre":"Weddings"},{"nombre":"Social media"},{"nombre":"Visuals and AI"}],"filmmaker":[{"nombre":"Advertising"},{"nombre":"Music videos"},{"nombre":"Events and corporate"},{"nombre":"Aftermovies and concerts"},{"nombre":"Social media"},{"nombre":"Weddings"}],"direccion-de-fotografia":[{"nombre":"Short films and documentary"},{"nombre":"Music videos"},{"nombre":"Advertising"}]},"antetitulo":"Work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'trabajos' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = '52444d7f-4a1f-4e07-838d-a72e4d7c256d')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Weddings","seo_titulo":"Wedding films · Josep Mira Lozano","seo_descripcion":"Weddings told as a documentary-style trailer of about 20 minutes, with music chosen together with the couple."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'filmmaker-bodas'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '85765ffb-26af-44a1-8d34-9aad3f37f1d2', '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee', 0, 'texto',
  $j${"texto":"I approach every wedding as a carefully crafted cinematic piece of about 20 minutes, with the music chosen together with the couple. A film you'll always want to watch again.\n\nThe day is yours: I move discreetly so you forget the camera and the moments just happen.","titulo":"A film, not a *summary*","antetitulo":"Weddings"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-bodas' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '17f893bf-9c24-4635-8225-27e3ec33077d', '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee', 1, 'proceso',
  $j${"pasos":[{"titulo":"We get to know each other","texto":"You tell me who you are and what can't be missing."},{"titulo":"The wedding","texto":"No forced poses and no interruptions: what's genuine is what moves you later."},{"titulo":"Soundtrack","texto":"We choose it together, and I cut every moment to it so each one is unique."},{"titulo":"The film","texto":"A sharp, carefully made edit, built to move you every time you watch it."}],"titulo":"Your day, your *film*","antetitulo":"How I work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-bodas' and e.orden = 1 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '62763430-4570-4d23-8953-64301d4fa13e', '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee', 2, 'trabajos',
  $j${"texto":"For privacy, I only show stills here.","titulo":"Some *weddings*","antetitulo":"Projects"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-bodas' and e.orden = 2 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '86ac4c2e-fd2d-469c-8f0e-9411d4deba90', '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee', 3, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me. I'd love to hear it and think about how to bring it to the screen.","titulo":"Got a story to tell?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-bodas' and e.orden = 3 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = '3c89f134-ab7b-41f7-85eb-e4dbe38bd2ee')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', 'bb0c7632-0ad0-4d03-8836-e06717d092df', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Concerts and aftermovies","seo_titulo":"Concerts and aftermovies · Josep Mira Lozano","seo_descripcion":"Aftermovies and concert videos edited like a musician: music first, then image, so you feel like you're in the front row."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'filmmaker-conciertos-y-aftermovies'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '7fab8166-e107-4c15-876c-427103fb1f4a', 'bb0c7632-0ad0-4d03-8836-e06717d092df', 0, 'texto',
  $j${"texto":"An aftermovie has to make you feel like you were in the front row even if you weren't there. That's why, before touching the image, I build the music: a mix of the strongest songs that acts as the skeleton of the video.\n\nI've filmed for Tamilah y Fluxà, Mapache Events, Orquesta Azara and Miami Show.","titulo":"The live show, in a few *minutes*","antetitulo":"Concerts and aftermovies"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-conciertos-y-aftermovies' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = 'bb0c7632-0ad0-4d03-8836-e06717d092df')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'eda1a966-4b31-4cf4-8ee0-427a6f25c430', 'bb0c7632-0ad0-4d03-8836-e06717d092df', 1, 'proceso',
  $j${"pasos":[{"titulo":"I talk to the artists","texto":"I know which moments are coming and where to stand so I don't miss them."},{"titulo":"I capture what matters most","texto":"A variety of shots, effects and playback of the key songs, always thinking about the edit."},{"titulo":"I build the structure","texto":"The most striking moment at the start and the most spectacular at the close, with the atmosphere of the crowd."},{"titulo":"We create the film","texto":"The atmosphere builds, the rhythms flow and in a short time we relive the concert."}],"titulo":"How I build an *aftermovie*","antetitulo":"How I work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-conciertos-y-aftermovies' and e.orden = 1 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = 'bb0c7632-0ad0-4d03-8836-e06717d092df')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'df8f1021-e3be-4324-8b2b-b5d13a1f25c1', 'bb0c7632-0ad0-4d03-8836-e06717d092df', 2, 'trabajos',
  $j${"titulo":"Concerts and *aftermovies*","antetitulo":"Projects"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-conciertos-y-aftermovies' and e.orden = 2 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = 'bb0c7632-0ad0-4d03-8836-e06717d092df')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'e7c6ee0a-6809-443e-82a3-ef0fb2c5f1fe', 'bb0c7632-0ad0-4d03-8836-e06717d092df', 3, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me. I'd love to hear it and think about how to bring it to the screen.","titulo":"Got a story to tell?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-conciertos-y-aftermovies' and e.orden = 3 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = 'bb0c7632-0ad0-4d03-8836-e06717d092df')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', 'ad753793-7a25-4ba6-8983-6aa960a8b42c', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Social media content","seo_titulo":"Social media content · Josep Mira Lozano","seo_descripcion":"Vertical video for brands, organisations and creators, with a hook in the first seconds and the tone of each profile."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'filmmaker-contenido-para-redes'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'c68eb1fa-b61c-45bd-8b51-a781b921487e', 'ad753793-7a25-4ba6-8983-6aa960a8b42c', 0, 'texto',
  $j${"texto":"I've been creating content for more than nine years and I know what makes someone stop on your video. Every profile needs to sound different: a creator, an entertainment brand or a public body.\n\nI've made vertical pieces for Disney, the Consell Valencià de la Joventut and YouTube creators.","titulo":"Make them stop *scrolling*","antetitulo":"Social media content"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-contenido-para-redes' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = 'ad753793-7a25-4ba6-8983-6aa960a8b42c')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'c2927f6a-f96e-4d45-87fe-ee077aace372', 'ad753793-7a25-4ba6-8983-6aa960a8b42c', 1, 'proceso',
  $j${"pasos":[{"titulo":"Hook","texto":"The strongest moment, in the first three seconds."},{"titulo":"No dead time","texto":"Cuts to the music, zooms and sound design."},{"titulo":"Each client, their own tone","texto":"Light, colour, subtitles and rhythm all change."},{"titulo":"From the same shoot","texto":"If we film something longer, I pull the vertical versions from the same footage."}],"titulo":"Made for the *phone*","antetitulo":"How I work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-contenido-para-redes' and e.orden = 1 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = 'ad753793-7a25-4ba6-8983-6aa960a8b42c')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '1cf0084a-5c9b-44d6-8274-d2aa862f5395', 'ad753793-7a25-4ba6-8983-6aa960a8b42c', 2, 'trabajos',
  $j${"titulo":"Social media *content*","antetitulo":"Projects"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-contenido-para-redes' and e.orden = 2 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = 'ad753793-7a25-4ba6-8983-6aa960a8b42c')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '1a43abef-8dfc-4932-8b6d-4487455e1d13', 'ad753793-7a25-4ba6-8983-6aa960a8b42c', 3, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me. I'd love to hear it and think about how to bring it to the screen.","titulo":"Got a story to tell?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-contenido-para-redes' and e.orden = 3 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = 'ad753793-7a25-4ba6-8983-6aa960a8b42c')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', 'dd6213d2-9d18-4108-838a-e642f3aaaa4c', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Sports events","seo_titulo":"Sports events · Josep Mira Lozano","seo_descripcion":"Competition video shot at trackside: pieces for social media and television, with the speed and effort of the race."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'filmmaker-eventos-deportivos'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '1e0fba9f-decf-4fdb-850e-3b2cae34f0c8', 'dd6213d2-9d18-4108-838a-e642f3aaaa4c', 0, 'texto',
  $j${"texto":"In sport there's no second take, so almost everything depends on where I position myself. I look for the most spectacular points on the course and follow the action up close so you can feel the speed.\n\nI've filmed elite cycling for Ocisport, such as the Shimano Super Cup Massi in La Nucía.","titulo":"The race doesn't *repeat*","antetitulo":"Sports events"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-eventos-deportivos' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = 'dd6213d2-9d18-4108-838a-e642f3aaaa4c')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '5382a75a-4d3c-4095-8f99-3045acc9eec6', 'dd6213d2-9d18-4108-838a-e642f3aaaa4c', 1, 'proceso',
  $j${"pasos":[{"titulo":"I study the course","texto":"I choose the points where the race looks most spectacular."},{"titulo":"Fast, tight camera","texto":"Precise tracking so you can feel the speed."},{"titulo":"Enhanced sound","texto":"Wheels, effort and crowd over a strong musical base."},{"titulo":"A pack for every channel","texto":"Reels for social media and longer pieces at broadcast quality."}],"titulo":"At *trackside*","antetitulo":"How I work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-eventos-deportivos' and e.orden = 1 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = 'dd6213d2-9d18-4108-838a-e642f3aaaa4c')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '092f7ed9-f953-4cc0-8b0c-44f1b31ed02b', 'dd6213d2-9d18-4108-838a-e642f3aaaa4c', 2, 'trabajos',
  $j${"titulo":"*Sports* events","antetitulo":"Projects"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-eventos-deportivos' and e.orden = 2 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = 'dd6213d2-9d18-4108-838a-e642f3aaaa4c')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '19d13dea-0897-4235-859d-3c03a07c5742', 'dd6213d2-9d18-4108-838a-e642f3aaaa4c', 3, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me. I'd love to hear it and think about how to bring it to the screen.","titulo":"Got a story to tell?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-eventos-deportivos' and e.orden = 3 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = 'dd6213d2-9d18-4108-838a-e642f3aaaa4c')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Ads and corporate video","seo_titulo":"Ads and corporate video · Josep Mira Lozano","seo_descripcion":"Commercials and company films that tell a story. I take the project from idea to edit or join your production company's crew."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'filmmaker-spots-y-corporativo'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '76f891e5-e9b0-4e64-835b-b7ee2dc0073c', '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc', 0, 'texto',
  $j${"texto":"A commercial or a company film works when it tells a story, not when it shows a catalogue. I look for what's really behind the brand and turn it into something people want to watch to the end.\n\nI can take on the whole project, from idea to edit, or join your production company's crew.","titulo":"Telling something with *soul*","antetitulo":"Ads and corporate video"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-spots-y-corporativo' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '9f395e43-4e67-41b0-8ab0-42260dbee96c', '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc', 1, 'proceso',
  $j${"pasos":[{"titulo":"I listen","texto":"What you want to tell, to whom and where it will be seen."},{"titulo":"I propose","texto":"An idea and how to shoot it. If there's already a script, I adapt to it."},{"titulo":"I shoot","texto":"Casting, locations and shoot, with my eye already on the edit."},{"titulo":"I deliver","texto":"Editing, colour and sound, plus social media versions cut from the same footage."}],"titulo":"From idea to *screen*","antetitulo":"How I work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-spots-y-corporativo' and e.orden = 1 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '1a1d7602-dbe0-4b80-8188-e113b3f9a061', '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc', 2, 'trabajos',
  $j${"titulo":"*Ads and corporate videos*","antetitulo":"Projects"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-spots-y-corporativo' and e.orden = 2 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'ef96b997-ed1e-4f28-881e-b5a6b0ee1fdb', '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc', 3, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me. I'd love to hear it and think about how to bring it to the screen.","titulo":"Got a story to tell?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-spots-y-corporativo' and e.orden = 3 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = '54e4f9b1-7fe1-49d1-8eb9-b01eefbd3bcc')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', 'a00272d5-9d75-479b-8775-e1dce43ea471', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"Music videos","seo_titulo":"Music videos · Josep Mira Lozano","seo_descripcion":"Music videos shot in the service of the song: from the artist's idea to the shooting plan and an edit that follows the track."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'filmmaker-videoclips'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'da96bb40-d036-43fe-8da9-d6419628de89', 'a00272d5-9d75-479b-8775-e1dce43ea471', 0, 'texto',
  $j${"texto":"I come from music, so for me a music video starts with the song: I listen until I know what each part asks for.\n\nSometimes the idea is the artist's and my job is to make it shootable; other times we write it together from scratch. Either way, every shot serves the track.","titulo":"The song *rules*","antetitulo":"Music videos"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-videoclips' and e.orden = 0 and e.tipo = 'texto')), true
where exists (select 1 from public.paginas where id = 'a00272d5-9d75-479b-8775-e1dce43ea471')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'f37491d0-7fe3-4f79-880b-d0b9763528fb', 'a00272d5-9d75-479b-8775-e1dce43ea471', 1, 'proceso',
  $j${"pasos":[{"titulo":"I listen to the track","texto":"I look for the story it tells and the changes where the image has to turn."},{"titulo":"Shooting plan","texto":"I turn the song into a plan: which shot goes with each part, with which lens and what movement."},{"titulo":"I shoot","texto":"With playback so lips and instruments line up, and lighting designed for each mood."},{"titulo":"I cut to the song","texto":"The cuts follow the changes in the track, not a fixed rhythm."}],"titulo":"From the song to the *shoot*","antetitulo":"How I work"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-videoclips' and e.orden = 1 and e.tipo = 'proceso')), true
where exists (select 1 from public.paginas where id = 'a00272d5-9d75-479b-8775-e1dce43ea471')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'c37339a9-8f5d-4cec-83a8-43df2d8d69ff', 'a00272d5-9d75-479b-8775-e1dce43ea471', 2, 'trabajos',
  $j${"titulo":"Music videos I've *shot*","antetitulo":"Projects"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-videoclips' and e.orden = 2 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = 'a00272d5-9d75-479b-8775-e1dce43ea471')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '74b0c932-0dc0-495b-8fe0-44f9e4691cc6', 'a00272d5-9d75-479b-8775-e1dce43ea471', 3, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me. I'd love to hear it and think about how to bring it to the screen.","titulo":"Got a story to tell?","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'filmmaker-videoclips' and e.orden = 3 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = 'a00272d5-9d75-479b-8775-e1dce43ea471')
on conflict (id) do nothing;

insert into public.paginas
select (jsonb_populate_record(null::public.paginas, to_jsonb(p) || jsonb_build_object('id', '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8', 'idioma', 'en', 'id_antiguo', null, 'estado', 'publicado') || $j${"titulo":"JUNO Media","seo_titulo":"JUNO Media and Josep Mira Lozano · A partnership built on trust","seo_descripcion":"Josep Mira Lozano and JUNO Media, an audiovisual and film production company: a professional, artistic and personal collaboration, and what it brings to your project."}$j$::jsonb)).*
from public.paginas p
where p.idioma = 'es' and p.slug = 'juno-media'
on conflict do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'f5352baa-3a8a-46b8-822d-ea448edb7d95', '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8', 0, 'colaboracion',
  $j${"texto":"JUNO Media is an audiovisual and film production company I share a good part of my projects with. We work side by side, with the same standards and the same care on every job.","titulo":"A filmmaker and a studio, *in synergy*"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'juno-media' and e.orden = 0 and e.tipo = 'colaboracion')), true
where exists (select 1 from public.paginas where id = '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'cefe9b00-8eee-4f0f-8d2a-460c04bdb577', '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8', 1, 'colaboracion',
  $j${"titulo":"What brings us *together*","facetas":[{"titulo":"Professional","texto":"Noelia Fluxà and I carry out the projects that come into JUNO Media. We know each other's method and timing, and it shows on every shoot and every delivery."},{"titulo":"Artistic","texto":"We share a sense of light, framing and rhythm. Ideas get discussed and refined, and they go further than if we worked on them separately."},{"titulo":"Personal","texto":"Behind it are trust and many hours shooting together. JUNO Media stays close to every client, and that same closeness is what we share."}],"antetitulo":"The relationship"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'juno-media' and e.orden = 1 and e.tipo = 'colaboracion')), true
where exists (select 1 from public.paginas where id = '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '35f98b89-b8b5-4139-837c-512f4961e114', '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8', 2, 'colaboracion',
  $j${"texto":"Some projects need more than a camera: more crew, more resources and a production that holds everything together from start to finish. In those cases, JUNO Media takes care of production and your project is in the hands of a team that has already shot together many times.","titulo":"When the project calls for *a production company*","opciones":[{"titulo":"If you choose it","texto":"From the very first conversation you can ask for your project to be made with JUNO Media."},{"titulo":"If I suggest it","texto":"If I see that your project needs a production company's hands, I'll tell you before we start."}],"antetitulo":"For your project"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'juno-media' and e.orden = 2 and e.tipo = 'colaboracion')), true
where exists (select 1 from public.paginas where id = '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '93e89c7a-0755-47c2-8949-c023ded1985b', '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8', 3, 'trabajos',
  $j${"titulo":"What we've made *together*","antetitulo":"Made with JUNO Media"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'juno-media' and e.orden = 3 and e.tipo = 'trabajos')), true
where exists (select 1 from public.paginas where id = '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select 'e15e9617-349c-4d51-86f7-7e5816e92648', '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8', 4, 'colaboracion',
  $j${"texto":"An audiovisual and film production company that tailors every project, with the highest standards of demand and quality. Advertising, music videos, concerts and content for brands, always in service of each client's essence.","enlace":{"texto":"Visit junomedia.es"},"rotulo":"Brands and artists we've worked with together","antetitulo":"The production company"}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'juno-media' and e.orden = 4 and e.tipo = 'colaboracion')), true
where exists (select 1 from public.paginas where id = '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8')
on conflict (id) do nothing;
insert into public.bloques (id, pagina_id, orden, tipo, datos, visible)
select '3bce752b-34b6-4f10-8432-38d81e943bcd', '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8', 5, 'llamada',
  $j${"nota":"I reply personally, usually within 24 hours.","texto":"Tell me what you have in mind. We'll shape it together and, if needed, bring in JUNO Media.","titulo":"Tell me about your *project*","opciones":["Music video","Short film","Commercial","Event","Wedding","Social media"]}$j$::jsonb || jsonb_build_object('_es', (select e.id from public.bloques e join public.paginas pe on pe.id = e.pagina_id
    where pe.idioma = 'es' and pe.slug = 'juno-media' and e.orden = 5 and e.tipo = 'llamada')), true
where exists (select 1 from public.paginas where id = '4e5a2a0a-9846-4376-8e20-6f8f6fa367a8')
on conflict (id) do nothing;

commit;
