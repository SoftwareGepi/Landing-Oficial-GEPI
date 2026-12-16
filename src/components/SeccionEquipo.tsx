import { useState } from 'react'
import EquipoMobile from './equipo/EquipoMobile'
import './equipo/equipo-mobile.css'
import { GepiMark } from './comoTrabajamos/GepiMark'
import { EncabezadoEquipo, Enlaces, Etiquetas, FUNDADORES, Retrato } from './equipo/partes'

/**
 * Paneles que se expanden: la elegida crece y muestra foto, resumen y sus propios enlaces;
 * las otras quedan como tiras con la foto a pleno y el nombre encima. Clic en una tira la abre.
 */
export default function SeccionEquipo() {
  const [activo, setActivo] = useState(0)

  return (
    <section id="equipo" aria-labelledby="equipo-titulo" data-espacio-inicio="reducido" data-espacio-fin="reducido" className="espaciado-seccion">
      <div className="contenedor-landing">
        <EncabezadoEquipo id="equipo-titulo" />

        <EquipoMobile activo={activo} elegir={setActivo} />

        <div className="equipo-paneles-anteriores mt-16 flex flex-col gap-3 lg:min-h-[30rem] lg:flex-row lg:mt-20">
          {FUNDADORES.map((f, i) => {
            const es = activo === i
            const nombre = f.nombre ?? 'Nombre pendiente'
            return (
              <article
                key={f.numero}
                aria-label={`Fundador ${f.numero}: ${nombre}`}
                className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl border transition-[flex-grow,border-color] duration-700 ease-salida lg:basis-0 lg:flex-row ${
                  es ? 'border-senal-oscura/70 lg:grow-[3]' : 'border-tinta/15 lg:grow'
                }`}
              >
                {/* Foto: ocupa todo el panel cuando está cerrado y un 40% cuando está abierto */}
                <div className={`relative transition-[width] duration-700 ease-salida ${es ? 'h-64 shrink-0 md:h-96 lg:h-auto lg:w-2/5' : 'h-56 w-full md:h-72 lg:h-full'}`}>
                  <Retrato etiqueta={f.nombre ? `Retrato de ${f.nombre}` : `Foto provisional · Fundador ${f.numero}`} src={f.foto} encuadre={f.encuadre} color={es} className="!absolute inset-0" />
                  <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-tablero/90 to-transparent p-4 pt-16 text-white transition-opacity duration-500 ${es ? 'opacity-0' : 'opacity-100'}`}>
                    <p className="flex items-center gap-2 font-mono text-xs text-white/70">
                      <GepiMark className="size-6 text-white" />
                      Fundador {f.numero}
                    </p>
                    <p className="mt-1 text-[calc(1.15rem*var(--escala-display,1))] leading-tight font-semibold text-balance">{nombre}</p>
                    <p className="mt-1 text-sm leading-snug text-white/85">{f.rol}</p>
                  </div>
                </div>

                {es && (
                  <div className="fase-entra flex min-w-0 flex-1 flex-col p-5 lg:p-6">
                    <p className="font-mono text-xs text-tinta-suave">Fundador {f.numero}</p>
                    <h3 className="mt-1 text-[calc(1.55rem*var(--escala-display,1))] leading-tight font-semibold tracking-[-0.02em] text-balance">{nombre}</h3>
                    <p className="mt-1 text-base font-medium leading-snug text-tinta-suave">{f.rol}</p>
                    <p className="mt-3 text-tinta-suave text-pretty">{f.resumen}</p>
                    <Etiquetas tags={f.stack} className="mt-4 text-tinta-suave" />
                    <p className="mt-4 font-mono text-[11px] text-tinta-suave">{f.formacion}</p>
                    <Enlaces enlaces={f.enlaces} className="mt-6 border-t border-tinta/15 pt-4 lg:mt-auto" />
                  </div>
                )}

                {/* Cuando está cerrada, un botón cubre toda la tira para abrirla */}
                {!es && (
                  <button type="button" onClick={() => setActivo(i)} aria-label={`Abrir ficha del Fundador ${f.numero}: ${nombre}, ${f.rol}`} className="absolute inset-0 cursor-pointer focus-visible:-outline-offset-4 focus-visible:outline-senal" />
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
