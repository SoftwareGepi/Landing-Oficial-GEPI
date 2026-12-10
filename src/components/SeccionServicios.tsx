import { Sello } from './Logo'
import { SERVICIOS } from './datosServicios'
import './servicios.css'

/** Problema y servicios en una sola sección: lo que te pasa → lo que armamos. */
export default function SeccionServicios() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="espaciado-seccion tablero-grilla text-white">
      <div className="contenedor-landing">
        <header>
          <Sello texto="Servicios" className="text-white/75 [&_svg]:text-white" />
          <h2 id="servicios-titulo" className="max-w-[19ch] text-[calc(clamp(2.15rem,4.65vw,4.25rem)*var(--escala-display,1))] leading-none font-semibold tracking-[-0.045em] lg:max-w-none">
            Menos trabajo a mano,<br className="hidden lg:block" />{' '}
            más control de tu negocio.
          </h2>
          <p className="mt-4 max-w-[49ch] text-base leading-relaxed text-white/75 text-pretty sm:text-lg">
            Partimos de lo que hoy te frena y armamos la pieza que lo resuelve.
          </p>
        </header>

        <ol className="mt-10 divide-y divide-white/20 border-y border-white/20 lg:mt-12">
          {SERVICIOS.map((s, i) => (
            <li key={s.nombre} data-revelar className="servicios-fila grid gap-6 py-8 lg:py-12">
              <div>
                <p className="font-mono text-xs text-senal">0{i + 1} · Lo que te pasa</p>
                <p className="mt-2.5 max-w-[26ch] text-xl leading-tight font-medium tracking-[-0.02em] text-white/80 sm:text-[1.5rem] lg:text-[1.75rem]">“{s.dolor}”</p>
              </div>
              <div className="servicios-solucion">
                <p className="font-mono text-xs text-white/70">Lo que armamos</p>
                <h3 className="mt-2.5 text-[1.65rem] leading-[1.1] font-semibold tracking-[-0.035em] lg:text-[clamp(1.8rem,2.4vw,2.25rem)]">{s.nombre}</h3>
                <ul className="mt-3 space-y-1.5 text-white/75">
                  {s.armamos.map((a) => (
                    <li key={a} className="flex gap-3 text-pretty">
                      <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-senal" />
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-medium text-white/90">{s.cierre}</p>
              </div>
              <div className="servicios-referencia">
                <figure className="m-0 min-w-0">
                  <svg
                    viewBox="0 0 186 92"
                    aria-hidden="true"
                    className="w-full max-w-[12rem] fill-none stroke-white/80 stroke-[1] lg:max-w-[13.5rem] [&_.datum]:stroke-white/40 [&_.datum]:[stroke-dasharray:3_3] [&_.signal]:fill-senal [&_.signal]:stroke-senal"
                    dangerouslySetInnerHTML={{ __html: s.dibujo }}
                  />
                  <figcaption className="mt-1.5 font-mono text-xs leading-relaxed text-white/75">
                    {s.tecnologia.split(' · ').map((grupo) => grupo.replaceAll(' ', '\u00a0')).join('\u00a0· ')}
                  </figcaption>
                </figure>
                <a href="#contacto" className="cta-inicio servicios-cta" aria-label={`Consultar por esto: ${s.nombre}`}>
                  <span>Consultar por esto</span>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0 text-senal" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h9m-4-4 4 4-4 4" />
                  </svg>
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
