import { useLayoutEffect, useRef, useSyncExternalStore, type RefObject } from 'react'
import { GepiMark } from '../comoTrabajamos/GepiMark'
import { montarIntroMobile } from './intro-mobile'
import NucleoOperativo from './NucleoOperativo'
import './inicio.css'
import './inicio-v6.css'

// Keep this predicate in sync with the CSS dimensions and use it for exactly one controller.
const MOVIL = '(max-width: 740px), (max-width: 1100px) and (max-height: 500px) and (orientation: landscape) and (pointer: coarse)'
const REDUCIR = '(prefers-reduced-motion: reduce)'
const esMovil = () => matchMedia(MOVIL).matches
function observarMovil(actualizar: () => void) {
  const media = matchMedia(MOVIL)
  media.addEventListener('change', actualizar)
  return () => media.removeEventListener('change', actualizar)
}

export default function SeccionInicio() {
  const movil = useSyncExternalStore(observarMovil, esMovil)
  const ingresoPreparado = useRef(false)
  const flujoReproducido = useRef(false)
  return <EscenaInicio key={movil ? 'marca' : 'interactiva'} movil={movil} ingresoPreparado={ingresoPreparado} flujoReproducido={flujoReproducido} />
}

function prepararFlujoNucleo(elemento: HTMLElement, reproducido: RefObject<boolean>) {
  const documento = document.documentElement
  const reduce = matchMedia(REDUCIR)
  const nucleo = elemento.querySelector('.nucleo-isotipo')
  const salida = elemento.querySelector('.nucleo-senal-salida')
  if (reduce.matches) reproducido.current = true
  if (reproducido.current || !nucleo || !salida) return () => {}

  let nucleoVisible = false
  const detenerObservacion = () => {
    interseccion.disconnect()
    cierreIntro.disconnect()
    document.removeEventListener('visibilitychange', iniciarSiCorresponde)
  }
  const limpiarFlujo = () => {
    detenerObservacion()
    delete elemento.dataset.nucleoFlujo
    salida.removeEventListener('animationend', limpiarFlujo)
    salida.removeEventListener('animationcancel', limpiarFlujo)
    reduce.removeEventListener('change', reducirFlujo)
  }
  const reducirFlujo = () => {
    if (!reduce.matches) return
    reproducido.current = true
    limpiarFlujo()
  }
  const iniciarSiCorresponde = () => {
    if (reproducido.current || !nucleoVisible || document.hidden || documento.classList.contains('intro-cover')) return
    reproducido.current = true
    detenerObservacion()
    salida.addEventListener('animationend', limpiarFlujo, { once: true })
    salida.addEventListener('animationcancel', limpiarFlujo, { once: true })
    elemento.dataset.nucleoFlujo = ''
  }
  const interseccion = new IntersectionObserver(([entrada]) => {
    nucleoVisible = entrada.isIntersecting && entrada.intersectionRatio >= .5
    iniciarSiCorresponde()
  }, { threshold: .5 })
  const cierreIntro = new MutationObserver(iniciarSiCorresponde)
  interseccion.observe(nucleo)
  if (documento.classList.contains('intro-cover')) cierreIntro.observe(documento, { attributes: true, attributeFilter: ['class'] })
  document.addEventListener('visibilitychange', iniciarSiCorresponde)
  reduce.addEventListener('change', reducirFlujo)
  return limpiarFlujo
}

function EscenaInicio({ movil, ingresoPreparado, flujoReproducido }: {
  movil: boolean
  ingresoPreparado: RefObject<boolean>
  flujoReproducido: RefObject<boolean>
}) {
  const raiz = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    let cancelado = false
    let desmontar: (() => void) | undefined
    const elemento = raiz.current!
    // Do not count the discarded StrictMode mount, or replay the cover on resize.
    queueMicrotask(() => {
      if (cancelado) return
      const permitirIntro = !ingresoPreparado.current
      ingresoPreparado.current = true
      if (movil) {
        const cerrarIntro = permitirIntro && !matchMedia(REDUCIR).matches && !location.hash && !document.hidden &&
          (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type !== 'back_forward'
          ? montarIntroMobile(elemento)
          : undefined
        const limpiarFlujo = prepararFlujoNucleo(elemento, flujoReproducido)
        desmontar = () => { limpiarFlujo(); cerrarIntro?.() }
      } else {
        void import('./escena').then(({ montarEscena }) => {
          if (!cancelado) desmontar = montarEscena(elemento, permitirIntro)
        }).catch(() => { /* Keep the existing plain fallback visible. */ })
      }
    })
    return () => { cancelado = true; desmontar?.() }
  }, [movil, ingresoPreparado, flujoReproducido])

  return (
    <div ref={raiz} id="inicio" data-escena={movil ? 'marca' : undefined}>
      <div className="gepi-inicio">
        {!movil && <div className="drawing-field" aria-hidden="true">
    <svg viewBox="0 0 1672 941" preserveAspectRatio="none" fill="none" focusable="false">
      <defs>
        <pattern id="plan-minor" width="41" height="36" patternUnits="userSpaceOnUse"><path d="M41 0H0V36" stroke="#68655e" strokeOpacity=".13" strokeWidth=".62" /></pattern>
        <pattern id="plan-major" width="164" height="144" patternUnits="userSpaceOnUse"><path d="M164 0H0V144" stroke="#6c6960" strokeOpacity=".20" strokeWidth=".8" /></pattern>
        <pattern id="plan-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><path d="M0 0V8" stroke="#646059" strokeWidth=".8" opacity=".45" /></pattern>
        <radialGradient id="plan-wash"><stop offset=".12" stopColor="white" stopOpacity=".98" /><stop offset=".83" stopColor="white" stopOpacity=".67" /><stop offset="1" stopColor="white" stopOpacity=".26" /></radialGradient>
        <mask id="plan-grid-mask"><rect width="1672" height="941" fill="url(#plan-wash)" /></mask>
        <marker id="plan-tip" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse"><path d="M.8 6 3.5 1 6.2 6" fill="none" stroke="#747168" strokeWidth="1" /></marker>
        <path id="plan-cross" d="M-15 0H15M0-15V15" />
      </defs>
      <g className="plan-grid" mask="url(#plan-grid-mask)"><rect y="110" width="1672" height="831" fill="url(#plan-minor)" /><rect y="110" width="1672" height="831" fill="url(#plan-major)" /></g>
      <g stroke="#817c70" strokeOpacity=".36" strokeWidth=".85">
        <path d="M26 44V23H48M1623 23h22v22M27 897v22h22m1574 0h22v-22M0 130h175L0 307M307 941l177-182h1015l173-158M1263 941l260-265h149M655 162h947v602H655z" />
        <path d="M655 433h161l117 105M875 730l105 100M985 154v580m172-603v611m290-615v644m-780-242h909m-718 62h730" strokeOpacity=".24" />
        <path d="M826 456a319 302 0 0 1 638 0M857 456a288 278 0 1 1 575 0 288 278 0 0 1-575 0" strokeOpacity=".58" />
        <path d="M842 462a307 286 0 0 1 614 0 307 286 0 0 1-614 0M1006 202l158 254 230-211" strokeDasharray="4 4" strokeOpacity=".56" />
        <path d="M1411 284h95m-68 201h68m-19-195v189M1065 719l28 36m414-131 30 42M1113 735l409-93" strokeOpacity=".56" />
        <path d="M1487 291v187m-371 256 404-91" strokeOpacity=".75" markerStart="url(#plan-tip)" markerEnd="url(#plan-tip)" />
        <path d="M904.99 303.5a291 291 0 0 1 504.02 0" strokeOpacity=".72" markerStart="url(#plan-tip)" markerEnd="url(#plan-tip)" />
        <path d="M893 296.6 923 313.9m468-0.0 30-17.3" strokeOpacity=".49" />
        <g strokeOpacity=".70"><use href="#plan-cross" x="655" y="162" /><use href="#plan-cross" x="1157" y="158" /><use href="#plan-cross" x="1599" y="159" /><use href="#plan-cross" x="470" y="728" /><use href="#plan-cross" x="1598" y="766" /></g>
        <path d="M0 130h174L0 298zM655 434h168l-66 68H655zM1468 484h159l-86 75h-73zM1499 872h173V701z" fill="url(#plan-hatch)" strokeOpacity=".29" />
      </g>
      <g className="plan-dimensions">
        <text x="1327" y="202">120°</text>
        <text x="1327" y="216" className="dimension-name">ARCO GUÍA</text>
        <text x="1498" y="381" className="dimension-name">ESPESOR DEL CABEZAL</text>
        <text x="1498" y="400" data-head-dimension>26 u</text>
        <g className="plan-base-dimension">
          <text x="1498" y="719">272 u</text>
          <text x="1498" y="733" className="dimension-name">ANCHO DE BASE</text>
        </g>
      </g>
      <g className="plan-response" fill="none">
        <path className="guide" pathLength="100" d="M842 462a307 286 0 0 1 614 0" stroke="#777267" strokeWidth="1" />
        <path className="trace" pathLength="100" d="M842 462a307 286 0 0 1 614 0" stroke="#d9a615" strokeWidth="1.65" />
      </g>
      <g className="plan-signals" stroke="#d9a615" strokeWidth="2" opacity=".92"><path d="M1026 189q21-12 40-16M1429 495l16 24M403 837l32-29" /><circle cx="655" cy="433" r="2" fill="#d9a615" stroke="none" /><circle cx="1468" cy="484" r="2" fill="#d9a615" stroke="none" /></g>
    </svg>
  </div>}
        <div className="inicio shell">
          <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" tabIndex={-1}><strong>Software a medida</strong> <span>para conectar, automatizar</span> <span>y mejorar tu negocio.</span></h1>
          <p>Automatizamos tareas, conectamos los sistemas que ya usás y desarrollamos software a medida para tu empresa.</p>
          <a className="cta-inicio" href="#contacto">Hablemos de tu proyecto</a>
        </div>

        {movil && <NucleoOperativo />}
        {!movil && <div className="visual-track">
          <figure className="visual" aria-labelledby="hero-proceso">
            <div className="stage">
              <div className="model">
                <GepiMark className="model-fallback" />
                <div className="cine-depth cine-only" aria-hidden="true"></div>
                <div className="cine-plan cine-only" aria-hidden="true">
                  <span className="cine-cross">+</span><span className="cine-cross">+</span>
                  <span className="cine-cross">+</span><span className="cine-cross">+</span>
                  <span className="cine-axis"></span><span className="cine-scan"></span>
                </div>
                <canvas id="model" role="img" aria-label="Isotipo de GEPI sobre una plataforma con cuatro capas de software" hidden></canvas>
                <div className="cine-instrument cine-only" aria-hidden="true">
                  <svg preserveAspectRatio="none" focusable="false">
                    <path className="cine-leader" /><circle className="cine-point" r="3" />
                  </svg>
                  <div className="cine-readout"><b>FIG. 00 / 04</b><span>VISTA GENERAL</span></div>
                </div>
              </div>
              <div className="layer-key" aria-hidden="true">
                <svg viewBox="0 -5 118 125" fill="none" focusable="false" stroke="currentColor" strokeWidth=".8">
                  <path d="M1 25V96M110 21v73m-4-73h8m-8 73h8" strokeDasharray="2 3" />
                  <g fill="#f1eeea" fillOpacity=".52">
                    <g data-level="3" transform="translate(8 59)"><path d="M6 26 54 5l49 21-49 22z" /><path d="M6 26v4l48 23 49-23v-4M54 48v5" /></g>
                    <g data-level="2" transform="translate(8 40)"><path d="M6 26 54 5l49 21-49 22z" /><path d="M6 26v4l48 23 49-23v-4M54 48v5" /></g>
                    <g data-level="1" transform="translate(8 21)"><path d="M6 26 54 5l49 21-49 22z" /><path d="M6 26v4l48 23 49-23v-4M54 48v5" /></g>
                    <g data-level="0" transform="translate(8 2)"><path d="M6 26 54 5l49 21-49 22z" /><path d="M6 26v4l48 23 49-23v-4M54 48v5" /></g>
                  </g><path d="M54 20v74m-35-53 35-16 33 16" strokeDasharray="2 2" opacity=".62" />
                  <path d="M1 31v1m0 20v1m0 21v1m0 20v1" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <div><strong>Capas</strong><ol>
                  <li><span>01</span> Interfaz</li>
                  <li><span>02</span> Lógica</li>
                  <li><span>03</span> Datos</li>
                  <li><span>04</span> Integraciones</li>
                </ol></div>
              </div>
              <div className="stories" aria-label="Etapas del proceso">
                <article className="cine-card cine-only">
                  <div className="cine-label" aria-hidden="true"><span>SISTEMA / VISTA TÉCNICA</span><b>00 / 04</b></div>
                  <h3>Explorá las capas del software.</h3>
                  <p>Deslizá para extraer cada placa y devolverla a su lugar.</p>
                </article>
                <article className="story" id="capa-interfaz">
                  <span className="stage-number">01</span>
                  <div className="cine-label cine-only" aria-hidden="true"><span>01 — INTEGRACIÓN</span><b>01 / 04</b></div>
                  <h3>Conectar</h3>
                  <p>Conectá tus planillas y sistemas para cargar cada dato una sola vez.</p>
                </article>
                <article className="story" id="capa-automatizacion">
                  <span className="stage-number">02</span>
                  <div className="cine-label cine-only" aria-hidden="true"><span>02 — AUTOMATIZACIÓN</span><b>02 / 04</b></div>
                  <h3>Automatizar</h3>
                  <p>Hacé que los avisos, recordatorios y validaciones se activen solos.</p>
                </article>
                <article className="story" id="capa-integraciones">
                  <span className="stage-number">03</span>
                  <div className="cine-label cine-only" aria-hidden="true"><span>03 — CONTROL</span><b>03 / 04</b></div>
                  <h3>Optimizar</h3>
                  <p>Seguí pedidos y tareas desde un solo lugar y detectá dónde se traban.</p>
                </article>
                <article className="story" id="capa-operacion">
                  <span className="stage-number">04</span>
                  <div className="cine-label cine-only" aria-hidden="true"><span>04 — ESCALA</span><b>04 / 04</b></div>
                  <h3>Evolucionar</h3>
                  <p>Sumá usuarios, funciones e integraciones a medida que crece tu operación.</p>
                </article>
                <article className="cine-card cine-only">
                  <div className="cine-label" aria-hidden="true"><span>SISTEMA INTEGRADO</span><b>04 / 04</b></div>
                  <h3>Todo trabaja en conjunto.</h3>
                  <p>Continuá hacia nuestros servicios.</p>
                </article>
              </div>
            </div>
            <figcaption className="scene-caption">
              <h2 id="hero-proceso" className="visually-hidden" tabIndex={-1}>Capas del software</h2>
              <div className="scene-guide">
                <div className="outcome" hidden>
                  <p>Explorá las capas del software.</p>
                </div>
                <p className="ayuda" hidden></p>
              </div>
            </figcaption>
            <div className="cine-meta cine-only" aria-hidden="true">
              <div><span>GEPI / EXPLORACIÓN</span><b>000%</b></div>
              <div className="cine-progress"><i></i></div>
            </div>
            <div className="cine-seam cine-only" aria-hidden="true"></div>
          </figure>
        </div>}
      </section>
        </div>
      </div>
      <div className="intro" id="intro" role="dialog" aria-modal="true" aria-label="Introducción de GEPI Software" tabIndex={-1} hidden>
    <div className="intro-stage">
    <div className="intro-paper"></div>
    <div className="intro-identity">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="16 0 570 256" width="570" height="256" role="img" aria-label="GEPI Software">
  
  
  <g id="gepi" fill="#141413">
    <g id="intro-emblem"><g id="intro-iso" transform="translate(16 0)"><g id="intro-giro">
      <path id="intro-frame" d="M6 112 L112 6 L226 52 L234.33 86 L214 86 L214 84 L178 44 L84 44 L40 88 L40 170 L84 214 L160 214 L195.63 249.63 L58 228 Z" />
      <path id="intro-key" d="M214 84 L233.84 84 L250 150 L231.53 185.53 L214 168 L214 128 L128 128 L128 154 L188 154 L188 190 L98 190 L64 156 L64 102 L98 68 L168 68 L190 90 Z" />
    </g></g></g>
    <g id="intro-epi" fillRule="evenodd">
      <g className="intro-letra"><path transform="translate(282 36) scale(1.5)" d="M0 0 H70 V22 H22 V39 H60 V61 H22 V78 H70 V100 H0 Z" /></g>
      <g className="intro-letra"><path transform="translate(411 36) scale(1.5)" d="M0 0 H72 V62 H22 V100 H0 Z M22 22 H50 V40 H22 Z" /></g>
      <g className="intro-letra"><path transform="translate(543 36) scale(1.5)" d="M0 0 H22 V100 H0 Z" /></g>
    </g>
    <g id="intro-software">
      <path id="sw-S" d="M307.80 206.30 L282.30 206.30 L282.30 209.70 L307.80 209.70 Z M282.30 206.30 L282.30 218.20 L285.70 218.20 L285.70 206.30 Z M282.30 218.20 L307.80 218.20 L307.80 214.80 L282.30 214.80 Z M304.40 214.80 L304.40 226.70 L307.80 226.70 L307.80 214.80 Z M307.80 223.30 L282.30 223.30 L282.30 226.70 L307.80 226.70 Z" />
      <path id="sw-O" d="M320.57 209.70 L346.07 209.70 L346.07 206.30 L320.57 206.30 Z M342.67 206.30 L342.67 226.70 L346.07 226.70 L346.07 206.30 Z M346.07 223.30 L320.57 223.30 L320.57 226.70 L346.07 226.70 Z M323.97 226.70 L323.97 206.30 L320.57 206.30 L320.57 226.70 Z" />
      <path id="sw-F" d="M362.24 226.70 L362.24 206.30 L358.84 206.30 L358.84 226.70 Z M358.84 209.70 L384.34 209.70 L384.34 206.30 L358.84 206.30 Z M358.84 218.20 L379.24 218.20 L379.24 214.80 L358.84 214.80 Z" />
      <path id="sw-T" d="M397.11 209.70 L422.61 209.70 L422.61 206.30 L397.11 206.30 Z M408.16 206.30 L408.16 226.70 L411.56 226.70 L411.56 206.30 Z" />
      <path id="sw-W" d="M434.94 206.91 L441.52 227.14 L444.75 226.09 L438.18 205.86 Z M443.44 227.26 L450.39 212.27 L447.31 210.84 L440.35 225.83 Z M445.88 212.27 L452.83 227.26 L455.92 225.83 L448.96 210.84 Z M454.75 227.14 L461.33 206.91 L458.09 205.86 L451.52 226.09 Z" />
      <path id="sw-A" d="M475.86 227.35 L488.76 207.50 L485.91 205.65 L473.01 225.50 Z M484.06 207.50 L496.96 227.35 L499.81 225.50 L486.91 205.65 Z M477.91 220.75 L494.91 220.75 L494.91 217.35 L477.91 217.35 Z" />
      <path id="sw-R" d="M515.33 226.70 L515.33 206.30 L511.93 206.30 L511.93 226.70 Z M511.93 209.70 L537.43 209.70 L537.43 206.30 L511.93 206.30 Z M534.03 206.30 L534.03 218.20 L537.43 218.20 L537.43 206.30 Z M537.43 214.80 L511.93 214.80 L511.93 218.20 L537.43 218.20 Z M519.79 217.04 L536.27 227.34 L538.07 224.46 L521.59 214.16 Z" />
      <path id="sw-E" d="M575.70 206.30 L550.20 206.30 L550.20 209.70 L575.70 209.70 Z M550.20 206.30 L550.20 226.70 L553.60 226.70 L553.60 206.30 Z M550.20 226.70 L575.70 226.70 L575.70 223.30 L550.20 223.30 Z M550.20 218.20 L570.60 218.20 L570.60 214.80 L550.20 214.80 Z" />
    </g>
  </g>
</svg>
    </div>
    {!movil && <canvas className="intro-flight" hidden aria-hidden="true"></canvas>}
    {!movil && <p className="intro-scroll-hint" id="intro-scroll-hint">
      Deslizá hacia arriba para mover la llave
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M8 13V3M4 7l4-4 4 4" />
      </svg>
    </p>}
    </div>
  </div>
    </div>
  )
}
