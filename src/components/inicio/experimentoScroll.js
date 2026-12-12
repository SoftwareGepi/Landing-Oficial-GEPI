import './experimento-scroll.css'

const TELEFONO_VERTICAL = '(max-width: 740px) and (orientation: portrait) and (pointer: coarse)';
const INICIO_CAPAS = .12;
const FIN_CAPAS = .86;
const TRAMO_CAPA = (FIN_CAPAS - INICIO_CAPAS) / 4;
const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(n, max));

export const CORTES_CINEMATICA = [.05, .25, .45, .65, .85];
export const suavizar = t => {
  const progreso = clamp(t);
  return progreso * progreso * (3 - 2 * progreso);
};

export function leerPoseCinematica(progreso) {
  const etapa = CORTES_CINEMATICA.filter(corte => progreso >= corte).length;
  const capa = etapa > 0 && etapa < CORTES_CINEMATICA.length ? etapa - 1 : -1;
  const fase = capa < 0 ? 0 : (progreso - CORTES_CINEMATICA[capa]) /
    (CORTES_CINEMATICA[capa + 1] - CORTES_CINEMATICA[capa]);
  const placas = [0, 0, 0, 0];
  if (capa >= 0) placas[capa] = suavizar(fase / .37) * (1 - suavizar((fase - .63) / .37));
  return { progreso, etapa, capa, fase, placas };
}

export function montarExperimentoScroll(track, visual, reduce, actualizar, volverAManual, configurarControl, signal) {
  const modo = new URLSearchParams(location.search).get('g') || 'scroll';
  if (modo !== 'scroll' && modo !== 'umbrales') return null;

  const telefono = matchMedia(TELEFONO_VERTICAL);
  let habilitado = false;
  let visible = false;
  let medida;
  let ultimo;
  let puntoManual;

  const invalidar = () => {
    medida = undefined;
    ultimo = undefined;
    if (habilitado && visible) actualizar();
  };
  const configurar = () => {
    const corresponde = telefono.matches && !reduce.matches;
    if (corresponde === habilitado) return;
    habilitado = corresponde;
    puntoManual = undefined;
    configurarControl(habilitado && modo === 'scroll');
    if (habilitado) track.dataset.experimentoG = modo;
    else {
      delete track.dataset.experimentoG;
      volverAManual();
    }
    invalidar();
    actualizar();
  };
  const alDesplazar = () => {
    if (!habilitado || !visible) return;
    if (puntoManual !== undefined) {
      if (Math.abs(scrollY - puntoManual) < 6) return;
      puntoManual = undefined;
      ultimo = undefined;
    }
    actualizar();
  };

  const enVista = new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
    if (habilitado && visible) actualizar();
  });
  const tamanos = new ResizeObserver(invalidar);
  enVista.observe(visual);
  tamanos.observe(track);
  tamanos.observe(visual);
  telefono.addEventListener('change', configurar, { signal });
  reduce.addEventListener('change', configurar, { signal });
  window.addEventListener('resize', invalidar, { signal });
  window.addEventListener('scroll', alDesplazar, { passive: true, signal });
  signal.addEventListener('abort', () => {
    enVista.disconnect();
    tamanos.disconnect();
    delete track.dataset.experimentoG;
  }, { once: true });
  configurar();

  return {
    get siguiendo() { return habilitado && puntoManual === undefined; },
    get cinematica() { return habilitado && modo === 'scroll'; },
    usarManual() {
      if (habilitado && modo === 'umbrales') puntoManual = scrollY;
    },
    invalidar,
    leer() {
      if (!visible) return null;
      if (!medida) {
        const rect = track.getBoundingClientRect();
        const pin = Number.parseFloat(getComputedStyle(visual).top) || 0;
        medida = {
          inicio: rect.top + scrollY - pin,
          recorrido: Math.max(1, rect.height - visual.getBoundingClientRect().height)
        };
      }
      const distancia = scrollY - medida.inicio;
      const progreso = distancia >= medida.recorrido - 1 ? 1 : clamp(distancia / medida.recorrido);
      if (modo === 'scroll') {
        if (progreso === ultimo) return null;
        ultimo = progreso;
        return leerPoseCinematica(progreso);
      }
      const enCapas = progreso >= INICIO_CAPAS && progreso < FIN_CAPAS;
      const capa = enCapas ? clamp(Math.floor((progreso - INICIO_CAPAS) / TRAMO_CAPA), 0, 3) : -1;
      const pose = enCapas ? INICIO_CAPAS + (capa + .5) * TRAMO_CAPA
        : progreso < INICIO_CAPAS ? 0 : 1;
      if (pose === ultimo) return null;
      ultimo = pose;
      return { progreso: pose, capa, fase: clamp((pose - INICIO_CAPAS) / TRAMO_CAPA - .5, 0, 3) };
    }
  };
}
