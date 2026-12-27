import { SITE } from "@/lib/site";
import { PRIVACY_LANGUAGES } from "@/lib/langs";

// Spanish version of /privacy. Same content; keep all versions in step.
export const metadata = {
  title: "Política de privacidad",
  description: "Qué recoge CarPriceRadar y qué no: sin cuentas, sin venta de datos y análisis solo con su consentimiento.",
  alternates: { canonical: "/es/privacidad", languages: PRIVACY_LANGUAGES },
};

export default function Privacidad() {
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <p className="eyebrow">Sus datos</p>
          <h1>Política de privacidad</h1>
          <p className="lead">
            {SITE.name} recoge lo menos posible. Aquí se explica qué significa eso para usted.{" "}
            <a href="/privacy" hrefLang="en" lang="en">Privacy policy in English</a>
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 680 }}>
          <h2>Sin cuentas ni datos personales</h2>
          <p className="muted">
            En {SITE.name} no se registra, y no le pedimos nombre, correo electrónico ni datos de pago. Nunca vemos su reserva: se hace
            por completo en el sitio web del socio.
          </p>

          <h2>Enlaces de reserva y cookies de los socios</h2>
          <p className="muted">
            Si pulsa un enlace de reserva, sale de {SITE.name} y va a un socio como Discover Cars. Ese socio puede instalar una cookie
            para atribuirnos la reserva si la hace. Para esa cookie y para todo lo que haga en el sitio del socio rige su política de
            privacidad, no la nuestra.
          </p>

          <h2>Análisis</h2>
          <p className="muted">
            Solo si elige «Aceptar todas» o activa el análisis en las preferencias de cookies, el sitio carga Google Analytics 4. Entonces
            se instalan cookies cuyo nombre empieza por _ga y Google recibe datos de su visita: qué páginas ve, cómo llegó, el tipo de
            dispositivo y navegador y una ubicación aproximada. Google Analytics 4 no registra ni guarda direcciones IP completas. Solo
            usamos los informes para ver qué páginas son útiles; las funciones publicitarias están desactivadas. La base legal es su
            consentimiento. Google Ireland Limited trata estos datos por nuestra cuenta; una transferencia a Estados Unidos es posible
            al amparo del Marco de Privacidad de Datos UE-EE. UU. Puede retirar el consentimiento en cualquier momento con el botón
            «Cookies» al pie de cada página; las cookies _ga se eliminan entonces. No vendemos ni cedemos datos de visitantes.
          </p>

          <h2>Cambios y contacto</h2>
          <p className="muted">
            Si esta política cambia, la nueva versión estará aquí. ¿Preguntas sobre privacidad? Puede escribirnos a través de nuestra{" "}
            <a href="/about" hrefLang="en" lang="en">página About</a> (en inglés).
          </p>
        </div>
      </section>
    </main>
  );
}
