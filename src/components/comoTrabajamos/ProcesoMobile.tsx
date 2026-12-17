import { useEffect, useRef } from 'react'
import { FASES } from './fases'
import { EnlaceProceso } from './partes'
import { DiagramaProcesoMobile } from './DiagramaProcesoMobile'

const MOVIMIENTO = '(max-width: 740px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)'
const limitar = (valor: number) => Math.max(0, Math.min(1, valor))
const suavizar = (valor: number) => valor * valor * (3 - 2 * valor)
const LECTURA = .42

function interpolar(fase: number, desde: number, hasta: number, velocidadInicial: number, velocidadFinal: number) {
  return desde + (hasta - desde) * suavizar(fase)
    + fase * (1 - fase) * (velocidadInicial * (1 - fase) - velocidadFinal * fase)
}

function entradaEn(fase: number, limite: number) {
  const antes = limite / LECTURA
  const despues = (1 - limite) / (1 - LECTURA)
  // Los dos tramos comparten velocidad en el punto de relevo.
  const velocidad = 2 * antes * despues / (antes + despues)
  return fase <= LECTURA
    ? interpolar(fase / LECTURA, 0, limite, 0, velocidad * LECTURA)
    : interpolar((fase - LECTURA) / (1 - LECTURA), limite, 1, velocidad * (1 - LECTURA), 0)
}

const ICONOS_CONDICION = [
  'M8 4.5V8l2 1.5M14 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  'M4 2h8v12H4zM6 5h4M6 8h4M6 11h2',
  'M2 13h12M3 10h2m1-3h2m1-3h3m-9 6v3m3-6v6m3-9v9',
  'M9 9a3 3 0 1 1 2.5-1.3L5 14H2v-3l4-4',
]

export function ProcesoMobile() {
  const recorrido = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pista = recorrido.current
    const escena = pista?.querySelector<HTMLElement>('.proceso-mobile-escena')
    const mazo = escena?.querySelector<HTMLElement>('.proceso-mobile-linea')
    if (!pista || !escena || !mazo) return
    const paneles = Array.from(escena.querySelectorAll<HTMLElement>('.proceso-mobile-fase'))
    const cuerpos = paneles.map((panel) => panel.querySelector<HTMLElement>('.proceso-mobile-cuerpo')!)
    const diagramas = paneles.map((panel) => panel.querySelector<SVGSVGElement>('.proceso-mobile-diagrama')!)
    const movimiento = matchMedia(MOVIMIENTO)
    const estados = paneles.map(() => ({ entrada: -1, salida: -1, espera: -1, dibujo: -1 }))
    let visibles = new Set<number>()
    let cuadro = 0
    let ultimoAvance = -1
    let medida: { inicio: number; largo: number; limites: number[] } | undefined

    const avanceActual = ({ inicio, largo }: NonNullable<typeof medida>) => {
      const distancia = window.scrollY - inicio
      return distancia >= largo - 1 ? 1 : limitar(distancia / largo)
    }

    const ocultar = (i: number) => paneles[i].setAttribute('data-oculto', '')
    const actualizar = () => {
      cuadro = 0
      if (!medida) return
      const avance = avanceActual(medida)
      if (avance === ultimoAvance) return
      ultimoAvance = avance

      const tramo = avance * (paneles.length - 1)
      const anterior = Math.floor(tramo)
      const fase = tramo - anterior
      const limite = medida.limites[anterior]
      // El borde llega al final del texto antes de que empiece el relevo.
      const entrada = entradaEn(fase, limite)
      const salida = limitar((entrada - limite) / Math.max(1 - limite, .01))
      const espera = 1 - suavizar(limitar((salida - .65) / .35))
      const siguientes = new Set<number>()

      for (let i = Math.max(0, anterior - 1); i <= Math.min(paneles.length - 1, anterior + 2); i++) {
        if (i === anterior + 2 && espera === 1) continue
        const panel = paneles[i]
        const estado = estados[i]
        const entra = i <= anterior ? 1 : i === anterior + 1 ? entrada : 0
        const sale = i < anterior ? 1 : i === anterior ? salida : 0
        const esperaPanel = i === anterior + 2 ? espera : 0
        if (estado.entrada !== entra) panel.style.setProperty('--entrada-fase', String(entra))
        if (estado.salida !== sale) panel.style.setProperty('--salida-fase', String(sale))
        if (estado.espera !== esperaPanel) panel.style.setProperty('--espera-fase', String(esperaPanel))
        // El dibujo se completa dentro del tramo en que su fase se puede leer.
        const inicioDibujo = i === 0 ? 0 : i - 1 + LECTURA
        const finDibujo = i === paneles.length - 1 ? i : i + LECTURA
        const dibujo = limitar((tramo - inicioDibujo) / (finDibujo - inicioDibujo))
        if (estado.dibujo !== dibujo) diagramas[i].style.setProperty('--avance-dibujo', String(dibujo))
        estado.dibujo = dibujo
        estado.entrada = entra
        estado.salida = sale
        estado.espera = esperaPanel
        if (!visibles.has(i)) panel.removeAttribute('data-oculto')
        siguientes.add(i)
      }
      visibles.forEach((i) => { if (!siguientes.has(i)) ocultar(i) })
      visibles = siguientes

      if (pista.hasAttribute('data-completo') !== (avance === 1)) {
        pista.toggleAttribute('data-completo', avance === 1)
      }
    }

    const programar = () => {
      if (!medida || cuadro || avanceActual(medida) === ultimoAvance) return
      cuadro = requestAnimationFrame(actualizar)
    }

    const configurar = () => {
      cancelAnimationFrame(cuadro)
      cuadro = 0
      medida = undefined
      const corresponde = movimiento.matches && (window.visualViewport?.scale ?? 1) <= 1
      if (pista.hasAttribute('data-apilado') !== corresponde) pista.toggleAttribute('data-apilado', corresponde)
      if (corresponde) {
        const pin = Number.parseFloat(getComputedStyle(escena).top) || 0
        const altoEscena = escena.offsetHeight
        const alto = window.innerHeight
        if (altoEscena + pin <= alto) {
          const inicio = pista.getBoundingClientRect().top + window.scrollY - pin
          const largo = Math.max(1, pista.offsetHeight - altoEscena)
          const asomo = Math.max(0, alto - pin - mazo.offsetHeight - 18)
          const limites = cuerpos.map((cuerpo, i) => {
            const bordeLectura = cuerpo.offsetTop + cuerpo.offsetHeight + 4
            const altoEntrante = paneles[Math.min(i + 1, paneles.length - 1)].offsetHeight + 3
            return limitar(1 - bordeLectura / altoEntrante)
          })
          medida = { inicio, largo, limites }
          const recorte = asomo + 'px'
          if (pista.style.getPropertyValue('--asomo-extra') !== recorte) pista.style.setProperty('--asomo-extra', recorte)
          if (!mazo.inert) {
            // La lista de lectura representa las cuatro fases mientras el mazo se anima.
            mazo.inert = true
            mazo.setAttribute('aria-hidden', 'true')
            paneles.forEach((_, i) => ocultar(i))
            visibles = new Set()
          }
          ultimoAvance = -1
          actualizar()
          return
        }
      }
      pista.removeAttribute('data-apilado')
      mazo.inert = false
      mazo.removeAttribute('aria-hidden')
    }

    configurar()
    const tamanos = new ResizeObserver(configurar)
    tamanos.observe(escena)
    tamanos.observe(document.body)
    cuerpos.forEach((cuerpo) => tamanos.observe(cuerpo))
    movimiento.addEventListener('change', configurar)
    window.addEventListener('resize', configurar)
    window.visualViewport?.addEventListener('resize', configurar)
    document.fonts.addEventListener('loadingdone', configurar)
    window.addEventListener('scroll', programar, { passive: true })
    return () => {
      tamanos.disconnect()
      movimiento.removeEventListener('change', configurar)
      window.removeEventListener('resize', configurar)
      window.visualViewport?.removeEventListener('resize', configurar)
      document.fonts.removeEventListener('loadingdone', configurar)
      window.removeEventListener('scroll', programar)
      cancelAnimationFrame(cuadro)
    }
  }, [])

  return (
    <div className="proceso-mobile" ref={recorrido}>
      <ol className="proceso-mobile-lectura sr-only" role="list">
        {FASES.map((fase) => (
          <li key={fase.numero}>
            <h3>{fase.titulo}</h3>
            <p>{fase.meta}</p>
            <p>{fase.explicacion}</p>
          </li>
        ))}
      </ol>
      <div className="proceso-mobile-escena">
        <ol className="proceso-mobile-linea" role="list">
          {FASES.map((fase, i) => (
            <li className="proceso-mobile-fase tablero-grilla" key={fase.numero}>
              <article className="proceso-mobile-tarjeta">
                <header className="proceso-mobile-titulo">
                  <span>Fase {fase.numero} / 0{FASES.length}</span>
                  <h3>{fase.titulo}</h3>
                  <p className="proceso-mobile-condicion">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={ICONOS_CONDICION[i]} />
                    </svg>
                    {fase.meta}
                  </p>
                </header>
                <DiagramaProcesoMobile indice={i} />
                <p className="proceso-mobile-cuerpo">{fase.explicacion}</p>
                <div className="proceso-mobile-progreso" aria-hidden="true">
                  {FASES.map((marca, j) => <span key={marca.numero} data-alcanzada={j <= i ? '' : undefined} />)}
                </div>
              </article>
            </li>
          ))}
        </ol>
        <div className="proceso-mobile-accion"><EnlaceProceso /></div>
      </div>
    </div>
  )
}
