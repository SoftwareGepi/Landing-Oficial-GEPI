import { Sello } from './Logo'
import { Flecha } from './comoTrabajamos/partes'
import { MODALIDADES, SOLUCIONES } from './datosPrecios'
import './precios.css'

const pesos = new Intl.NumberFormat('es-AR')
const COLUMNAS = [
  ['Qué pagás', 'pagas'],
  ['Quién mantiene', 'mantiene'],
  ['De quién es el código', 'codigo'],
] as const

function Importe({ desde, hasta }: { desde: number | null; hasta?: number }) {
  return (
    <>
      {desde === null ? (
        'Cotización según alcance.'
      ) : (
        <>
          <span className="font-mono text-xs">{hasta ? 'Entre ' : 'Desde '}</span>
          <span className="text-xl font-semibold whitespace-nowrap text-tinta tabular-nums">${pesos.format(desde)}</span>
          {hasta && (
            <>
              <span className="font-mono text-xs"> y </span>
              <span className="text-xl font-semibold whitespace-nowrap text-tinta tabular-nums">${pesos.format(hasta)}</span>
            </>
          )}
          <span className="font-mono text-xs"> ARS</span>
        </>
      )}
    </>
  )
}

export default function SeccionPrecios({ movil }: { movil: boolean }) {
  return (
    <section id="precios" aria-labelledby="precios-titulo" data-espacio-inicio="compacto" data-espacio-fin="reducido" className="espaciado-seccion">
      <div className="contenedor-landing">

        <Sello texto="Inversión" />
        <h2 id="precios-titulo" className="max-w-[20ch] text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
          Cada proyecto tiene una dimensión diferente.
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-tinta-suave text-pretty">
          Explorá nuestras soluciones y conocé la inversión que podría requerir tu negocio.
        </p>

        <p className="inversion-aviso mt-14 text-sm text-tinta-suave">Importes y alcances de ejemplo para esta revisión. La inversión definitiva depende del alcance y la complejidad del proyecto.</p>
        <div className="inversion-opciones mt-3 divide-y divide-tinta/20 border-y border-tinta/20">
          {SOLUCIONES.map((s, i) => (
            <details key={s.nombre} name="solucion" className="inversion-opcion group open:bg-white/60">
              <summary className="inversion-resumen grid cursor-pointer list-none grid-cols-[2rem_minmax(0,1fr)_2rem] items-center gap-x-3 gap-y-1 px-2 py-5 transition-colors hover:bg-senal/10 sm:px-5 md:grid-cols-[2.5rem_minmax(0,1fr)_auto_2rem] [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="inversion-numero font-mono text-xs text-senal-oscura">0{i + 1}</span>
                <h3 className="inversion-nombre text-2xl font-semibold tracking-[-0.025em] lg:text-3xl">{s.nombre}</h3>
                <span className="inversion-importe col-start-2 row-start-2 text-tinta-suave md:col-start-3 md:row-start-1">
                  <Importe desde={s.desde} hasta={s.hasta} />
                </span>
                <span aria-hidden="true" className="inversion-indicador col-start-3 row-start-1 grid size-8 place-items-center rounded-full border border-tinta/25 text-lg leading-none transition-[rotate,background-color] duration-300 ease-salida group-open:rotate-45 group-open:border-senal-oscura group-open:bg-senal md:col-start-4">
                  +
                </span>
              </summary>

              <div className="inversion-detalle fase-entra grid items-start gap-x-8 gap-y-5 px-2 pt-2 pb-7 sm:px-5 md:pl-[4.5rem]">
                <div className="max-w-[56ch]">
                  <p className="text-lg text-pretty">{s.resumen}</p>
                  <a href="#contacto" className="cta-inicio group mt-4 max-w-full gap-3 focus-visible:outline-tinta">
                    Consultar por esto
                    <Flecha className="size-4 shrink-0" />
                  </a>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold">{s.alcanceTitulo}</p>
                  <p className="mt-1 text-tinta-suave text-pretty">{s.alcance}</p>
                  <p className="mt-4 font-semibold">No incluye</p>
                  <p className="mt-1 text-tinta-suave text-pretty">{s.noIncluye}</p>
                  {s.plazo && <p className="mt-3 font-mono text-xs text-tinta-suave">Plazo estimado: {s.plazo}</p>}
                </div>
                <svg
                  viewBox="0 0 186 92"
                  aria-hidden="true"
                  className="w-full max-w-[13rem] fill-none stroke-tinta/70 stroke-[1] lg:max-w-[17.5rem] lg:justify-self-end [&_.datum]:stroke-tinta/30 [&_.datum]:[stroke-dasharray:3_3] [&_.fondo]:fill-papel [&_.signal]:fill-senal [&_.signal]:stroke-senal-oscura"
                  dangerouslySetInnerHTML={{ __html: s.dibujo }}
                />
              </div>
              <div className="inversion-detalle-mobile">
                <p>{s.resumen}</p>
                <dl>
                  <div>
                    <dt>{s.alcanceTitulo}</dt>
                    <dd>{s.alcance}</dd>
                  </div>
                  <div>
                    <dt>No incluye</dt>
                    <dd>{s.noIncluye}</dd>
                  </div>
                  {s.plazo && (
                    <div>
                      <dt>Plazo estimado</dt>
                      <dd>{s.plazo}</dd>
                    </div>
                  )}
                </dl>
                <a href="#contacto" className="cta-inicio inversion-consulta">
                  Consultar por esta solución
                  <Flecha className="size-4 shrink-0" />
                </a>
              </div>
            </details>
          ))}
        </div>
      </div>
      {!movil && <div className="contenedor-landing inversion-contratacion mt-20">
        <h3 id="modalidades-titulo" className="text-[calc(clamp(1.75rem,3vw,2.5rem)*var(--escala-display,1))] leading-none font-semibold tracking-[-0.03em]">Modalidades de contratación</h3>
        <p className="mt-4 max-w-[60ch] text-tinta-suave text-pretty">Adaptamos la modalidad de contratación a las necesidades de tu empresa y a las características de la solución.</p>
        <table role="table" aria-labelledby="modalidades-titulo" className="inversion-modalidades mt-8 w-full border-collapse border-y border-tinta/20">
          <thead role="rowgroup" className="sr-only md:not-sr-only">
            <tr role="row">
              <th role="columnheader" scope="col">Modalidad</th>
              {COLUMNAS.map(([titulo]) => <th key={titulo} role="columnheader" scope="col">{titulo}</th>)}
            </tr>
          </thead>
          <tbody role="rowgroup" className="divide-y divide-tinta/20">
            {MODALIDADES.map((m, i) => (
              <tr key={m.nombre} role="row">
                <th role="rowheader" scope="row">
                  <span className="inversion-modalidad-numero" aria-hidden="true">0{i + 1}</span>
                  <h4 className="text-xl font-semibold tracking-[-0.02em]">{m.nombre}</h4>
                  <p className="mt-1 text-tinta-suave text-pretty">{m.detalle}</p>
                </th>
                {COLUMNAS.map(([titulo, campo]) => (
                  <td key={campo} role="cell">
                    <span aria-hidden="true" className="mb-1 block font-mono text-xs text-senal-oscura md:hidden">{titulo}</span>
                    <span className="font-medium text-pretty">{m[campo]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-tinta-suave">
          Las condiciones de contratación se definen en la propuesta comercial de cada proyecto.
          <br />
          Modalidades pendientes de validación comercial y contractual.
        </p>
      </div>}
    </section>
  )
}
