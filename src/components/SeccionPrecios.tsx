import { Sello } from './Logo'
import { MODALIDADES, SOLUCIONES } from './datosPrecios'

const pesos = new Intl.NumberFormat('es-AR')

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

        <p className="mt-14 text-sm text-tinta-suave">Importes ficticios para esta revisión. La inversión definitiva depende del alcance y la complejidad del proyecto.</p>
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
                      <span className="font-mono text-xs">Desde </span>
                      <span className="text-xl font-semibold whitespace-nowrap text-tinta tabular-nums">${pesos.format(s.desde)}</span>
                      <span className="font-mono text-xs"> ARS</span>
                    </>
                  )}
                </span>
                <span aria-hidden="true" className="col-start-3 row-start-1 grid size-8 place-items-center rounded-full border border-tinta/25 text-lg leading-none transition-[rotate,background-color] duration-300 ease-salida group-open:rotate-45 group-open:border-senal-oscura group-open:bg-senal md:col-start-4">
                  +
                </span>
              </summary>

              <div className="fase-entra grid gap-6 px-2 pb-7 sm:px-5 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_12rem] md:pl-[4.5rem]">
                <p className="text-tinta-suave text-pretty">{s.resumen}</p>
                <div>
                  <p className="font-medium">{s.alcanceTitulo}</p>
                  <p className="mt-1 text-tinta-suave text-pretty">{s.alcance}</p>
                </div>
                <svg
                  viewBox="0 0 186 92"
                  aria-hidden="true"
                  className="w-48 max-w-full fill-none stroke-tinta/70 stroke-[1.2] [&_.datum]:stroke-tinta/30 [&_.datum]:[stroke-dasharray:3_3] [&_.fondo]:fill-papel [&_.signal]:fill-senal [&_.signal]:stroke-senal-oscura"
                  dangerouslySetInnerHTML={{ __html: s.dibujo }}
                />
              </div>
            </details>
          ))}
        </div>

        <h3 className="mt-20 text-[calc(clamp(1.75rem,3vw,2.5rem)*var(--escala-display,1))] leading-none font-medium tracking-[-0.03em]">Modalidades de contratación</h3>
        <p className="mt-4 max-w-[60ch] text-tinta-suave text-pretty">Adaptamos la modalidad de contratación a las necesidades de tu empresa y a las características de la solución.</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {MODALIDADES.map((m, i) => (
            <li key={m.nombre} data-revelar className="flex flex-col rounded-2xl border border-tinta/15 p-6">
              <span aria-hidden="true" className="font-mono text-xs text-senal-oscura">0{i + 1}</span>
              <h4 className="mt-3 text-xl font-medium tracking-[-0.02em]">{m.nombre}</h4>
              <p className="mt-2 text-tinta-suave text-pretty">{m.detalle}</p>
              <p className="mt-auto pt-4 font-medium">{m.base}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-tinta-suave">
          Las condiciones de contratación se definen en la propuesta comercial de cada proyecto.
          <br />
          Modalidades pendientes de validación comercial y contractual.
        </p>
      </div>
    </section>
  )
}
