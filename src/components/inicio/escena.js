// Intro y capas del inicio. La G descansa ajustada y derecha (q = 1) y se abre (q = OPEN)
// con el mouse encima, o de a una capa con cada toque.
import { createAssemblyV2 } from './renderizador'

const introSessionKey = 'gepi-intro-vista';
let introVisited = false;

function primeraVisita() {
  if (introVisited) return false;
  introVisited = true;
  try {
    if (sessionStorage.getItem(introSessionKey)) return false;
    sessionStorage.setItem(introSessionKey, '1');
  } catch {
    // Si el navegador bloquea el almacenamiento, el registro dura solo mientras esta página siga montada.
  }
  return true;
}

export function montarEscena(raiz) {
  const abort = new AbortController()
  const { signal: señal } = abort
  let montada = true

  const $ = (selector, container = raiz) => container.querySelector(selector);
  const $$ = (selector, container = raiz) => [...container.querySelectorAll(selector)];
  const root = document.documentElement;
  const site = $('.gepi-inicio');
  const visual = $('.visual');
  const stage = $('.stage', visual);
  const model = $('.model', stage);
  const canvas = $('#model', stage);
  const storyBox = $('.stories', stage);
  const layerKey = $('.layer-key', visual);
  const drawing = $('.drawing-field', site);
  const plan = $('svg', drawing);
  const guide = $('.scene-guide', visual);
  const stories = $$('.story', stage);
  const outcome = $('.outcome', visual);
  const hint = $('.ayuda', visual);
  const title = $('#hero-title');
  const intro = $('#intro');
  const skip = $('.intro-skip', intro);
  const flatLogo = $('.intro-identity', intro);
  const introLettering = $$('#intro-epi, #intro-software', intro);
  const introBg = $('.intro-paper', intro);
  const key = $('#intro-key', intro);
  const flight = $('.intro-flight', intro);
  const context = canvas.getContext('2d');
  const renderer = context && createAssemblyV2(canvas, context);
  const flightContext = renderer && flight.getContext('2d');
  const flightRenderer = flightContext && createAssemblyV2(flight, flightContext);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 740px)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const OPEN = .79; // por debajo de esto no hay nada de cierre
  const emptySelection = [0, 0, 0, 0];
  const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));

  let introPhase = false;
  let introViewport;
  let introRaf = 0;
  let introStart = 0;
  let introAnimations = [];
  const introInert = [];
  let frame = 0;
  let height = 0;
  let width = 0;
  let panelWidth = 0;
  let previous = 0;
  let q = OPEN; // arranca armada pero sin ajustar, como la deja la intro
  let unfold = 0;
  let hovered = -1;
  let pointer = 'mouse';
  let activationStart = 0;
  const weights = [0, 0, 0, 0];
  const seatPoint = .978;
  const tune = { headWidth: 100, thickness: 26, spacing: 115, angle: 38 };

  function ease(value, start, end) {
    const part = clamp((value - start) / (end - start));
    return part * part * (3 - 2 * part);
  }

  function resizeCanvas(target, w, h, maxDensity) {
    const dpr = Math.min(maxDensity, devicePixelRatio || 1);
    const nextWidth = Math.round(w * dpr);
    const nextHeight = Math.round(h * dpr);
    if (target.width !== nextWidth) target.width = nextWidth;
    if (target.height !== nextHeight) target.height = nextHeight;
  }

  function fit() {
    width = model.clientWidth;
    height = model.clientHeight;
    if (renderer && width && height) resizeCanvas(canvas, width, height, 1.65);
    panelWidth = compact.matches ? 0 : storyBox.offsetWidth;
  }

  function show(index, done) {
    visual.toggleAttribute('data-open', index >= 0);
    stories.forEach((story, i) => { story.hidden = i !== index; });
    outcome.hidden = !done;
    hint.hidden = !renderer || (mouse.matches && index >= 0);
    hint.textContent = mouse.matches ? 'Mové el mouse de arriba hacia abajo sobre la G.'
      : index < 0 ? 'Tocá la G para recorrer las capas.'
      : index < 3 ? 'Tocá otra vez para la siguiente capa' : 'Tocá otra vez para ajustar';
  }

  function alignReadingMask() {
    if (hovered < 0) {
      plan.style.removeProperty("--plan-reading-mask");
      return;
    }
    const text = stories[hovered].getBoundingClientRect();
    const background = plan.getBoundingClientRect();
    const x = text.left + text.width / 2 - background.left;
    const y = text.top + text.height / 2 - background.top;
    const radiusX = text.width * .73 + 21;
    const radiusY = text.height * .78 + 30;
    plan.style.setProperty("--plan-reading-mask",
      "radial-gradient(ellipse " + radiusX + "px " + radiusY + "px at " + x + "px " + y +
      "px, rgb(0 0 0 / .17) 50%, rgb(0 0 0 / .42) 68%, #000 100%)");
  }

  function startPose(hideKey = false, signal = 0, contact = 0) {
    return renderer.draw(width, height, {
      open: 0, selected: emptySelection, turn: 0, signal, panelWidth, compact: compact.matches, hideKey,
      tune: { thickness: tune.thickness }, wrench: true, contact
    });
  }

  function paint(now) {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!renderer || !width || !height) return;
    const delta = Math.min(50, Math.max(0, now - previous));
    previous = now;
    const still = reduce.matches;
    const target = hovered < 0 ? 1 : OPEN;
    const speed = still ? 1 : delta / (hovered < 0 ? 1100 : 600) * (1 - OPEN);
    q = q < target ? Math.min(target, q + speed) : Math.max(target, q - speed);
    // Ya ajustada, abrir las capas deja de notarse: queda lista para la próxima vez
    if (hovered >= 0 || q === 1) unfold = still ? 1 : Math.min(1, unfold + delta / 250);
    let moving = q !== target;
    weights.forEach((weight, i) => {
      const goal = i === hovered ? 1 : 0;
      weights[i] = still || Math.abs(goal - weight) < .01 ? goal : weight + (goal - weight) * .16;
      if (weights[i] !== goal) moving = true;
    });

    // La llave toma el juego, aprieta, la G queda derecha y se encienden las capas.
    const tightening = .82 * ease(q, .88, .954) + .18 * ease(q, .943, seatPoint);
    const turn = ease(q, OPEN, .875) * (1 - tightening);
    const compression = .88 * ease(q, .904, .968) + .12 * ease(q, .951, seatPoint);
    const contact = ease(q, .90, .962);
    const straighten = ease(q, .931, seatPoint);
    const closed = q >= seatPoint;
    if (!closed) activationStart = 0;
    else if (!activationStart) activationStart = now;
    const activation = !closed ? 0 : still ? 1 : clamp((now - activationStart) / 360);
    if (closed && activation < 1) moving = true;
    const open = unfold * (1 - compression);

    show(hovered, closed && activation === 1);
    layerKey.dataset.active = hovered < 0 ? '' : hovered;
    layerKey.style.setProperty('--layer-open', open.toFixed(3));
    const span = hovered < 0 ? 3 : hovered;
    drawing.style.setProperty('--plan-activity', (.31 * open + .15 * contact).toFixed(3));
    drawing.style.setProperty('--plan-span', (10 + 30 * span).toFixed(2));
    drawing.style.setProperty('--plan-position', (-12 - 24 * span).toFixed(2));
    const pose = renderer.draw(width, height, {
      open, selected: weights, turn, signal: ease(activation, .86, 1), panelWidth, compact: compact.matches,
      hideKey: false, tune, wrench: true, straighten, contact, activation, sweep: 0
    });
    if (!compact.matches && pose.anchor) {
      const center = clamp(pose.anchor[1] / height, .34, .67);
      storyBox.style.setProperty('--story-center', (50 + (center * 100 - 50) * .76).toFixed(2) + '%');
    }
    if (pose.baseBounds) {
      const { left, right, bottom } = pose.baseBounds;
      guide.style.setProperty("--mechanism-center", ((left + right) / 2) + "px");
      const lift = Math.max(0, Math.min(compact.matches ? 12 : 26, height - bottom - 21));
      guide.style.setProperty("--guide-lift", -lift + "px");
    }
    alignReadingMask();
    if (moving) schedule();
  }

  function schedule() {
    if (!introPhase && !frame) frame = requestAnimationFrame(paint);
  }

  function finishIntro() {
    if (!introPhase) return;
    introPhase = false;
    const restoreFocus = intro.contains(document.activeElement) && !location.hash;
    cancelAnimationFrame(introRaf);
    introAnimations.forEach(animation => animation.cancel());
    introAnimations = [];
    intro.hidden = true;
    introInert.forEach(element => { element.inert = false; });
    root.classList.remove('intro-cover');
    for (const variable of ['--arrival-nav', '--arrival-copy', '--arrival-controls']) root.style.removeProperty(variable);
    if (!montada) return;
    fit();
    previous = performance.now();
    paint(previous);
    if (restoreFocus) title.focus({ preventScroll: true });
  }

  function startIntro() {
    introPhase = true;
    introViewport = { width: innerWidth, height: innerHeight };
    intro.hidden = false;
    // Dejar alcanzable solo la intro, incluso por teclado, hasta que se cierre.
    for (let layer = intro; layer.parentElement !== document.body; layer = layer.parentElement) {
      for (const sibling of layer.parentElement.children) {
        if (sibling === layer || !(sibling instanceof HTMLElement) || sibling.inert) continue;
        sibling.inert = true;
        introInert.push(sibling);
      }
    }
    root.classList.add('intro-cover');
    scrollTo({ top: 0, behavior: 'instant' });
    cancelAnimationFrame(frame);
    frame = 0;
    show(-1, false);
    fit();
    startPose(true);
    intro.focus({ preventScroll: true });
    const animate = (selector, keyframes, duration, delay = 0, curve = 'cubic-bezier(.21,.72,.29,1)') => {
      introAnimations.push($(selector, intro).animate(keyframes, { duration, delay, easing: curve, fill: 'both' }));
    };
    animate('#intro-key', [{ opacity: 0 }, { opacity: 1 }], 180, 0, 'linear');
    animate('#intro-frame', [{ opacity: 0, transform: 'translateX(-36px)' }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'translateX(0)' }], 340, 60, 'cubic-bezier(.55,0,.1,1)');
    animate('#intro-giro', [{ transform: 'rotate(18deg)' }, { transform: 'rotate(0deg)' }], 320, 400, 'cubic-bezier(.6,0,.15,1)');
    $$('.intro-letra', intro).forEach((letra, i) => {
      introAnimations.push(letra.animate([{ opacity: 0, transform: 'translateX(-12px)' }, { opacity: 1, transform: 'translateX(0)' }], { duration: 320, delay: 680 + 45 * i, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }));
    });
    $$('#intro-software > path', intro).forEach((letra, i) => {
      introAnimations.push(letra.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, delay: 760 + 16 * i, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }));
    });

    const start = performance.now();
    let source;
    let destination;
    let previousFrame = start;
    let elapsed = 0;
    function introFrame(now) {
      // A late frame can stretch the handoff, but should not skip the release or the seat.
      elapsed = source ? elapsed + Math.min(34, Math.max(0, now - previousFrame)) : Math.min(1640, now - start);
      previousFrame = now;
      if (elapsed >= 1640 && !source) {
        const matrix = $('#intro-iso', intro).getScreenCTM();
        if (!matrix) return finishIntro();
        const local = new DOMPoint(128, 128).matrixTransform(matrix);
        source = { x: local.x, y: local.y, scale: Math.hypot(matrix.a, matrix.b) };
        const size = model.getBoundingClientRect();
        destination = { ...startPose(true), left: size.left, top: size.top };
        resizeCanvas(flight, innerWidth, innerHeight, 1.5);
        flight.hidden = false;
        key.style.visibility = 'hidden';
      }

      if (source) {
        const reveal = .61 * ease(elapsed, 1900, 2340) + .39 * ease(elapsed, 2295, 2730);
        introBg.style.opacity = String(1 - reveal);
        flatLogo.style.opacity = String(1 - ease(elapsed, 1650, 2070));
        const lettering = String(1 - ease(elapsed, 1640, 1860));
        for (const part of introLettering) part.style.filter = "opacity(" + lettering + ")";
        root.style.setProperty("--arrival-copy", ease(elapsed, 2680, 2980));
        root.style.setProperty("--arrival-nav", ease(elapsed, 2800, 3000));
        root.style.setProperty("--arrival-controls", ease(elapsed, 2820, 3010));
        flightRenderer.fly(innerWidth, innerHeight, source, destination, {
          release: ease(elapsed, 1640, 1850),
          travel: ease(elapsed, 1895, 2700),
          volume: ease(elapsed, 1770, 2480),
          metal: ease(elapsed, 1780, 2600),
          seat: ease(elapsed, 2690, 2830)
        });
        if (elapsed >= 2745) {
          const confirmation = ease(elapsed, 2835, 2865) * (1 - ease(elapsed, 2920, 3010));
          const seatingShadow = ease(elapsed, 2745, 2850) * (1 - ease(elapsed, 2920, 3010));
          startPose(true, .74 * confirmation, .82 * seatingShadow);
        }
        if (elapsed >= 3010) {
          finishIntro();
          return;
        }
      }
      introRaf = requestAnimationFrame(introFrame);
    }
    introRaf = requestAnimationFrame(introFrame);
  }

  function open(index) {
    hovered = index;
    previous = performance.now();
    schedule();
  }

  if (renderer) {
    visual.dataset.enhanced = '';
    visual.dataset.rendered = '';
    canvas.hidden = false;
    model.tabIndex = 0;
    model.setAttribute('role', 'button');
    model.setAttribute('aria-label', 'Abrir las capas del software');
    storyBox.setAttribute('aria-live', 'polite');
    site.setAttribute('data-machined', '');
  }
  fit();
  previous = performance.now();
  paint(previous);
  // Esperar un frame evita consumir la sesión en el montaje de comprobación de React StrictMode.
  introStart = requestAnimationFrame(() => {
    if (!primeraVisita() || location.hash || reduce.matches || document.hidden || !flightRenderer || typeof key.animate !== 'function') return;
    if (performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') startIntro();
  });

  const next = () => open(hovered >= 3 ? -1 : hovered + 1);
  // Con mouse, la altura del puntero elige la capa
  model.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const box = model.getBoundingClientRect();
    const index = Math.min(3, Math.floor(clamp((event.clientY - box.top) / box.height - .2, 0, .59) / .15));
    if (index !== hovered) open(index);
  }, { signal: señal });
  model.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') open(-1); }, { signal: señal });
  // Con el dedo o el teclado, cada toque pasa a la capa siguiente
  model.addEventListener('pointerdown', event => { pointer = event.pointerType; }, { signal: señal });
  model.addEventListener('click', () => { if (pointer !== 'mouse') next(); }, { signal: señal });
  model.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); next(); }
    if (event.key === 'Escape') open(-1);
  }, { signal: señal });
  model.addEventListener('blur', () => open(-1), { signal: señal });
  document.addEventListener('pointerdown', event => { if (hovered >= 0 && !model.contains(event.target)) open(-1); }, { signal: señal });

  const resize = () => {
    if (introPhase) finishIntro();
    else { fit(); schedule(); }
  };
  window.addEventListener('resize', () => {
    if (introPhase && introViewport.width === innerWidth && introViewport.height === innerHeight) return;
    resize();
  }, { signal: señal });
  skip.addEventListener('click', finishIntro, { signal: señal });
  window.addEventListener('keydown', event => {
    if (!introPhase) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      finishIntro();
    } else if (event.key === 'Tab') {
      event.preventDefault();
      skip.focus({ preventScroll: true });
    }
  }, { signal: señal });
  window.addEventListener('hashchange', () => {
    if (location.hash && introPhase) finishIntro();
  }, { signal: señal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && introPhase) finishIntro();
  }, { signal: señal });
  window.addEventListener('scroll', () => {
    if (hovered >= 0) alignReadingMask();
  }, { passive: true, signal: señal });
  mouse.addEventListener('change', schedule, { signal: señal });
  reduce.addEventListener('change', resize, { signal: señal });
  document.fonts?.ready.then(() => {
    if (montada && !introPhase) { fit(); schedule(); }
  });

  return () => {
    montada = false;
    abort.abort();
    cancelAnimationFrame(introStart);
    finishIntro();
    cancelAnimationFrame(frame);
  };
}
