import type { ComparisonModeData } from '../datosProblemaServicios';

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
    ? 'shrink-0 rounded-md bg-senal-oscura px-2 py-0.5 font-mono text-[10px] font-semibold text-white forced-colors:border forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
    : 'shrink-0 rounded-md border border-tinta/12 bg-papel px-2 py-0.5 font-mono text-[10px] font-semibold text-tinta-suave forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]';

  const { inventoryModule, flowModule, telemetryModule } = mode;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={activeTabId}
      aria-label={regionLabel}
      tabIndex={0}
      key={mode.id}
      data-mode={mode.id}
      className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-tinta/12 bg-tinta/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-senal-oscura lg:grid-cols-3 forced-colors:border-[CanvasText] forced-colors:bg-[CanvasText]"
    >
      {/* Módulo 1: Inventario / Planillas */}
      <article
        data-artifact-col=""
        className="flex min-w-0 flex-col justify-between fase-entra bg-white p-6 forced-colors:bg-[Canvas]"
      >
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-tinta/12 pb-3 forced-colors:border-[CanvasText]">
            <span className="min-w-0 truncate font-mono text-xs font-semibold text-tinta">
              {inventoryModule.headerTitle}
            </span>
            <span className={badgeClasses}>
              {inventoryModule.badge}
            </span>
          </div>

          <div className="mt-4 space-y-2.5 font-mono text-xs tabular-nums">
            {inventoryModule.rows.map((row) => {
              const rowBg = row.surface === 'white' ? 'bg-white' : 'bg-papel';
              const rowBorder = row.emphasized
                ? 'border-senal-oscura/25'
                : 'border-tinta/12';
              const valueColor =
                row.valueTone === 'accent'
                  ? 'font-semibold text-senal-oscura forced-colors:text-[Highlight]'
                  : row.valueTone === 'primary'
                    ? 'font-semibold text-tinta'
                    : 'font-semibold text-tinta-suave';

              return (
                <div
                  key={row.id}
                  className={[
                    'flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-lg border p-2.5 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]',
                    rowBg,
                    rowBorder,
                  ].join(' ')}
                >
                  <span className="min-w-0 break-words text-tinta">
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

        <p className="mt-5 border-t border-tinta/12 pt-3 font-mono text-[11px] text-tinta-suave forced-colors:border-[CanvasText]">
          {inventoryModule.footer}
        </p>
      </article>

      {/* Módulo 2: Aprobaciones / Flujo */}
      <article
        data-artifact-col=""
        className="flex min-w-0 flex-col justify-between fase-entra bg-white p-6 forced-colors:bg-[Canvas]"
      >
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-tinta/12 pb-3 forced-colors:border-[CanvasText]">
            <span className="min-w-0 break-words font-mono text-xs font-semibold text-tinta">
              {flowModule.headerTitle}
            </span>
            <span className={badgeClasses}>
              {flowModule.badge}
            </span>
          </div>

          <div className="mt-4 space-y-2.5 text-xs">
            {flowModule.cards.map((card) => {
              const cardBg = card.surface === 'white' ? 'bg-white' : 'bg-papel';
              const cardBorder = card.emphasized
                ? 'border-senal-oscura/25'
                : 'border-tinta/12';

              return (
                <div
                  key={card.id}
                  className={[
                    'min-w-0 rounded-lg border p-2.5 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]',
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
                        ? 'break-words font-semibold text-senal-oscura forced-colors:text-[Highlight]'
                        : card.monoBody
                          ? 'break-words text-tinta-suave'
                          : 'break-words font-mono text-[10px] text-tinta-suave'
                    }
                  >
                    {card.meta}
                  </p>
                  <p
                    className={[
                      'break-words text-tinta',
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

        <p className="mt-5 border-t border-tinta/12 pt-3 font-mono text-[11px] text-tinta-suave forced-colors:border-[CanvasText]">
          {flowModule.footer}
        </p>
      </article>

      {/* Módulo 3: Reporte / Telemetría */}
      <article
        data-artifact-col=""
        className="flex min-w-0 flex-col justify-between fase-entra bg-white p-6 forced-colors:bg-[Canvas]"
      >
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-tinta/12 pb-3 forced-colors:border-[CanvasText]">
            <span className="min-w-0 break-words font-mono text-xs font-semibold text-tinta">
              {telemetryModule.headerTitle}
            </span>
            <span className={badgeClasses}>
              {telemetryModule.badge}
            </span>
          </div>

          <div className="mt-4 space-y-3 font-mono text-xs tabular-nums">
            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2">
              <span className="text-tinta-suave">
                {telemetryModule.topMetricLabel}
              </span>
              <span
                className={
                  isAfter
                    ? 'font-semibold text-senal-oscura forced-colors:text-[Highlight]'
                    : 'font-semibold text-tinta'
                }
              >
                {telemetryModule.topMetricValue}
              </span>
            </div>

            <div
              className="h-1.5 w-full overflow-hidden rounded-md bg-tinta/12 forced-colors:border forced-colors:border-[CanvasText]"
              aria-hidden="true"
            >
              <div
                className={[
                  'h-full w-full origin-left transition-transform duration-[360ms] ease-salida',
                  isAfter
                    ? 'bg-senal-oscura forced-colors:bg-[Highlight]'
                    : 'bg-tinta-suave forced-colors:bg-[CanvasText]',
                ].join(' ')}
                style={{ transform: `scaleX(${telemetryModule.barScale})` }}
              />
            </div>

            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2 pt-1">
              <span className="text-tinta-suave">
                {telemetryModule.bottomMetricLabel}
              </span>
              <span
                className={
                  isAfter
                    ? 'font-semibold text-senal-oscura forced-colors:text-[Highlight]'
                    : 'font-semibold text-tinta'
                }
              >
                {telemetryModule.bottomMetricValue}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-5 border-t border-tinta/12 pt-3 font-mono text-[11px] text-tinta-suave forced-colors:border-[CanvasText]">
          {telemetryModule.footer}
        </p>
      </article>
    </div>
  );
}
