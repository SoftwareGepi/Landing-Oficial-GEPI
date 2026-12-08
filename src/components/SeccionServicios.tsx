import { Sello } from './Logo'
import { SERVICIOS } from './datosServicios'

/** Problema y servicios en una sola sección: lo que te pasa → lo que armamos. */
export default function SeccionServicios() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="tablero-grilla px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Sello texto="Servicios" className="text-white/60 [&_svg]:text-white" />
        <h2 id="servicios-titulo" className="max-w-[18ch] text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-medium tracking-[-0.035em] text-balance">
          Menos trabajo a mano, más control de tu negocio.
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/65 text-pretty">
          Partimos de lo que hoy te frena y armamos la pieza que lo resuelve.
        </p>

        <ol className="mt-14 divide-y divide-white/15 border-y border-white/15">
          {SERVICIOS.map((s, i) => (
            <li key={s.nombre} data-revelar className="grid gap-8 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_18rem] lg:gap-12 lg:py-14">
              <div>
                <p className="font-mono text-xs text-senal">0{i + 1} · Lo que te pasa</p>
                <p className="mt-4 max-w-[18ch] text-3xl leading-[1.1] font-medium tracking-[-0.025em] text-balance lg:text-4xl">“{s.dolor}”</p>
              </div>
              <div>
                <p className="font-mono text-xs text-white/50">Lo que armamos</p>
                <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{s.nombre}</h3>
                <ul className="mt-3 space-y-2 text-white/65">
                  {s.armamos.map((a) => (
                    <li key={a} className="flex gap-3 text-pretty">
                      <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-senal" />
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-medium">{s.cierre}</p>
              </div>
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <svg
                  viewBox="0 0 186 92"
                  aria-hidden="true"
                  className="w-full max-w-[18rem] fill-none stroke-white/70 stroke-[1] [&_.datum]:stroke-white/25 [&_.datum]:[stroke-dasharray:3_3] [&_.signal]:fill-senal [&_.signal]:stroke-senal"
                  dangerouslySetInnerHTML={{ __html: s.dibujo }}
                />
                <p className="font-mono text-xs text-white/45">{s.tecnologia}</p>
                <a href="#contacto" className="mt-auto inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-sm font-medium transition-colors hover:border-senal hover:bg-senal hover:text-tinta">
                  Consultar por esto
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
