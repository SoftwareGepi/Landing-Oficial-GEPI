import type { ReactNode } from 'react';
import { Flecha } from '../comoTrabajamos/partes';
import type { ServiceBandData } from '../datosProblemaServicios';

export interface ServiceBandProps {
  readonly band: ServiceBandData;
  readonly isExpanded: boolean;
  readonly triggerId: string;
  readonly panelId: string;
  readonly expandActionLabel: string;
  readonly collapseActionLabel: string;
  readonly onToggle: () => void;
  readonly children: ReactNode;
}

export function ServiceBand({
  band,
  isExpanded,
  triggerId,
  panelId,
  expandActionLabel,
  collapseActionLabel,
  onToggle,
  children,
}: ServiceBandProps) {
  return (
    <div data-service-band="" data-open={String(isExpanded)} className="min-w-0">
      <h3 className="m-0">
        <button
          id={triggerId}
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={onToggle}
          className={[
            'group flex w-full min-w-0 items-center justify-between gap-4 py-7 text-left transition-colors duration-200 ease-salida sm:py-9',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-senal forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]',
          ].join(' ')}
        >
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
            <span className="shrink-0 font-mono text-xs text-senal forced-colors:text-[Highlight]">
              {band.category}
            </span>
            <span className="min-w-0 break-words text-2xl font-medium tracking-[-0.025em] text-white transition-colors duration-200 ease-salida pointer-fine:group-hover:text-senal sm:text-3xl lg:text-4xl forced-colors:text-[CanvasText]">
              {band.title}
            </span>
          </div>

          <span
            aria-hidden="true"
            className={[
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 font-mono text-xl leading-none text-white transition-transform duration-[280ms] ease-salida pointer-fine:group-hover:border-senal pointer-fine:group-hover:text-senal forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]',
              isExpanded ? 'rotate-45' : 'rotate-0',
            ].join(' ')}
          >
            +
          </span>

          <span className="sr-only">
            {isExpanded ? collapseActionLabel : expandActionLabel}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={[
          'grid transition-[grid-template-rows] duration-300 ease-salida',
          isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        ].join(' ')}
      >
        <div
          aria-hidden={!isExpanded}
          inert={!isExpanded}
          className="min-h-0 overflow-hidden"
        >
          <div className="grid min-w-0 grid-cols-1 gap-8 pb-10 pt-2 lg:grid-cols-12 lg:gap-12">
            {/* Izquierda: Alcance + 4 entregables + CTA chamfer */}
            <div className="min-w-0 lg:col-span-5">
              <p className="max-w-[50ch] break-words text-base leading-[1.62] text-white/60">
                {band.summary}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm leading-[1.55] text-white">
                {band.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-senal forced-colors:bg-[Highlight]"
                    />
                    <span className="min-w-0 break-words">{deliverable}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href="#contacto"
                  className="group/c inline-flex min-h-11 max-w-full items-center gap-3 rounded-full bg-white py-3 pl-6 pr-5 font-medium text-tablero transition-colors hover:bg-senal"
                >
                  {band.ctaLabel}
                  <Flecha className="size-4 shrink-0 transition-transform duration-300 ease-salida group-hover/c:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Derecha: Micro-UI Interactiva */}
            <div className="min-w-0 lg:col-span-7">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
