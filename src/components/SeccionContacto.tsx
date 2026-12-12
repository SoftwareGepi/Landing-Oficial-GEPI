import { Flecha } from './comoTrabajamos/partes'
import { Sello } from './Logo'
import './contacto-footer-mobile.css'

const enlace = import.meta.env.VITE_GEPI_CONTACTO?.trim() ?? ''
const esWhatsApp = /^https:\/\/wa\.me\/[1-9]\d{6,14}(?:\?[^\s#]*)?$/.test(enlace)
const esCorreo = /^mailto:[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+(?:\?[^\s#]*)?$/.test(enlace)
const CANAL = esWhatsApp || esCorreo ? enlace : null

export default function SeccionContacto() {
  const textoBoton = (
    <>
      Coordinar una reunión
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
          {CANAL ? (
            <a href={CANAL} className="cta-inicio contacto-mobile-cta">
              Coordinemos una reunión
              <Flecha className="size-4 shrink-0" />
            </a>
          ) : (
            <>
              <button type="button" disabled aria-describedby="contacto-canal" className="cta-inicio contacto-mobile-cta">
                Coordinemos una reunión
                <Flecha className="size-4 shrink-0" />
              </button>
              <p id="contacto-canal" className="contacto-aviso">Canal de contacto aún no disponible.</p>
              {import.meta.env.DEV && <p role="note" className="contacto-aviso">Pendiente en desarrollo: configurar el canal de contacto en VITE_GEPI_CONTACTO.</p>}
            </>
          )}
        </div>

        <div className="contacto-panel-anterior flex shrink-0 flex-col items-start gap-3">
          {CANAL ? (
            <a href={CANAL} className="cta-inicio max-w-full gap-3 focus-visible:outline-tinta">
              {textoBoton}
            </a>
          ) : import.meta.env.DEV && (
            <button type="button" disabled className="cta-inicio max-w-full gap-3 opacity-70">
              {textoBoton}
            </button>
          )}
          <p className="text-sm text-tinta-suave">Primera reunión sin cargo.</p>
          {!CANAL && import.meta.env.DEV && (
            <p role="note" className="max-w-[38ch] font-mono text-xs text-tinta-suave">
              Pendiente en desarrollo: configurar el canal de contacto en VITE_GEPI_CONTACTO.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
