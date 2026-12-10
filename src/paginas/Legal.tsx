import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal } from "@/components/legales/PaginaLegal";
import { PanelPreferenciasCookies } from "@/components/legales/PanelPreferenciasCookies";
import { DATOS_LEGALES } from "@/lib/datos/legales";
import { traductorDe } from "@/lib/i18n/textos";
import { type Idioma, rutasDe } from "@/lib/rutas";
import { alternativas } from "@/lib/seo/alternativas";

// Páginas legales. En inglés son una traducción de cortesía: el texto legal que vale es el español.

const META = {
  avisoLegal: { es: ["Aviso legal", "Información general y condiciones de uso del sitio web."], en: ["Legal notice", "General information and terms of use of the website."] },
  privacidad: { es: ["Política de privacidad", "Información sobre el tratamiento de datos personales según el RGPD y la LOPDGDD."], en: ["Privacy policy", "Information on the processing of personal data under the GDPR and Spanish data protection law."] },
  cookies: { es: ["Política de cookies", "Información sobre las cookies utilizadas en esta web y gestión del consentimiento."], en: ["Cookie policy", "Information about the cookies used on this website and how to manage your consent."] },
} as const;

export function metadatosLegal(clave: keyof typeof META, idioma: Idioma): Metadata {
  const [title, description] = META[clave][idioma];
  return { title, description, robots: { index: false, follow: true }, alternates: alternativas(rutasDe(idioma)[clave], idioma) };
}

export function PaginaAvisoLegal({ idioma }: { idioma: Idioma }) {
  const RUTAS = rutasDe(idioma);
  const t = traductorDe(idioma);
  void RUTAS;
  void t;
  return idioma === "en" ? (
    <PaginaLegal activa="aviso-legal" idioma="en" titulo="Legal *notice*">
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">1. Website owner (LSSI-CE)</h2>
        <p>
          In compliance with the duty of information set out in Article 10 of Spanish Law 34/2002 of 11 July on Information Society Services and Electronic Commerce (LSSI-CE), the following details identify the owner of this website:
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[var(--jm-texto)]">Owner:</strong> {DATOS_LEGALES.titular}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Tax ID (NIF / DNI):</strong> {DATOS_LEGALES.nif}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Address for notifications:</strong> {DATOS_LEGALES.domicilio}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Contact email:</strong> {DATOS_LEGALES.correo}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Website:</strong> {t(DATOS_LEGALES.dominio)}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">2. Purpose and terms of use</h2>
        <p>
          This website exists to showcase an audiovisual portfolio, projects in cinematography, filmmaking and editing, and to offer a direct professional way to get in touch with its owner.
        </p>
        <p>
          Accessing and browsing this website makes you a user and implies acceptance of these terms of use. Users agree to use the website and its content properly and lawfully, and to refrain from any unlawful activity or activity contrary to good faith and the legal order.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">3. Intellectual and industrial property</h2>
        <p>
          The texts, photographs, stills, audiovisual pieces, graphic design and source code of this website belong to the website owner or to the production companies, artists and clients each project was made with (credited in the corresponding project sheet), and are protected by current intellectual and industrial property legislation.
        </p>
        <p>
          Reproducing, distributing, publicly communicating or transforming all or part of this website’s content for commercial purposes is prohibited without the prior written authorisation of its respective owners.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">4. Disclaimer and links</h2>
        <p>
          The owner works to keep the content and technical operation of the website accurate and up to date, but cannot guarantee the absence of occasional interruptions or errors beyond their control. For links to third-party sites (such as YouTube, Instagram or the websites of clients and production companies), the owner has no control over those sites and accepts no responsibility for their content or their own policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">5. Applicable law and jurisdiction</h2>
        <p>
          These terms are governed by Spanish law. For any dispute arising from access to or use of this website, the parties submit to the courts and tribunals that have jurisdiction under current procedural rules.
        </p>
      </section>
</PaginaLegal>
  ) : (
    <PaginaLegal activa="aviso-legal" idioma="es" titulo="Aviso *legal*">
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">1. Datos identificativos del titular (LSSI-CE)</h2>
        <p>
          En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan a continuación los datos identificativos del titular de este sitio web:
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[var(--jm-texto)]">Titular:</strong> {DATOS_LEGALES.titular}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">NIF / DNI:</strong> {DATOS_LEGALES.nif}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Domicilio a efectos de notificaciones:</strong> {DATOS_LEGALES.domicilio}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Correo electrónico de contacto:</strong> {DATOS_LEGALES.correo}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Sitio web:</strong> {DATOS_LEGALES.dominio}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">2. Objeto y condiciones de uso</h2>
        <p>
          Este sitio web tiene por objeto mostrar el portfolio audiovisual, los proyectos de dirección de fotografía, realización y edición, así como ofrecer una vía de contacto profesional directa con el titular.
        </p>
        <p>
          El acceso y la navegación por este sitio web atribuyen la condición de persona usuaria e implican la aceptación de las presentes condiciones de uso. La persona usuaria se compromete a hacer un uso adecuado y lícito del sitio web y de sus contenidos, absteniéndose de realizar actividades ilícitas o contrarias a la buena fe y al ordenamiento jurídico.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">3. Propiedad intelectual e industrial</h2>
        <p>
          Los textos, fotografías, fotogramas, piezas audiovisuales, diseño gráfico y código fuente de este sitio web son titularidad del responsable de la web o de las productoras, artistas y clientes con los que se ha realizado cada proyecto (citados en la ficha técnica correspondiente), y están protegidos por la legislación vigente sobre propiedad intelectual e industrial.
        </p>
        <p>
          Queda prohibida la reproducción, distribución, comunicación pública o transformación total o parcial de los contenidos de esta web con fines comerciales sin la autorización previa y por escrito de sus respectivos titulares.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">4. Exclusión de responsabilidad y enlaces</h2>
        <p>
          El titular procura que los contenidos y el funcionamiento técnico del sitio web sean precisos y estén actualizados, sin que pueda garantizar la inexistencia de interrupciones puntuales o errores ajenos a su control. En el caso de enlaces a sitios de terceros (como YouTube, Instagram o webs de clientes y productoras), el titular no ejerce control sobre dichos sitios ni asume responsabilidad por sus contenidos o políticas propias.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">5. Legislación aplicable y jurisdicción</h2>
        <p>
          Las presentes condiciones se rigen por la legislación española. Para cualquier controversia que pudiera derivarse del acceso o uso de este sitio web, las partes se someten a los Juzgados y Tribunales que correspondan conforme a la normativa procesal vigente.
        </p>
      </section>
    </PaginaLegal>
  );
}

export function PaginaPrivacidad({ idioma }: { idioma: Idioma }) {
  const RUTAS = rutasDe(idioma);
  const t = traductorDe(idioma);
  void RUTAS;
  void t;
  return idioma === "en" ? (
    <PaginaLegal activa="privacidad" idioma="en" titulo="Privacy *policy*">
      <section className="space-y-3">
        <p>
          This Privacy Policy governs the processing of personal data provided through the contact form on this website, in accordance with <strong className="text-[var(--jm-texto)]">Regulation (EU) 2016/679 (GDPR)</strong> and <strong className="text-[var(--jm-texto)]">Spanish Organic Law 3/2018 on the Protection of Personal Data and the guarantee of digital rights (LOPDGDD)</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">1. Data controller</h2>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[var(--jm-texto)]">Name:</strong> {DATOS_LEGALES.titular}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Tax ID (NIF / DNI):</strong> {DATOS_LEGALES.nif}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Postal address:</strong> {DATOS_LEGALES.domicilio}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Email:</strong> {DATOS_LEGALES.correo}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">2. Data collected and purpose</h2>
        <p>
          The contact form only asks for the data needed to answer your enquiry: <strong className="text-[var(--jm-texto)]">name, email address, phone number (optional), the type of project or service you are interested in, and the message you send</strong>. No special categories of personal data are requested or processed.
        </p>
        <p>The data you provide is processed for the following purposes:</p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Replying personally to enquiries about cinematography, filmmaking and audiovisual editing projects and services.</li>
          <li>Maintaining the professional communication that follows from the request sent by the person concerned.</li>
        </ul>
        <p>
          This data is not used to send mass advertising newsletters or to build automated profiles.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">3. Legal basis</h2>
        <p>
          The legal basis for processing is the <strong className="text-[var(--jm-texto)]">express consent</strong> of the person concerned, given by ticking the acceptance box and sending the contact form (Art. 6.1.a GDPR) and, where applicable, the application of pre-contractual measures at the request of the person concerned (Art. 6.1.b GDPR).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">4. Data retention</h2>
        <p>
          Personal data is kept for as long as needed to deal with your enquiry and, if it leads to a commission or professional collaboration, for as long as the relationship lasts and for the legally required periods to address possible legal or tax liabilities. If no professional relationship begins, messages are deleted periodically once the enquiry has been resolved.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">5. Recipients and data processors</h2>
        <p>
          Your data is not transferred or sold to third parties, except where required by law. The following providers act as data processors for the technical operation of the website and for receiving enquiries:
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[var(--jm-texto)]">Supabase (European Union region, eu-west-3):</strong> secure storage of the database of messages received through the website.
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Formspree, Inc.:</strong> technical service that emails the controller when a message arrives through the contact form, covered by standard contractual clauses and the EU-US Data Privacy Framework.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">6. Your rights</h2>
        <p>
          Everyone has the right to obtain confirmation of whether their personal data is being processed and to exercise, at any time, their rights of <strong className="text-[var(--jm-texto)]">access, rectification, erasure, objection, restriction of processing and portability</strong>, as well as to withdraw the consent given, by writing to {DATOS_LEGALES.correo}.
        </p>
        <p>
          If you believe the processing of your data does not comply with current regulations, you also have the right to lodge a complaint with the <strong className="text-[var(--jm-texto)]">Spanish Data Protection Agency (AEPD)</strong> at{" "}
          <a href="https://www.aepd.es" target="_blank" rel="noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-[var(--jm-texto)]">
            www.aepd.es
          </a>
          .
        </p>
        <p>
          For information about analytics cookies and how to manage them, see the{" "}
          <Link href={RUTAS.cookies} className="underline decoration-white/30 underline-offset-4 hover:text-[var(--jm-texto)]">
            Cookie Policy
          </Link>
          .
        </p>
      </section>
</PaginaLegal>
  ) : (
    <PaginaLegal activa="privacidad" idioma="es" titulo="Política de *privacidad*">
      <section className="space-y-3">
        <p>
          Esta Política de Privacidad regula el tratamiento de los datos personales facilitados a través del formulario de contacto de este sitio web, de acuerdo con el <strong className="text-[var(--jm-texto)]">Reglamento (UE) 2016/679 (RGPD)</strong> y la <strong className="text-[var(--jm-texto)]">Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD)</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">1. Responsable del tratamiento</h2>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[var(--jm-texto)]">Identidad:</strong> {DATOS_LEGALES.titular}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">NIF / DNI:</strong> {DATOS_LEGALES.nif}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Dirección postal:</strong> {DATOS_LEGALES.domicilio}
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Correo electrónico:</strong> {DATOS_LEGALES.correo}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">2. Datos que se recogen y finalidad</h2>
        <p>
          A través del formulario de contacto únicamente se solicitan los datos necesarios para atender la consulta: <strong className="text-[var(--jm-texto)]">nombre, correo electrónico, teléfono (opcional), tipo de proyecto o servicio de interés y el mensaje enviado</strong>. No se solicitan ni tratan categorías especiales de datos personales.
        </p>
        <p>Los datos facilitados se tratan con las siguientes finalidades:</p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Responder personalmente a las consultas sobre proyectos y servicios de dirección de fotografía, realización (filmmaker) y edición audiovisual.</li>
          <li>Mantener la comunicación profesional derivada de la solicitud enviada por la persona interesada.</li>
        </ul>
        <p>
          No se utilizan estos datos para el envío de boletines publicitarios masivos ni para elaborar perfiles automatizados.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">3. Base jurídica del tratamiento</h2>
        <p>
          La base legal para el tratamiento de los datos es el <strong className="text-[var(--jm-texto)]">consentimiento expreso</strong> de la persona interesada al marcar la casilla de aceptación y enviar el formulario de contacto (art. 6.1.a RGPD), así como, en su caso, la aplicación de medidas precontractuales a petición de la propia persona interesada (art. 6.1.b RGPD).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">4. Conservación de los datos</h2>
        <p>
          Los datos personales se conservarán durante el tiempo necesario para atender la consulta y, en caso de que dé lugar a un encargo o colaboración profesional, mientras dure la relación y durante los plazos legalmente exigibles para atender posibles responsabilidades legales o fiscales. Si no se inicia relación profesional, los mensajes se suprimirán periódicamente una vez resuelta la consulta.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">5. Destinatarios y encargados del tratamiento</h2>
        <p>
          Los datos no se ceden ni venden a terceros, salvo obligación legal. Para el funcionamiento técnico de la web y la recepción de las consultas intervienen como encargados del tratamiento:
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[var(--jm-texto)]">Supabase (región Unión Europea, eu-west-3):</strong> almacenamiento seguro de la base de datos de mensajes recibidos desde la web.
          </li>
          <li>
            <strong className="text-[var(--jm-texto)]">Formspree, Inc.:</strong> servicio técnico de notificación por correo electrónico al responsable cuando entra un mensaje en el formulario de contacto, amparado por las cláusulas contractuales tipo y el Marco de Privacidad de Datos UE-EE. UU.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">6. Derechos de las personas interesadas</h2>
        <p>
          Cualquier persona tiene derecho a obtener confirmación sobre si se están tratando sus datos personales y a ejercer en cualquier momento sus derechos de <strong className="text-[var(--jm-texto)]">acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad</strong>, así como a retirar el consentimiento prestado, escribiendo a {DATOS_LEGALES.correo}.
        </p>
        <p>
          Asimismo, si considera que el tratamiento de sus datos no se ajusta a la normativa vigente, tiene derecho a presentar una reclamación ante la <strong className="text-[var(--jm-texto)]">Agencia Española de Protección de Datos (AEPD)</strong> en{" "}
          <a href="https://www.aepd.es" target="_blank" rel="noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-[var(--jm-texto)]">
            www.aepd.es
          </a>
          .
        </p>
        <p>
          Para información sobre el uso de cookies analíticas y cómo gestionarlas, puede consultar la{" "}
          <Link href={RUTAS.cookies} className="underline decoration-white/30 underline-offset-4 hover:text-[var(--jm-texto)]">
            Política de cookies
          </Link>
          .
        </p>
      </section>
    </PaginaLegal>
  );
}

export function PaginaCookies({ idioma }: { idioma: Idioma }) {
  const RUTAS = rutasDe(idioma);
  const t = traductorDe(idioma);
  void RUTAS;
  void t;
  return idioma === "en" ? (
    <PaginaLegal activa="cookies" idioma="en" titulo="Cookie *policy*">
      <section className="space-y-3">
        <p>
          In compliance with Article 22.2 of Law 34/2002 (LSSI-CE) and the Spanish Data Protection Agency (AEPD) guide on the use of cookies, this page sets out which cookies and local storage technologies this website uses, and how you can configure them or withdraw your consent at any time.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">1. Your current preference</h2>
        <PanelPreferenciasCookies />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">2. What are cookies?</h2>
        <p>
          Cookies and browser local storage are small files or records that a website saves on your device to remember technical preferences (such as the visual theme or your choice about the cookie notice) or, if you expressly allow it, to measure how the site is used in aggregate.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">3. Cookies used on this website</h2>

        <div className="space-y-2 rounded-2xl border border-[var(--jm-borde)] bg-white/[0.02] p-5">
          <h3 className="font-bold text-[var(--jm-texto)]">a) Technical or strictly necessary (exempt from consent)</h3>
          <p className="text-sm">
            They allow the website to work and remember your interface preferences:
          </p>
          <ul className="list-disc space-y-1 pl-6 text-sm">
            <li>
              <code className="text-[var(--jm-texto)]">jm-tema</code> (local storage): remembers whether you prefer the site in dark or light mode.
            </li>
            <li>
              <code className="text-[var(--jm-texto)]">jm-cookies-consentimiento</code> (local storage): remembers whether you accepted or rejected analytics cookies, so the notice isn’t shown again on every visit.
            </li>
            <li>
              Administration session cookies (<code className="text-[var(--jm-texto)]">sb-*</code>): used only when the owner signs in to the private editing panel. They are not installed for visitors of the public website.
            </li>
          </ul>
        </div>

        <div className="space-y-2 rounded-2xl border border-[var(--jm-borde)] bg-white/[0.02] p-5">
          <h3 className="font-bold text-[var(--jm-texto)]">b) Third-party analytics cookies (only if you accept them)</h3>
          <p className="text-sm">
            They are only downloaded and activated if you press “Accept” in the cookie banner or in the panel above:
          </p>
          <ul className="list-disc space-y-1 pl-6 text-sm">
            <li>
              <strong className="text-[var(--jm-texto)]">Provider:</strong> Google Ireland Limited (Google Analytics 4, identifier <code className="text-[var(--jm-texto)]">{DATOS_LEGALES.ga4Id}</code>).
            </li>
            <li>
              <strong className="text-[var(--jm-texto)]">Cookies:</strong> <code className="text-[var(--jm-texto)]">_ga</code> and <code className="text-[var(--jm-texto)]">_ga_*</code> (maximum duration: 2 years).
            </li>
            <li>
              <strong className="text-[var(--jm-texto)]">Purpose:</strong> statistical, aggregated counting of visits and sections viewed in order to improve the website, with IP anonymisation enabled.
            </li>
            <li>
              <strong className="text-[var(--jm-texto)]">More information:</strong>{" "}
              <a
                href="https://policies.google.com/technologies/cookies?hl=en"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/30 underline-offset-4 hover:text-[var(--jm-texto)]"
              >
                Google’s cookie policy
              </a>
              .
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">4. Embedded third-party content</h2>
        <p>
          Some project pages show videos hosted on YouTube or Instagram posts when you choose to play them. When you interact with those external players, the platforms concerned (Google/YouTube or Meta/Instagram) may apply their own technical and cookie policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">5. How to delete or block cookies from your browser</h2>
        <p>
          Besides the panel above and the “Cookie settings” link at the foot of every page, you can allow, block or delete the cookies stored on your device through the settings of the browser you use (Chrome, Safari, Firefox, Edge or others).
        </p>
      </section>
</PaginaLegal>
  ) : (
    <PaginaLegal activa="cookies" idioma="es" titulo="Política de *cookies*">
      <section className="space-y-3">
        <p>
          En cumplimiento del artículo 22.2 de la Ley 34/2002 (LSSI-CE) y de la Guía sobre el uso de las cookies de la Agencia Española de Protección de Datos (AEPD), aquí se detalla qué cookies y tecnologías de almacenamiento local utiliza este sitio web y cómo puedes configurarlas o revocar tu consentimiento en cualquier momento.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">1. Tu preferencia actual</h2>
        <PanelPreferenciasCookies />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">2. ¿Qué son las cookies?</h2>
        <p>
          Las cookies y el almacenamiento local del navegador son pequeños archivos o registros que una página web guarda en tu dispositivo para recordar preferencias técnicas (como el tema visual o tu elección sobre el aviso de cookies) o, si lo autorizas expresamente, medir de forma agregada el uso de la web.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">3. Cookies utilizadas en esta web</h2>

        <div className="space-y-2 rounded-2xl border border-[var(--jm-borde)] bg-white/[0.02] p-5">
          <h3 className="font-bold text-[var(--jm-texto)]">a) Técnicas o estrictamente necesarias (exentas de consentimiento)</h3>
          <p className="text-sm">
            Permiten el funcionamiento básico de la web y recordar tus preferencias de interfaz:
          </p>
          <ul className="list-disc space-y-1 pl-6 text-sm">
            <li>
              <code className="text-[var(--jm-texto)]">jm-tema</code> (almacenamiento local): guarda si prefieres ver la web en modo oscuro o claro.
            </li>
            <li>
              <code className="text-[var(--jm-texto)]">jm-cookies-consentimiento</code> (almacenamiento local): recuerda si has aceptado o rechazado las cookies analíticas para no volver a mostrarte el aviso en cada visita.
            </li>
            <li>
              Cookies de sesión de administración (<code className="text-[var(--jm-texto)]">sb-*</code>): se usan exclusivamente cuando el titular inicia sesión en el panel de edición privado. No se instalan para los visitantes de la web pública.
            </li>
          </ul>
        </div>

        <div className="space-y-2 rounded-2xl border border-[var(--jm-borde)] bg-white/[0.02] p-5">
          <h3 className="font-bold text-[var(--jm-texto)]">b) Cookies analíticas de terceros (solo si las aceptas)</h3>
          <p className="text-sm">
            Únicamente se descargan y activan si pulsas el botón «Aceptar» en el banner de cookies o en el panel superior:
          </p>
          <ul className="list-disc space-y-1 pl-6 text-sm">
            <li>
              <strong className="text-[var(--jm-texto)]">Proveedor:</strong> Google Ireland Limited (Google Analytics 4, identificador <code className="text-[var(--jm-texto)]">{DATOS_LEGALES.ga4Id}</code>).
            </li>
            <li>
              <strong className="text-[var(--jm-texto)]">Cookies:</strong> <code className="text-[var(--jm-texto)]">_ga</code> y <code className="text-[var(--jm-texto)]">_ga_*</code> (duración máxima: 2 años).
            </li>
            <li>
              <strong className="text-[var(--jm-texto)]">Finalidad:</strong> contabilizar de forma estadística y agregada las visitas y secciones consultadas para mejorar el sitio web, con anonimización de dirección IP activada.
            </li>
            <li>
              <strong className="text-[var(--jm-texto)]">Más información:</strong>{" "}
              <a
                href="https://policies.google.com/technologies/cookies?hl=es"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/30 underline-offset-4 hover:text-[var(--jm-texto)]"
              >
                Política de cookies de Google
              </a>
              .
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">4. Contenidos embebidos de terceros</h2>
        <p>
          Algunas fichas de proyectos muestran vídeos alojados en YouTube o publicaciones de Instagram cuando decides reproducirlos. Al interactuar con dichos reproductores externos, las plataformas correspondientes (Google/YouTube o Meta/Instagram) pueden aplicar sus propias políticas técnicas y de cookies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--jm-texto)]">5. Cómo eliminar o bloquear las cookies desde tu navegador</h2>
        <p>
          Además del panel de arriba y del enlace «Configurar cookies» situado en el pie de todas las páginas, puedes permitir, bloquear o eliminar las cookies instaladas en tu equipo mediante la configuración de las opciones del navegador que utilices (Chrome, Safari, Firefox, Edge u otros).
        </p>
      </section>
    </PaginaLegal>
  );
}
