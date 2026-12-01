import { GepiMark } from './comoTrabajamos/GepiMark'
import { EncabezadoEquipo, Enlaces, Etiquetas, FUNDADORES, Retrato } from './equipo/partes'

/**
 * V2 · Banner grupal con el manifiesto superpuesto en el tablero de la paleta, y tres fichas debajo
 * que arrancan donde el banner termina. Fotos siempre en color. Todo usa los tokens del selector de estilo.
 */
export default function EquipoV2() {
  return (
    <section aria-labelledby="equipo-v2" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <EncabezadoEquipo id="equipo-v2" />

        <figure className="relative mt-16 lg:mt-20">
          <Retrato
            etiqueta="Foto grupal: los 3 fundadores trabajando en equipo, UNViMe"
            src="/equipo/grupo-3.jpg"
            color
            posicion="50% 35%"
            className="aspect-[4/3] rounded-2xl sm:aspect-[16/9] lg:aspect-[2/1]"
          />
          <figcaption className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-tablero/80 py-1 pl-2 pr-3 font-mono text-[11px] text-white backdrop-blur-sm sm:left-6 sm:top-6">
            <GepiMark className="size-5 text-white" />
            Los 3 fundadores · UNViMe
          </figcaption>

          {/* Manifiesto: sobre la foto en lg, apoyado debajo en pantallas chicas */}
          <div className="relative mx-3 -mt-12 rounded-2xl bg-tablero p-6 text-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] sm:mx-6 sm:p-8 lg:absolute lg:-bottom-16 lg:left-auto lg:right-10 lg:m-0 lg:mt-0 lg:w-[min(32rem,42%)]">
            <p className="flex items-center gap-3 font-mono text-xs text-white/60">
              <GepiMark className="size-8 text-white" />
              Cómo trabajamos con usted
            </p>
            <p className="mt-3 text-[calc(clamp(1.25rem,1.8vw,1.6rem)*var(--escala-display,1))] leading-[1.2] font-medium tracking-[-0.02em] text-balance">
              Sin intermediarios ni gerentes de cuenta: quien diseña su sistema es quien lo programa, lo despliega y responde por él.
            </p>
          </div>
        </figure>

        <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-28 lg:gap-6">
          {FUNDADORES.map((f) => (
            <li
              key={f.numero}
              className="group flex flex-col rounded-2xl border border-tinta/15 bg-papel p-4 transition-[transform,box-shadow,border-color] duration-500 ease-salida hover:-translate-y-1 hover:border-tinta/40 hover:shadow-[0_30px_60px_-34px_rgb(0_0_0/0.45)] sm:p-5"
            >
              <div className="relative">
                <Retrato etiqueta={`Retrato · Fundador ${f.numero}`} src={f.foto} color className="aspect-[4/5] rounded-xl" />
                <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-tablero py-1 pl-2 pr-3 font-mono text-[11px] text-white">
                  <GepiMark className="size-5 text-white" />
                  Fundador {f.numero}
                </span>
              </div>
              <h3 className="mt-5 text-[calc(1.3rem*var(--escala-display,1))] leading-tight font-medium tracking-[-0.02em] text-balance">{f.rol}</h3>
              <p className="mt-2 text-tinta-suave text-pretty">{f.resumen}</p>
              <Etiquetas tags={f.stack} className="mt-4 text-tinta-suave" />
              <div className="mt-auto pt-6">
                <Enlaces className="border-t border-tinta/15 pt-4" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
