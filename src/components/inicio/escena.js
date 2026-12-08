// Control del scroll narrativo y de la intro. Portado de la referencia, sin el panel de ajustes.
import { createAssemblyV2 } from './renderizador'

export function montarEscena(raiz) {
  const abort = new AbortController()
  const { signal: señal } = abort
  let montada = true

  const $ = (selector, container = raiz) => container.querySelector(selector);
  const $$ = (selector, container = raiz) => [...container.querySelectorAll(selector)];
  const root = document.documentElement;
  const site = $('.gepi-inicio');
  const track = $('.visual-track');
  const visual = $('.visual', track);
  const stage = $('.stage', visual);
  const model = $('.model', stage);
  const canvas = $('#model', stage);
  const storyBox = $('.stories', stage);
  const layerKey = $('.layer-key', visual);
  const drawing = $('.drawing-field', site);
  const stories = $$('.story', stage);
  const stepList = $('.steps', visual);
  const buttons = $$('button', stepList);
  const outcome = $('.outcome', visual);
  const title = $('#hero-title');
  const intro = $('#intro');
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
  const cuts = [.13, .32, .50, .68, .835];
  const steps = [.235, .415, .595, .765];
  const emptySelection = [0, 0, 0, 0];
  const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));

  let introPhase = false;
  let introViewport;
  let introRaf = 0;
  let introAnimations = [];
  let frame = 0;
  let height = 0;
  let width = 0;
  let panelWidth = 0;
  let origin = 0;
  let travel = 1;
  let sceneScroll = false;
  let active = -2;
  let staticStep = -1;
  let localProgress = -1;
  let activationStart = null;
  let activationComplete = false;
  let maxScroll = 1;
  const seatPoint = .978;
  const tune = { journey: 180, headWidth: 100, thickness: 26, spacing: 115, angle: 38 };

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
    sceneScroll = Boolean(renderer) && !reduce.matches && innerHeight >= (compact.matches ? 645 : 570);
    site.toggleAttribute('data-narrative', sceneScroll);
    const baseTravel = Math.max(790, Math.round(innerHeight * (compact.matches ? 1.49 : 1.62)));
    const plannedTravel = Math.round(baseTravel * tune.journey / 100);
    track.style.setProperty('--journey', plannedTravel + 'px');
    width = model.clientWidth;
    height = model.clientHeight;
    if (renderer && width && height) resizeCanvas(canvas, width, height, 1.65);
    panelWidth = compact.matches ? 0 : storyBox.offsetWidth;
    maxScroll = Math.max(1, root.scrollHeight - innerHeight);
    const pin = parseFloat(getComputedStyle(visual).top) || 0;
    origin = Math.max(0, track.getBoundingClientRect().top + scrollY - pin);
    travel = Math.max(1, Math.min(plannedTravel, maxScroll - origin - 20));
    localProgress = -1;
  }

  function show(index, closed) {
    if (active !== index) {
      active = index;
      visual.toggleAttribute('data-open', index >= 0);
      stories.forEach((story, i) => { story.hidden = i !== index; });
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      if (!sceneScroll) maxScroll = Math.max(1, root.scrollHeight - innerHeight);
    }
    visual.toggleAttribute('data-locked', closed);
    outcome.hidden = !closed;
  }

  function startPose(hideKey = false, signal = 0, contact = 0) {
    return renderer.draw(width, height, {
      open: 0, selected: emptySelection, turn: 0, signal, panelWidth, compact: compact.matches, hideKey,
      tune: { thickness: tune.thickness }, wrench: true, contact
    });
  }

  function paint(now) {
    frame = 0;
    const sequenced = sceneScroll;
    const p = sceneScroll ? clamp((scrollY - origin) / travel) : steps[staticStep] ?? 0;
    if (!renderer || !width || !height) return;
    if (localProgress === p && activationStart === null) return;
    localProgress = p;
    const interval = Math.max(0, Math.min(2, cuts.findIndex(boundary => p < boundary) - 1));
    const rail = !sequenced ? Math.max(0, staticStep) : p >= cuts[3] ? 3 : interval + clamp((p - cuts[interval]) / (cuts[interval + 1] - cuts[interval]));
    buttons.forEach((button, i) => {
      const start = Math.max(0, i - .5);
      const span = i === 0 || i === 3 ? .5 : 1;
      const fill = clamp((rail - start) / span) * span * 100;
      button.parentElement.style.setProperty("--segment-fill", fill.toFixed(2) + "%");
      button.toggleAttribute("data-reached", sequenced ? p >= cuts[i] : i <= staticStep);
    });

    const firstCut = cuts.findIndex(boundary => p < boundary);
    const index = sequenced ? (firstCut > 0 ? firstCut - 1 : -1) : staticStep;
    const closed = sequenced && p >= seatPoint;
    let signal = 0;
    let activation = 0;
    const preload = ease(p, .79, .875);
    // The key takes up the clearance first, then pulls the stack tight.
    const tightening = .82 * ease(p, .88, .954) + .18 * ease(p, .943, seatPoint);
    const turn = sequenced ? preload * (1 - tightening) : 0;
    const compression = .88 * ease(p, .904, .968) + .12 * ease(p, .951, seatPoint);
    const contact = sequenced ? ease(p, .90, .962) : 0;
    if (!closed) {
      activationStart = null;
      activationComplete = false;
    } else {
      if (activationStart === null && !activationComplete && !reduce.matches) activationStart = now;
      activation = activationStart === null ? 1 : clamp((now - activationStart) / 360);
      if (activation === 1) {
        activationStart = null;
        activationComplete = true;
      }
      signal = ease(activation, .86, 1);
    }

    show(index, closed && activationComplete);
    if (compact.matches) visual.style.setProperty('--rest', sequenced ? ease(p, .88, 1) : 0);
    const open = sequenced
      ? ease(p, .025, .225) * (1 - compression)
      : index < 0 ? 0 : 1;
    const selected = buttons.map((_, i) => sequenced
      ? ease(p, cuts[i] - .035, cuts[i] + .036) * (1 - ease(p, cuts[i + 1] - .036, cuts[i + 1] + .035))
      : Number(i === index));
    layerKey.dataset.active = index < 0 || closed ? "" : index;
    layerKey.style.setProperty("--layer-open", open.toFixed(3));
    drawing.style.setProperty("--plan-activity", (sequenced ? .31 * open + .15 * contact : 0).toFixed(3));
    drawing.style.setProperty("--plan-span", (10 + 90 * rail / 3).toFixed(2));
    drawing.style.setProperty("--plan-position", (-12 - 71 * rail / 3).toFixed(2));
    const straighten = sequenced ? ease(p, .931, seatPoint) : 0;
    const sweep = sceneScroll ? ease(p, .007, .137) : 0;
    const pose = renderer.draw(width, height, {
      open, selected, turn, signal, panelWidth, compact: compact.matches, hideKey: false, tune, wrench: true, straighten, contact, activation, sweep
    });
    if (!compact.matches && index >= 0 && pose.anchor) {
      const target = clamp(pose.anchor[1] / height, .34, .67);
      const captionCenter = 50 + (target * 100 - 50) * .76;
      storyBox.style.setProperty("--story-center", captionCenter.toFixed(2) + "%");
    } else {
      storyBox.style.removeProperty("--story-center");
    }
    if (activationStart !== null) schedule();
  }

  function schedule() {
    if (!introPhase && !frame) frame = requestAnimationFrame(paint);
  }

  function finishIntro() {
    if (!introPhase) return;
    introPhase = false;
    const restoreFocus = intro.contains(document.activeElement);
    cancelAnimationFrame(introRaf);
    introAnimations.forEach(animation => animation.cancel());
    introAnimations = [];
    intro.hidden = true;
    site.inert = false;
    root.classList.remove('intro-cover');
    for (const variable of ['--arrival-nav', '--arrival-copy', '--arrival-controls']) root.style.removeProperty(variable);
    if (!montada) return;
    scrollTo({ top: 0, behavior: 'instant' });
    fit();
    paint(performance.now());
    if (restoreFocus) title.focus({ preventScroll: true });
  }

  function startIntro() {
    introPhase = true;
    introViewport = { width: innerWidth, height: innerHeight };
    intro.hidden = false;
    site.inert = true;
    root.classList.add('intro-cover');
    scrollTo({ top: 0, behavior: 'instant' });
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

  function choose(stageIndex) {
    if (sceneScroll) {
      scrollTo({ top: Math.ceil(origin + travel * steps[stageIndex]), behavior: 'smooth' });
    } else {
      staticStep = stageIndex;
      localProgress = -1;
    }
    schedule();
  }

  if (renderer) {
    visual.dataset.enhanced = '';
    visual.dataset.rendered = '';
    canvas.hidden = false;
    stepList.hidden = false;
    site.setAttribute('data-machined', '');
  }
  fit();
  paint(performance.now());
  const navigationType = performance.getEntriesByType('navigation')[0]?.type;
  const reload = navigationType === 'reload';
  const mayAnimate = flightRenderer && !reduce.matches && !document.hidden && typeof key.animate === 'function';
  if (mayAnimate && (reload || (!location.hash && navigationType !== 'back_forward'))) {
    history.scrollRestoration = 'manual';
    if (reload && location.hash) history.replaceState(history.state, '', location.href.split('#')[0]);
    startIntro();
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => choose(index), { signal: señal }));

  const resize = () => {
    if (introPhase) finishIntro();
    else { fit(); schedule(); }
  };
  window.addEventListener('resize', () => {
    if (introPhase && introViewport.width === innerWidth && introViewport.height === innerHeight) return;
    resize();
  }, { signal: señal });
  window.addEventListener('scroll', schedule, { passive: true, signal: señal });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && introPhase) finishIntro();
  }, { signal: señal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && introPhase) finishIntro();
  }, { signal: señal });
  reduce.addEventListener('change', () => {
    if (active >= 0) staticStep = active;
    resize();
  }, { signal: señal });
  document.fonts?.ready.then(() => {
    if (montada && !introPhase) { fit(); schedule(); }
  });

  return () => {
    montada = false;
    abort.abort();
    finishIntro();
    cancelAnimationFrame(frame);
  };
}
