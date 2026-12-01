import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { GepiMark } from './comoTrabajamos/GepiMark'
import { EncabezadoEquipo, Enlaces, Etiquetas, FUNDADORES, Retrato } from './equipo/partes'

const resorte = { type: 'spring', stiffness: 260, damping: 26 } as const

/**
 * V1 · Tres tarjetas iguales. Al hacer clic una se agranda y muestra su detalle y enlaces;
 * las otras quedan atenuadas (sin desenfoque). Otro clic en la activa vuelve a igualarlas.
 */
export default function EquipoV1() {
  const [activo, setActivo] = useState<number | null>(null)

  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="equipo-v1" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-[1440px]">
          <EncabezadoEquipo id="equipo-v1" />

          <div className="mt-16 grid items-start gap-5 md:grid-cols-3 lg:mt-20 lg:gap-8">
            {FUNDADORES.map((f, i) => {
              const es = activo === i
              return (
                <motion.article
                  key={f.numero}
                  initial={false}
                  animate={{ scale: es ? 1.04 : 1, opacity: activo === null || es ? 1 : 0.55 }}
                  transition={resorte}
                  className={`rounded-2xl border bg-papel p-4 transition-[border-color,box-shadow] duration-500 sm:p-5 ${
                    es ? 'relative z-10 border-tinta shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)]' : 'border-tinta/15'
                  }`}
                >
                  <button type="button" aria-expanded={es} onClick={() => setActivo(es ? null : i)} className="block w-full cursor-pointer text-left">
                    <Retrato etiqueta={`Retrato · Fundador ${f.numero}`} src={f.foto} color={es} className="aspect-[4/5] rounded-xl" />
                    <span className="mt-5 flex items-center justify-between font-mono text-xs text-tinta-suave">
                      <span className="flex items-center gap-2">
                        <GepiMark className={`size-5 transition-colors duration-500 ${es ? 'text-tinta' : 'text-tinta/40'}`} />
                        Fundador {f.numero}
                      </span>
                      <span aria-hidden="true">{es ? 'Cerrar −' : 'Ver más +'}</span>
                    </span>
                    <span className="mt-1 block text-[calc(1.3rem*var(--escala-display,1))] leading-tight font-medium tracking-[-0.02em] text-balance">{f.rol}</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {es && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-tinta-suave text-pretty">{f.resumen}</p>
                        <Etiquetas tags={f.stack} className="mt-4 text-tinta-suave" />
                        <p className="mt-4 font-mono text-[11px] text-tinta-suave">{f.formacion}</p>
                        <Enlaces className="mt-4 border-t border-tinta/15 pt-4" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
