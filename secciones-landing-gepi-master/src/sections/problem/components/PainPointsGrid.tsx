import type {
  PainPointRow,
  ProblemTableHeaders,
} from '../../../data/problemServices';

export interface PainPointsGridProps {
  readonly headers: ProblemTableHeaders;
  readonly items: readonly [PainPointRow, PainPointRow, PainPointRow];
  readonly listAriaLabel: string;
}

export function PainPointsGrid({
  headers,
  items,
  listAriaLabel,
}: PainPointsGridProps) {
  return (
    <div className="mt-16 border-t border-carbon forced-colors:border-[CanvasText]">
      <div
        aria-hidden="true"
        className="hidden border-b border-hairline-light py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary md:grid md:grid-cols-12 md:gap-8 forced-colors:border-[CanvasText]"
      >
        <div className="md:col-span-4">{headers.symptom}</div>
        <div className="md:col-span-5">{headers.friction}</div>
        <div className="md:col-span-3 md:text-right">{headers.impact}</div>
      </div>

      <ul
        aria-label={listAriaLabel}
        className="divide-y divide-hairline-light border-b border-hairline-light forced-colors:divide-[CanvasText] forced-colors:border-[CanvasText]"
      >
        {items.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
          >
            <h3 className="min-w-0 break-words font-display text-xl font-semibold tracking-[-0.02em] text-ink-primary md:col-span-4">
              {item.symptom}
            </h3>
            <p className="min-w-0 max-w-[52ch] break-words text-base leading-[1.58] text-ink-secondary md:col-span-5">
              {item.friction}
            </p>
            <div className="min-w-0 font-mono text-sm font-semibold tabular-nums text-accent-light md:col-span-3 md:text-right forced-colors:text-[Highlight]">
              {item.impactMetric}
              <span className="block text-[11px] font-normal text-ink-secondary">
                {item.impactNote}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
