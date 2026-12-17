import { CORTES_CINEMATICA, suavizar } from './experimentoScroll';

export function montarCinematica(visual, model, stories, drawing) {
  const panels = [...stories.children];
  const plan = model.querySelector('.cine-plan');
  const instrument = model.querySelector('.cine-instrument');
  const svg = instrument.querySelector('svg');
  const leader = svg.querySelector('path');
  const point = svg.querySelector('circle');
  const figure = instrument.querySelector('b');
  const view = instrument.querySelector('.cine-readout span');
  const percentage = visual.querySelector('.cine-meta b');
  const progressBar = visual.querySelector('.cine-progress i');

  // El renderizador y el plano reciben el mismo progreso y las mismas coordenadas CSS.
  return ({ progreso, etapa, capa, fase }, anchor, width, height) => {
    visual.style.setProperty('--cine-bridge', suavizar((progreso - .84) / .16));
    drawing.style.setProperty('--plan-activity', '.75');
    drawing.style.setProperty('--plan-span', 15 + 75 * progreso);
    drawing.style.setProperty('--plan-position', -15 - 100 * progreso);

    panels.forEach((panel, i) => {
      const entrada = i === 0 ? 1 : suavizar((progreso - CORTES_CINEMATICA[i - 1] + .035) / .07);
      const salida = i === panels.length - 1 ? 0 : suavizar((progreso - CORTES_CINEMATICA[i] + .035) / .07);
      const x = (1 - entrada) * (i % 2 ? 8 : -8);
      panel.style.setProperty('--cine-card-transform', 'translate(' + x + 'px,' + ((1 - entrada) * 100 - salida * 22) + '%) scale(' + (1 - salida * .04) + ')');
      panel.style.setProperty('--cine-card-opacity', 1 - salida);
      panel.style.setProperty('--cine-copy-y', ((1 - entrada) * 12 - salida * 6) + 'px');
      panel.style.setProperty('--cine-copy-alpha', .65 + .35 * entrada);
      // La introducción utiliza los mismos artículos en su estado original.
      if (panel.hidden) panel.hidden = false;
    });

    percentage.textContent = String(Math.round(progreso * 100)).padStart(3, '0') + '%';
    progressBar.style.transform = 'scaleX(' + progreso + ')';
    plan.style.setProperty('--cine-x', (-10 + 20 * progreso + .055 * 90) + 'px');
    plan.style.setProperty('--cine-y', (8 - 20 * progreso + .065 * 75) + 'px');
    plan.style.setProperty('--cine-scan', (17 + 66 * progreso) + '%');
    figure.textContent = 'FIG. 0' + Math.min(4, etapa) + ' / 04';
    view.textContent = capa < 0 ? (etapa === 0 ? 'VISTA GENERAL' : 'ENSAMBLE')
      : fase < .37 ? 'EXTRACCIÓN' : fase < .63 ? 'INSPECCIÓN' : 'RETORNO';

    const [x, y] = anchor ?? [0, 0];
    const visible = capa >= 0 && x > 10 && x < width - 10 && y > 20 && y < height - 10;
    svg.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;

    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    const derecha = x < width * .58;
    const codo = x + (derecha ? 16 : -16);
    const borde = derecha ? width - 8 : 8;
    leader.setAttribute('d', 'M ' + x + ' ' + y + ' L ' + codo + ' ' + (y - 13) + ' H ' + borde);
    point.setAttribute('cx', x);
    point.setAttribute('cy', y);
  };
}
