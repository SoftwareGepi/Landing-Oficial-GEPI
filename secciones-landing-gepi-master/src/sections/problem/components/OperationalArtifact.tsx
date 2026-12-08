import type { ComparisonModeData } from '../../../data/problemServices';

export interface OperationalArtifactProps {
  readonly mode: ComparisonModeData;
  readonly panelId: string;
  readonly activeTabId: string;
  readonly regionLabel: string;
}

export function OperationalArtifact({
  mode,
  panelId,
  activeTabId,
  regionLabel,
}: OperationalArtifactProps) {
  const isAfter = mode.id === 'after';
  const badgeClasses = isAfter
    ? 'shrink-0 rounded-xs bg-accent-light px-2 py-0.5 font-mono text-[10px] font-semibold text-white forced-colors:border forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
    : 'shrink-0 rounded-xs border border-hairline-light bg-paper px-2 py-0.5 font-mono text-[10px] font-semibold text-ink-secondary forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]';

  const { inventoryModule, flowModule, telemetryModule } = mode;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={activeTabId}
      aria-label={regionLabel}
      tabIndex={0}
      data-problem-artifact=""
      data-mode={mode.id}
      className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-hairline-light bg-hairline-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-light lg:grid-cols-3 forced-colors:border-[CanvasText] forced-colors:bg-[CanvasText]"
    >
      {/* Módulo 1: Inventario / Planillas */}
      <article
        data-artifact-col=""
        className="flex min-w-0 flex-col justify-between bg-white p-6 forced-colors:bg-[Canvas]"
      >
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-hairline-light pb-3 forced-colors:border-[CanvasText]">
            <span className="min-w-0 truncate font-mono text-xs font-semibold text-ink-primary">
              {inventoryModule.headerTitle}
            </span>
            <span data-flip-id="mod1-badge" className={badgeClasses}>
              {inventoryModule.badge}
            </span>
          </div>

          <div className="mt-4 space-y-2.5 font-mono text-xs tabular-nums">
            {inventoryModule.rows.map((row) => {
              const rowBg = row.surface === 'white' ? 'bg-white' : 'bg-paper';
              const rowBorder = row.emphasized
                ? 'border-accent-light/25'
                : 'border-hairline-light';
              const valueColor =
                row.valueTone === 'accent'
                  ? 'font-semibold text-accent-light forced-colors:text-[Highlight]'
                  : row.valueTone === 'primary'
                    ? 'font-semibold text-ink-primary'
                    : 'font-semibold text-ink-secondary';

              return (
                <div
                  key={row.id}
                  className={[
                    'flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-sm border p-2.5 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]',
                    rowBg,
                    rowBorder,
                  ].join(' ')}
                >
                  <span className="min-w-0 break-words text-ink-primary">
                    {row.label}
                  </span>
                  <span className={['break-words', valueColor].join(' ')}>
                    {row.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-5 border-t border-hairline-light pt-3 font-mono text-[11px] text-ink-secondary forced-colors:border-[CanvasText]">
          {inventoryModule.footer}
        </p>
      </article>

      {/* Módulo 2: Aprobaciones / Flujo */}
      <article
        data-artifact-col=""
        className="flex min-w-0 flex-col justify-between bg-white p-6 forced-colors:bg-[Canvas]"
      >
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-hairline-light pb-3 forced-colors:border-[CanvasText]">
            <span className="min-w-0 break-words font-mono text-xs font-semibold text-ink-primary">
              {flowModule.headerTitle}
            </span>
            <span data-flip-id="mod2-badge" className={badgeClasses}>
              {flowModule.badge}
            </span>
          </div>

          <div className="mt-4 space-y-2.5 text-xs">
            {flowModule.cards.map((card) => {
              const cardBg = card.surface === 'white' ? 'bg-white' : 'bg-paper';
              const cardBorder = card.emphasized
                ? 'border-accent-light/25'
                : 'border-hairline-light';

              return (
                <div
                  key={card.id}
                  className={[
                    'min-w-0 rounded-sm border p-2.5 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]',
                    cardBg,
                    cardBorder,
                    card.monoBody ? 'font-mono text-[11px] tabular-nums' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <p
                    className={
                      card.emphasized
                        ? 'break-words font-semibold text-accent-light forced-colors:text-[Highlight]'
                        : card.monoBody
                          ? 'break-words text-ink-secondary'
                          : 'break-words font-mono text-[10px] text-ink-secondary'
                    }
                  >
                    {card.meta}
                  </p>
                  <p
                    className={[
                      'break-words text-ink-primary',
                      card.emphasized ? 'mt-1' : 'mt-0.5',
                    ].join(' ')}
                  >
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-5 border-t border-hairline-light pt-3 font-mono text-[11px] text-ink-secondary forced-colors:border-[CanvasText]">
          {flowModule.footer}
        </p>
      </article>

      {/* Módulo 3: Reporte / Telemetría */}
      <article
        data-artifact-col=""
        className="flex min-w-0 flex-col justify-between bg-white p-6 forced-colors:bg-[Canvas]"
      >
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-hairline-light pb-3 forced-colors:border-[CanvasText]">
            <span className="min-w-0 break-words font-mono text-xs font-semibold text-ink-primary">
              {telemetryModule.headerTitle}
            </span>
            <span data-flip-id="mod3-badge" className={badgeClasses}>
              {telemetryModule.badge}
            </span>
          </div>

          <div className="mt-4 space-y-3 font-mono text-xs tabular-nums">
            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2">
              <span className="text-ink-secondary">
                {telemetryModule.topMetricLabel}
              </span>
              <span
                className={
                  isAfter
                    ? 'font-semibold text-accent-light forced-colors:text-[Highlight]'
                    : 'font-semibold text-ink-primary'
                }
              >
                {telemetryModule.topMetricValue}
              </span>
            </div>

            <div
              className="h-1.5 w-full overflow-hidden rounded-xs bg-hairline-light forced-colors:border forced-colors:border-[CanvasText]"
              aria-hidden="true"
            >
              <div
                className={[
                  'h-full w-full origin-left transition-transform duration-[360ms] ease-mechanical',
                  isAfter
                    ? 'bg-accent-light forced-colors:bg-[Highlight]'
                    : 'bg-ink-secondary forced-colors:bg-[CanvasText]',
                ].join(' ')}
                style={{ transform: `scaleX(${telemetryModule.barScale})` }}
              />
            </div>

            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2 pt-1">
              <span className="text-ink-secondary">
                {telemetryModule.bottomMetricLabel}
              </span>
              <span
                className={
                  isAfter
                    ? 'font-semibold text-accent-light forced-colors:text-[Highlight]'
                    : 'font-semibold text-ink-primary'
                }
              >
                {telemetryModule.bottomMetricValue}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-5 border-t border-hairline-light pt-3 font-mono text-[11px] text-ink-secondary forced-colors:border-[CanvasText]">
          {telemetryModule.footer}
        </p>
      </article>
    </div>
  );
}
