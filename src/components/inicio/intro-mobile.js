// Keep the original presentation, then seat the complete G in the real navbar logo.
export function montarIntroMobile(raiz) {
  const $ = (selector, container = raiz) => container.querySelector(selector);
  const $$ = (selector, container = raiz) => [...container.querySelectorAll(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (location.hash || reduce.matches || document.hidden ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return () => {};

  const root = document.documentElement;
  const intro = $('#intro');
  const title = $('#hero-title');
  const emblem = $('#intro-emblem', intro);
  const flatLogo = $('.intro-identity', intro);
  const paper = $('.intro-paper', intro);
  const navbar = document.querySelector('.landing-navbar');
  const destination = navbar?.querySelector('.wordmark svg > path:first-child');
  if (!destination || typeof emblem.animate !== 'function') return () => {};

  const abort = new AbortController();
  const { signal } = abort;
  const animations = [];
  const inert = [];
  const scrollRestoration = history.scrollRestoration;
  const viewportWidth = innerWidth;
  let timer;
  let flight;
  let active = true;

  function animate(element, keyframes, duration, delay = 0, easing = 'cubic-bezier(.21,.72,.29,1)') {
    const animation = element.animate(keyframes, { duration, delay, easing, fill: 'both' });
    animations.push(animation);
    return animation;
  }

  function finishIntro() {
    if (!active) return;
    active = false;
    const restoreFocus = intro.contains(document.activeElement) && !location.hash;
    clearTimeout(timer);
    intro.hidden = true;
    flight?.remove();
    destination.style.removeProperty('visibility');
    emblem.style.removeProperty('visibility');
    animations.forEach(animation => animation.cancel());
    inert.forEach(element => { element.inert = false; });
    root.classList.remove('intro-cover');
    history.scrollRestoration = scrollRestoration;
    abort.abort();
    if (restoreFocus && title.isConnected) title.focus({ preventScroll: true });
  }

  function flyToNavbar() {
    if (!active) return;
    const source = emblem.getBoundingClientRect();
    const target = destination.getBoundingClientRect();
    if (!source.width || !target.width) return finishIntro();

    // The navbar path is the finished version of the two original intro pieces.
    // Its SVG bounds account for the actual logo size and navbar position.
    const bounds = destination.getBBox();
    const color = getComputedStyle(destination).fill;
    const namespace = 'http://www.w3.org/2000/svg';
    flight = document.createElementNS(namespace, 'svg');
    flight.setAttribute('class', 'intro-marca-vuelo');
    flight.setAttribute('aria-hidden', 'true');
    flight.setAttribute('viewBox', `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`);
    Object.assign(flight.style, {
      left: `${source.left}px`, top: `${source.top}px`,
      width: `${source.width}px`, height: `${source.height}px`,
      color: getComputedStyle(flatLogo).color
    });
    const shape = destination.cloneNode(true);
    shape.removeAttribute('transform');
    shape.setAttribute('fill', 'currentColor');
    flight.append(shape);
    intro.append(flight);
    emblem.style.visibility = 'hidden';
    destination.style.visibility = 'hidden';

    animate(flatLogo, [{ opacity: 1 }, { opacity: 0 }], 220);
    animate(paper, [{ opacity: 1 }, { opacity: 0 }], 760, 80);
    animate(navbar, [{ opacity: 0 }, { opacity: 1 }], 580, 160);
    animate($('.hero-copy'), [{ opacity: 0 }, { opacity: 1 }], 300, 800);

    const transform = `translate(${target.left - source.left}px, ${target.top - source.top}px) scale(${target.width / source.width}, ${target.height / source.height})`;
    animate(flight, [
      { color: flight.style.color },
      { color: flight.style.color, offset: .72 },
      { color }
    ], 1100, 0, 'linear');
    const movement = animate(flight, [{ transform: 'none' }, { transform }],
      1100, 0, 'cubic-bezier(.55,.04,.19,1)');
    // Swap the coincident SVGs in one rendering turn, without a second visible G.
    movement.finished.then(finishIntro, finishIntro);
  }

  intro.hidden = false;
  // Keep the rest of the page inaccessible until the presentation finishes.
  for (let layer = intro; layer.parentElement !== document.body; layer = layer.parentElement) {
    for (const sibling of layer.parentElement.children) {
      if (sibling === layer || !(sibling instanceof HTMLElement) || sibling.inert) continue;
      sibling.inert = true;
      inert.push(sibling);
    }
  }
  root.classList.add('intro-cover');
  history.scrollRestoration = 'manual';
  scrollTo({ top: 0, behavior: 'instant' });
  intro.focus({ preventScroll: true });

  animate($('#intro-key', intro), [{ opacity: 0 }, { opacity: 1 }], 180, 0, 'linear');
  animate($('#intro-frame', intro), [{ opacity: 0, transform: 'translateX(-36px)' }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'translateX(0)' }], 340, 60, 'cubic-bezier(.55,0,.1,1)');
  animate($('#intro-giro', intro), [{ transform: 'rotate(18deg)' }, { transform: 'rotate(0deg)' }], 320, 400, 'cubic-bezier(.6,0,.15,1)');
  $$('.intro-letra', intro).forEach((letter, i) => {
    animate(letter, [{ opacity: 0, transform: 'translateX(-12px)' }, { opacity: 1, transform: 'translateX(0)' }], 320, 680 + 45 * i, 'cubic-bezier(.16,1,.3,1)');
  });
  $$('#intro-software > path', intro).forEach((letter, i) => {
    animate(letter, [{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], 260, 760 + 16 * i, 'cubic-bezier(.16,1,.3,1)');
  });
  timer = setTimeout(flyToNavbar, 1640);

  window.addEventListener('resize', () => {
    if (innerWidth !== viewportWidth) finishIntro();
  }, { signal });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      finishIntro();
    }
  }, { signal });
  window.addEventListener('hashchange', () => { if (location.hash) finishIntro(); }, { signal });
  document.addEventListener('visibilitychange', () => { if (document.hidden) finishIntro(); }, { signal });
  reduce.addEventListener('change', () => { if (reduce.matches) finishIntro(); }, { signal });
  return finishIntro;
}
