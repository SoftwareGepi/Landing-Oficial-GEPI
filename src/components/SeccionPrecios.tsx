import { Sello } from './Logo'
import { MODALIDADES, SOLUCIONES } from './datosPrecios'

const pesos = new Intl.NumberFormat('es-AR')
const MAYOR = Math.max(...SOLUCIONES.map((s) => s.hasta ?? s.desde ?? 0))
const largo = (importe: number) => `${(importe / MAYOR) * 70}%`

export default function SeccionPrecios() {
  return (
    <section id="precios" aria-labelledby="precios-titulo" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Sello texto="Inversión" />
        <h2 id="precios-titulo" className="max-w-[20ch] text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-medium tracking-[-0.035em] text-balance">
          Cada proyecto tiene una dimensión diferente.
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-tinta-suave text-pretty">
          Explorá nuestras soluciones y conocé la inversión que podría requerir tu negocio.
        </p>

        <p className="mt-14 text-sm text-tinta-suave">Importes y alcances de ejemplo para esta revisión. La inversión definitiva depende del alcance y la complejidad del proyecto.</p>
        <div className="mt-3 divide-y divide-tinta/20 border-y border-tinta/20">
          {SOLUCIONES.map((s, i) => (
            <details key={s.nombre} name="solucion" open={i === 0} className="group open:bg-white/60">
              <summary className="grid cursor-pointer list-none grid-cols-[2rem_minmax(0,1fr)_2rem] items-center gap-x-3 gap-y-1 px-2 py-5 transition-colors hover:bg-senal/10 sm:px-5 md:grid-cols-[2.5rem_minmax(0,1fr)_auto_2rem] [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="font-mono text-xs text-senal-oscura">0{i + 1}</span>
                <h3 className="text-2xl font-medium tracking-[-0.025em] lg:text-3xl">{s.nombre}</h3>
                <span className="col-start-2 row-start-2 text-tinta-suave md:col-start-3 md:row-start-1">
                  {s.desde === null ? (
                    'Cotización según alcance.'
                  ) : (
                    <>
                      <span className="font-mono text-xs">{s.hasta ? 'Entre ' : 'Desde '}</span>
                      <span className="text-xl font-semibold whitespace-nowrap text-tinta tabular-nums">${pesos.format(s.desde)}</span>
                      {s.hasta && (
                        <>
                          <span className="font-mono text-xs"> y </span>
                          <span className="text-xl font-semibold whitespace-nowrap text-tinta tabular-nums">${pesos.format(s.hasta)}</span>
                        </>
                      )}
                      <span className="font-mono text-xs"> ARS</span>
                    </>
                  )}
                </span>
                {/* Cota: largo proporcional a la inversión; punteada y abierta si se cotiza */}
                <span aria-hidden="true" className="col-start-2 col-end-[-1] mt-2 block h-2.5">
                  {/* Con rango, el tramo punteado llega hasta el máximo */}
                  <span
                    className={`relative inline-block h-full align-top before:absolute before:inset-x-0 before:top-1/2 before:border-t after:absolute after:inset-y-0 after:left-0 after:border-l ${
                      s.desde === null ? 'before:border-dashed before:border-senal-oscura/60 after:border-senal-oscura' : 'border-r border-senal-oscura before:border-senal-oscura after:border-senal-oscura'
                    }`}
                    style={{ width: s.desde === null ? '100%' : largo(s.desde) }}
                  />
                  {s.desde !== null && s.hasta && (
                    <span
                      className="relative inline-block h-full border-r border-senal-oscura align-top before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-dashed before:border-senal-oscura"
                      style={{ width: largo(s.hasta - s.desde) }}
                    />
                  )}
                </span>
                <span aria-hidden="true" className="col-start-3 row-start-1 grid size-8 place-items-center rounded-full border border-tinta/25 text-lg leading-none transition-[rotate,background-color] duration-300 ease-salida group-open:rotate-45 group-open:border-senal-oscura group-open:bg-senal md:col-start-4">
                  +
                </span>
              </summary>

              <div className="fase-entra grid gap-6 px-2 pb-7 sm:px-5 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:pl-[4.5rem]">
                <div className="max-w-[56ch]">
                  <p className="text-lg text-pretty">{s.resumen}</p>
                  <p className="mt-5 font-medium">{s.alcanceTitulo}</p>
                  <p className="mt-1 text-tinta-suave text-pretty">{s.alcance}</p>
                  <p className="mt-4 font-medium">No incluye</p>
                  <p className="mt-1 text-tinta-suave text-pretty">{s.noIncluye}</p>
                  {s.plazo && <p className="mt-3 font-mono text-xs text-tinta-suave">Plazo estimado: {s.plazo}</p>}
                  <a href="#contacto" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-tinta px-5 text-sm font-medium text-papel transition-colors hover:bg-senal hover:text-tinta">
                    Consultar por esto
                  </a>
                </div>
                <svg
                  viewBox="0 0 186 92"
                  aria-hidden="true"
                  className="w-full max-w-[24rem] self-center fill-none stroke-tinta/70 stroke-[1] [&_.datum]:stroke-tinta/30 [&_.datum]:[stroke-dasharray:3_3] [&_.fondo]:fill-papel [&_.signal]:fill-senal [&_.signal]:stroke-senal-oscura"
                  dangerouslySetInnerHTML={{ __html: s.dibujo }}
                />
              </div>
            </details>
          ))}
        </div>

        <h3 className="mt-20 text-[calc(clamp(1.75rem,3vw,2.5rem)*var(--escala-display,1))] leading-none font-medium tracking-[-0.03em]">Modalidades de contratación</h3>
        <p className="mt-4 max-w-[60ch] text-tinta-suave text-pretty">Adaptamos la modalidad de contratación a las necesidades de tu empresa y a las características de la solución.</p>
        <ul className="mt-8 divide-y divide-tinta/20 border-y border-tinta/20">
          {MODALIDADES.map((m) => (
            <li key={m.nombre} data-revelar className="grid gap-4 px-2 py-6 sm:px-5 md:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] md:gap-6">
              <div>
                <h4 className="text-xl font-medium tracking-[-0.02em]">{m.nombre}</h4>
                <p className="mt-1 text-tinta-suave text-pretty">{m.detalle}</p>
              </div>
              <dl className="contents">
                {[
                  ['Qué pagás', m.pagas],
                  ['Quién mantiene', m.mantiene],
                  ['De quién es el código', m.codigo],
                ].map(([titulo, valor]) => (
                  <div key={titulo}>
                    <dt className="font-mono text-xs text-senal-oscura">{titulo}</dt>
                    <dd className="mt-1 font-medium text-pretty">{valor}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-tinta-suave">
          Las condiciones de contratación se definen en la propuesta comercial de cada proyecto.
          <br />
          Modalidades pendientes de validación comercial y contractual.
        </p>
      </div>
    </section>
  )
}
