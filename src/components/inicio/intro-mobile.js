const SVG = 'http://www.w3.org/2000/svg';
const crearSvg = (tag, attrs = {}) => {
  const el = document.createElementNS(SVG, tag);
  Object.entries(attrs).forEach(([nombre, valor]) => el.setAttribute(nombre, valor));
  return el;
};
const trasladar = (x, y) => `translate(${x}px,${y}px)`;
const girar = grados => `rotate(${grados}deg)`;
const componentes = ['a', 'b', 'c', 'd', 'e', 'f'];
const matriz = valores => `matrix(${valores.map(v => Number(v.toFixed(6))).join(',')})`;

function prepararEncastre(tablero, pieza, onCancel) {
  const marco = tablero.querySelector('.nucleo-esquinas');
  const conexiones = [...tablero.querySelectorAll('.nucleo-conexion')];
  if (!marco || conexiones.length !== 4 || typeof pieza.animate !== 'function') return;
  const carro = crearSvg('g', { class: 'nucleo-carriage' });
  pieza.before(carro);
  carro.append(pieza);
  pieza.classList.add('nucleo-llave-encastre');
  const capa = crearSvg('g', { class: 'nucleo-capa-encastre', 'aria-hidden': 'true' });
  marco.before(capa);
  const esquinas = [
    ['M105 43V29H119', -7, -7],
    ['M241 29H255V43', 7, -7],
    ['M105 207V221H119', -7, 7],
    ['M241 221H255V207', 7, 7],
  ];
  const retenes = esquinas.map(([d, x, y]) => {
    const nodo = crearSvg('path', { d, class: 'nucleo-esquinas' });
    capa.append(nodo);
    return { nodo, x, y };
  });
  const trazos = conexiones.map(nodo => {
    const copia = nodo.cloneNode(false);
    copia.classList.add('nucleo-trazo-encastre', 'nucleo-capa-encastre');
    copia.setAttribute('pathLength', '1');
    copia.setAttribute('aria-hidden', 'true');
    nodo.after(copia);
    return copia;
  });
  const pulso = crearSvg('path', {
    d: conexiones[3].getAttribute('d'),
    pathLength: '1',
    class: 'nucleo-pulso-encastre nucleo-capa-encastre',
    'aria-hidden': 'true',
  });
  conexiones[3].after(pulso);
  const salida = tablero.querySelector('circle[cx="339"][cy="125"]');
  const animaciones = [];
  let activo = true;
  const limpiar = () => {
    if (!activo) return;
    activo = false;
    animaciones.forEach(a => a.cancel());
    tablero.removeAttribute('data-encastre');
    carro.before(pieza);
    pieza.classList.remove('nucleo-llave-encastre');
    carro.remove();
    capa.remove();
    trazos.forEach(nodo => nodo.remove());
    pulso.remove();
  };
  const preparar = (nodo, cuadros, desde, duracion, easing = 'linear', fill = 'both') => {
    const animacion = nodo.animate(cuadros, { delay: desde, duration: duracion, easing, fill });
    animaciones.push(animacion);
    animacion.pause();
    animacion.currentTime = 0;
  };
  const cargar = 'cubic-bezier(.32,.02,.36,1)';
  tablero.setAttribute('data-encastre', '');
  try {
    preparar(carro, [
      { transform: trasladar(-30, -15) },
      { transform: trasladar(0, 0) },
    ], 0, 760, 'cubic-bezier(.31,.06,.45,1)');
    preparar(pieza, [
      { transform: girar(14), offset: 0, easing: 'linear' },
      { transform: girar(14), offset: 180 / 690, easing: 'cubic-bezier(.34,0,.59,1)' },
      { transform: girar(0), offset: 1 },
    ], 0, 690);
    retenes.forEach(({ nodo, x, y }, i) => preparar(nodo, [
      { transform: trasladar(x, y) }, { transform: trasladar(0, 0) },
    ], 760 + ([1, 2].includes(i) ? 25 : 0), 126, cargar));
    trazos.forEach((nodo, i) => preparar(nodo, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
      i < 3 ? 911 : 1023, i < 3 ? 112 : 106, 'cubic-bezier(.28,.09,.30,1)'));
    preparar(pulso, [
      { strokeDashoffset: .15, visibility: 'visible', offset: 0 },
      { strokeDashoffset: -1, visibility: 'visible', offset: .999 },
      { strokeDashoffset: -1, visibility: 'hidden', offset: 1 },
    ], 1130, 224, 'linear', 'forwards');
    if (salida) preparar(salida, [
      { stroke: '#9a7626', strokeWidth: .6, offset: 0 },
      { stroke: '#b7881c', strokeWidth: 2.1, offset: .32 },
      { stroke: '#9a7626', strokeWidth: .6, offset: 1 },
    ], 1320, 134, 'ease-out');
  } catch {
    limpiar();
    return;
  }
  return {
    carro,
    limpiar,
    iniciar(finish) {
      try {
        animaciones.forEach(a => a.play());
        Promise.allSettled(animaciones.map(a => a.finished)).then(() => {
          if (activo) finish();
        });
      } catch {
        onCancel();
      }
    },
  };
}

export function montarIntroMobile(raiz) {
  const buscar = (selector, en = raiz) => en.querySelector(selector);
  const root = document.documentElement;
  const intro = buscar('#intro');
  const figura = buscar('.nucleo-operativo');
  const tablero = buscar('.nucleo-diagrama');
  const pieza = buscar('.nucleo-pieza');
  const destino = buscar('.nucleo-isotipo path');
  const titulo = buscar('#hero-title');
  const copy = buscar('.hero-copy');
  const navbar = document.querySelector('.landing-navbar');
  if (!intro || !figura || !tablero || !pieza || !destino || !titulo || !copy || !navbar) return () => {};
  const emblema = buscar('#intro-emblem', intro);
  const identidad = buscar('.intro-identity', intro);
  const papel = buscar('.intro-paper', intro);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!emblema || !identidad || !papel || reduce.matches || typeof destino.animate !== 'function') return () => {};

  const orientacion = matchMedia('(orientation: portrait)');
  const viewport = () => [innerWidth, innerHeight, window.visualViewport?.scale ?? 1, orientacion.matches];
  const medida = viewport();
  const abort = new AbortController();
  const { signal } = abort;
  const bloqueados = [];
  const apertura = [];
  const scrollRestoration = history.scrollRestoration;
  let activo = true;
  let cubierta = false;
  let timer;
  let overlay;
  let encastre;
  let medidaVuelo;

  function animar(nodo, cuadros, duration, delay = 0, easing = 'linear') {
    if (!nodo) return;
    const animacion = nodo.animate(cuadros, { duration, delay, easing, fill: 'both' });
    apertura.push(animacion);
    return animacion;
  }

  // Reemplazar cobertura y silueta por el Núcleo en una sola vuelta de render.
  function retirarCubierta() {
    if (!cubierta) return;
    cubierta = false;
    const devolverFoco = intro.contains(document.activeElement) && (!location.hash || location.hash === '#inicio');
    intro.hidden = true;
    overlay?.remove();
    overlay = undefined;
    encastre?.carro.style.removeProperty('visibility');
    emblema.style.removeProperty('visibility');
    apertura.forEach(a => a.cancel());
    apertura.length = 0;
    root.classList.remove('intro-cover');
    root.removeAttribute('data-vuelo-nucleo');
    bloqueados.forEach(nodo => { nodo.inert = false; });
    bloqueados.length = 0;
    history.scrollRestoration = scrollRestoration;
    if (devolverFoco && titulo.isConnected) titulo.focus({ preventScroll: true });
  }

  function finalizar() {
    if (!activo) return;
    activo = false;
    clearTimeout(timer);
    retirarCubierta();
    encastre?.limpiar();
    abort.abort();
  }

  function mismoViewport() {
    const actual = viewport();
    if (actual[0] !== medida[0] || actual[2] !== medida[2] || actual[3] !== medida[3]) return false;
    // Browser chrome may resize the viewport during opening, before any flight geometry is cached.
    return !cubierta || !medidaVuelo || Math.abs(actual[1] - medidaVuelo[1]) <= 2;
  }

  function volarAlNucleo() {
    if (!activo || !mismoViewport() || reduce.matches || document.hidden) return finalizar();
    try {
      medidaVuelo = viewport();
      const origen = emblema.getBoundingClientRect();
      const caja = destino.getBBox();
      if (!origen.width || !origen.height || !caja.width || !caja.height) return finalizar();
      encastre = prepararEncastre(tablero, pieza, finalizar);
      if (!encastre) return finalizar();
      const fin = destino.getScreenCTM();
      const rect = destino.getBoundingClientRect();
      const ancho = innerWidth;
      const alto = window.visualViewport?.height ?? innerHeight;
      if (!fin || rect.width <= 0 || rect.height <= 0 || rect.top < 0 || rect.left < 0 || rect.bottom > alto + 1 || rect.right > ancho + 1) return finalizar();
      const sx = origen.width / caja.width;
      const sy = origen.height / caja.height;
      const inicial = [sx, 0, 0, sy, origen.left - caja.x * sx, origen.top - caja.y * sy];
      const final = componentes.map(propiedad => fin[propiedad]);
      if (![...inicial, ...final].every(Number.isFinite)) return finalizar();
      overlay = crearSvg('svg', {
        viewBox: `0 0 ${ancho} ${innerHeight}`,
        class: 'intro-nucleo-vuelo',
        'aria-hidden': 'true',
      });
      const silueta = crearSvg('path', { d: destino.getAttribute('d'), fill: getComputedStyle(destino).fill });
      overlay.append(silueta);
      intro.append(overlay);
      root.setAttribute('data-vuelo-nucleo', '');
      emblema.style.visibility = 'hidden';
      encastre.carro.style.visibility = 'hidden';

      animar(identidad, [{ opacity: 1 }, { opacity: 0 }], 260, 55);
      animar(papel, [{ opacity: 1 }, { opacity: 0 }], 760, 80);
      animar(navbar, [{ opacity: 0 }, { opacity: 1 }], 580, 160);
      animar(copy, [{ opacity: 0 }, { opacity: 1 }], 320, 730);
      const vuelo = animar(silueta, [
        { transform: matriz(inicial), offset: 0, easing: 'cubic-bezier(.35,.04,.65,.96)' },
        { transform: matriz(final), offset: 1 },
      ], 1100);
      vuelo.finished.then(() => {
        if (!activo) return;
        retirarCubierta();
        encastre.iniciar(finalizar);
      }, finalizar);
    } catch {
      finalizar();
    }
  }

  cubierta = true;
  intro.hidden = false;
  for (let nivel = intro; nivel.parentElement !== document.body; nivel = nivel.parentElement) {
    for (const nodo of nivel.parentElement.children) {
      if (nodo === nivel || !(nodo instanceof HTMLElement) || nodo.inert) continue;
      nodo.inert = true;
      bloqueados.push(nodo);
    }
  }
  root.classList.add('intro-cover');
  history.scrollRestoration = 'manual';
  scrollTo({ top: 0, behavior: 'instant' });
  intro.focus({ preventScroll: true });
  try {
    animar(buscar('#intro-key', intro), [{ opacity: 0 }, { opacity: 1 }], 180);
    animar(buscar('#intro-frame', intro), [{ opacity: 0, transform: 'translateX(-36px)' }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'translateX(0)' }], 340, 60, 'cubic-bezier(.55,0,.1,1)');
    intro.querySelectorAll('.intro-letra').forEach((letra, i) => {
      animar(letra, [{ opacity: 0, transform: 'translateX(-12px)' }, { opacity: 1, transform: 'translateX(0)' }], 320, 680 + 45 * i, 'cubic-bezier(.16,1,.3,1)');
    });
    intro.querySelectorAll('#intro-software > path').forEach((letra, i) => {
      animar(letra, [{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], 260, 760 + 16 * i, 'cubic-bezier(.16,1,.3,1)');
    });
    timer = setTimeout(volarAlNucleo, 1640);

    const cambioVista = () => { if (!mismoViewport()) finalizar(); };
    orientacion.addEventListener('change', cambioVista, { signal });
    window.addEventListener('resize', cambioVista, { signal, passive: true });
    window.visualViewport?.addEventListener('resize', cambioVista, { signal, passive: true });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && cubierta) {
        e.preventDefault();
        finalizar();
      }
    }, { signal });
    window.addEventListener('hashchange', () => {
      if (location.hash && location.hash !== '#inicio') finalizar();
    }, { signal });
    window.addEventListener('pagehide', finalizar, { signal });
    document.addEventListener('visibilitychange', () => { if (document.hidden) finalizar(); }, { signal });
    reduce.addEventListener('change', () => { if (reduce.matches) finalizar(); }, { signal });
  } catch {
    finalizar();
  }
  return finalizar;
}
