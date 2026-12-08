import { useState, type ReactNode, type TransitionEvent } from 'react';
import type { ServiceBandData } from '../../../data/problemServices';

export interface ServiceBandProps {
  readonly band: ServiceBandData;
  readonly isExpanded: boolean;
  readonly triggerId: string;
  readonly panelId: string;
  readonly expandActionLabel: string;
  readonly collapseActionLabel: string;
  readonly onToggle: () => void;
  readonly onHeightSettled: () => void;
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
  onHeightSettled,
  children,
}: ServiceBandProps) {
  const [ctaTriggered, setCtaTriggered] = useState<boolean>(false);

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (
      event.target === event.currentTarget &&
      event.propertyName === 'grid-template-rows'
    ) {
      onHeightSettled();
    }
  };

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
            'group flex w-full min-w-0 items-center justify-between gap-4 py-7 text-left transition-colors duration-fast ease-mechanical sm:py-9',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-dark forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]',
          ].join(' ')}
        >
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
            <span className="shrink-0 font-mono text-xs text-accent-dark forced-colors:text-[Highlight]">
              {band.category}
            </span>
            <span className="min-w-0 break-words font-display text-2xl font-bold tracking-[-0.025em] text-ink-on-dark transition-colors duration-fast ease-mechanical pointer-fine:group-hover:text-accent-dark sm:text-3xl lg:text-4xl forced-colors:text-[CanvasText]">
              {band.title}
            </span>
          </div>

          <span
            aria-hidden="true"
            className={[
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-hairline-dark font-mono text-xl leading-none text-ink-on-dark transition-transform duration-[280ms] ease-mechanical pointer-fine:group-hover:border-accent-dark pointer-fine:group-hover:text-accent-dark forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]',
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
        onTransitionEnd={handleTransitionEnd}
        className={[
          'grid transition-[grid-template-rows] duration-accordion ease-mechanical',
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
              <p className="max-w-[50ch] break-words text-base leading-[1.62] text-ink-on-dark-muted">
                {band.summary}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm leading-[1.55] text-ink-on-dark">
                {band.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent-dark forced-colors:bg-[Highlight]"
                    />
                    <span className="min-w-0 break-words">{deliverable}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <span className="inline-flex max-w-full rounded-none has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-accent-dark">
                  <button
                    type="button"
                    onClick={() => setCtaTriggered(true)}
                    className="gepi-bevel-45 inline-flex min-h-[44px] max-w-full items-center gap-2 bg-accent-dark px-5 py-2.5 text-left font-mono text-xs font-semibold text-carbon transition-colors duration-fast ease-mechanical pointer-fine:hover:bg-white focus-visible:outline-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]"
                  >
                    <span className="break-words">{band.ctaLabel}</span>
                    <span aria-hidden="true" className="shrink-0">
                      →
                    </span>
                  </button>
                </span>

                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="mt-2.5 min-h-[1.25rem] font-mono text-[11px] text-accent-dark forced-colors:text-[Highlight]"
                >
                  {ctaTriggered ? band.ctaFeedback : ''}
                </p>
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
