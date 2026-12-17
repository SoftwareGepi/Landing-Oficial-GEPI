import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { Enlaces, FUNDADORES } from './partes'

export default function EquipoMobile({ activo, elegir }: { activo: number; elegir: (indice: number) => void }) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const gesto = useRef<{ id: number; x: number; y: number } | null>(null)
  const maximo = FUNDADORES.length - 1

  function cambiar(indice: number) {
    if (indice >= 0 && indice <= maximo && indice !== activo) elegir(indice)
  }

  function conTeclado(evento: KeyboardEvent<HTMLButtonElement>, indice: number) {
    const destino = evento.key === 'ArrowRight' ? (indice + 1) % FUNDADORES.length
      : evento.key === 'ArrowLeft' ? (indice - 1 + FUNDADORES.length) % FUNDADORES.length
        : evento.key === 'Home' ? 0 : evento.key === 'End' ? maximo : -1
    if (destino < 0) return
    evento.preventDefault()
    cambiar(destino)
    tabs.current[destino]?.focus()
  }

  function iniciarGesto(evento: PointerEvent<HTMLDivElement>) {
    if (!evento.isPrimary || evento.pointerType !== 'touch' || (evento.target as HTMLElement).closest('a, button')) return
    gesto.current = { id: evento.pointerId, x: evento.clientX, y: evento.clientY }
  }

  function terminarGesto(evento: PointerEvent<HTMLDivElement>) {
    const inicio = gesto.current
    if (inicio?.id !== evento.pointerId) return
    gesto.current = null
    const dx = evento.clientX - inicio.x
    const dy = evento.clientY - inicio.y
    if (Math.abs(dx) >= 46 && Math.abs(dx) > Math.abs(dy) * 1.35) cambiar(activo + (dx < 0 ? 1 : -1))
  }

  return (
    <div className="equipo-mobile" data-activo={activo}>
      <div className="equipo-selector" role="tablist" aria-label="Fundadores de GEPI">
        {FUNDADORES.map((f, i) => (
          <button key={f.numero} type="button" role="tab" id={`equipo-tab-${f.numero}`}
            aria-selected={i === activo} aria-controls={`equipo-perfil-${f.numero}`}
            aria-label={f.nombre ?? `Fundador ${f.numero}`}
            tabIndex={i === activo ? 0 : -1} onClick={() => cambiar(i)} onKeyDown={(evento) => conTeclado(evento, i)}
            ref={(el) => { tabs.current[i] = el }}>
            <img className="equipo-retrato" src={f.foto} alt="" style={{ objectPosition: f.encuadre }} loading="lazy" />
          </button>
        ))}
        <span className="equipo-selector-indicador" aria-hidden="true" />
      </div>

      <div className="equipo-perfiles" onPointerDown={iniciarGesto} onPointerUp={terminarGesto}
        onPointerCancel={() => { gesto.current = null }}>
        {FUNDADORES.map((f, i) => (
          <article key={f.numero} role="tabpanel" className="equipo-perfil"
            id={`equipo-perfil-${f.numero}`} aria-labelledby={`equipo-tab-${f.numero}`}
            tabIndex={i === activo ? 0 : -1} inert={i !== activo} aria-hidden={i !== activo}
            data-posicion={i === activo ? 'activo' : i < activo ? 'anterior' : 'siguiente'}>
            <div className="equipo-perfil-texto">
              <header>
                <h3>{f.nombre ?? 'Nombre pendiente'}</h3>
                <p className="equipo-perfil-rol">{f.rol}</p>
              </header>
              <p>{f.resumen}</p>
              <p className="equipo-perfil-stack">{f.stack.join(' · ')}</p>
              <p className="equipo-perfil-formacion">{f.formacion}</p>
              <Enlaces enlaces={f.enlaces} className="equipo-perfil-enlaces" />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
