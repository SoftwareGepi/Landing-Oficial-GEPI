import { Flecha } from './comoTrabajamos/partes'
import { Sello } from './Logo'
import { enlaceWhatsApp } from './whatsapp'
import './contacto-footer-mobile.css'

const NUMERO_WHATSAPP = '2657 24-9135'
const MENSAJE_WHATSAPP = 'Hola, te hablo desde la página de GEPI'
const ENLACE_WHATSAPP = enlaceWhatsApp(MENSAJE_WHATSAPP)

export default function SeccionContacto() {
  const textoBoton = (
    <>
      Escribinos por WhatsApp
      <Flecha className="size-4 shrink-0" />
    </>
  )

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" data-espacio-inicio="reducido" className="espaciado-seccion">
      <div className="contacto-composicion contenedor-landing flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div>
          <Sello texto="Próximo paso" />
          <h2 id="contacto-titulo" className="text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
            Hablemos de tu proyecto.
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-tinta-suave text-pretty">
            Conocemos tu necesidad, evaluamos el alcance y definimos una propuesta adaptada a tu empresa.
          </p>
          <p className="mt-3 text-tinta-suave">
            WhatsApp: <a href={ENLACE_WHATSAPP} className="inline-block whitespace-nowrap font-medium text-tinta underline underline-offset-4">{NUMERO_WHATSAPP}</a>
          </p>
        </div>

        <div className="contacto-mobile">
          <div className="contacto-reunion">
            <svg viewBox="0 0 96 66" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="49" cy="34" r="9" fill="var(--color-senal)" stroke="none" />
              <path d="M10 8h34a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H26l-9 9v-9h-7a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5Z" />
              <path d="M53 28h31a6 6 0 0 1 6 6v17a6 6 0 0 1-6 6h-5v8l-9-8H53a6 6 0 0 1-6-6V34a6 6 0 0 1 6-6ZM15 17h23m-23 6h23m-23 6h13m28 9h23m-23 6h19m-19 6h12" />
            </svg>
            <div>
              <p>Primera reunión sin cargo.</p>
              <p>30 minutos para conocer tu necesidad.</p>
            </div>
          </div>
          <a href={ENLACE_WHATSAPP} className="cta-inicio contacto-mobile-cta">
            {textoBoton}
          </a>
        </div>

        <div className="contacto-panel-anterior flex shrink-0 flex-col items-start gap-3">
          <a href={ENLACE_WHATSAPP} className="cta-inicio max-w-full gap-3 focus-visible:outline-tinta">
            {textoBoton}
          </a>
          <p className="text-sm text-tinta-suave">Primera reunión sin cargo.</p>
        </div>
      </div>
    </section>
  )
}
