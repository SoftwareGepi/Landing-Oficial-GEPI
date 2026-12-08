import { useState } from 'react'
import { GepiMark } from './comoTrabajamos/GepiMark'
import { EncabezadoEquipo, Enlaces, Etiquetas, FUNDADORES, Retrato } from './equipo/partes'

/**
 * Paneles que se expanden: la elegida crece y muestra foto, resumen y sus propios enlaces;
 * las otras quedan como tiras con la foto a pleno y el nombre encima. Clic en una tira la abre.
 */
export default function SeccionEquipo() {
  const [activo, setActivo] = useState(0)

  return (
    <section id="equipo" aria-labelledby="equipo-titulo" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <EncabezadoEquipo id="equipo-titulo" />

        <div className="mt-16 flex flex-col gap-3 lg:h-[30rem] lg:flex-row lg:mt-20">
          {FUNDADORES.map((f, i) => {
            const es = activo === i
            return (
              <article
                key={f.numero}
                aria-label={`Fundador ${f.numero}: ${f.rol}`}
                className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl border transition-[flex-grow,border-color] duration-700 ease-salida lg:basis-0 lg:flex-row ${
                  es ? 'border-tinta lg:grow-[3]' : 'border-tinta/15 lg:grow'
                }`}
              >
                {/* Foto: ocupa todo el panel cuando está cerrado y un 40% cuando está abierto */}
                <div className={`relative transition-[width] duration-700 ease-salida ${es ? 'h-64 shrink-0 md:h-96 lg:h-auto lg:w-2/5' : 'h-56 w-full md:h-72 lg:h-full'}`}>
                  <Retrato etiqueta={`Retrato · Fundador ${f.numero}`} src={f.foto} color={es} className="!absolute inset-0" />
                  <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-tablero/90 to-transparent p-4 pt-16 text-white transition-opacity duration-500 ${es ? 'opacity-0' : 'opacity-100'}`}>
                    <p className="flex items-center gap-2 font-mono text-xs text-white/70">
                      <GepiMark className="size-6 text-white" />
                      Fundador {f.numero}
                    </p>
                    <p className="mt-1 text-[calc(1.15rem*var(--escala-display,1))] leading-tight font-medium text-balance">{f.rol}</p>
                  </div>
                </div>

                {es && (
                  <div className="fase-entra flex min-w-0 flex-1 flex-col p-5 lg:p-6">
                    <p className="font-mono text-xs text-tinta-suave">Fundador {f.numero}</p>
                    <h3 className="mt-1 text-[calc(1.3rem*var(--escala-display,1))] leading-tight font-medium tracking-[-0.02em] text-balance">{f.rol}</h3>
                    <p className="mt-3 text-tinta-suave text-pretty">{f.resumen}</p>
                    <Etiquetas tags={f.stack} className="mt-4 text-tinta-suave" />
                    <p className="mt-4 font-mono text-[11px] text-tinta-suave">{f.formacion}</p>
                    <Enlaces className="mt-6 border-t border-tinta/15 pt-4 lg:mt-auto" />
                  </div>
                )}

                {/* Cuando está cerrada, un botón cubre toda la tira para abrirla */}
                {!es && (
                  <button type="button" onClick={() => setActivo(i)} aria-label={`Abrir ficha del Fundador ${f.numero}: ${f.rol}`} className="absolute inset-0 cursor-pointer" />
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
