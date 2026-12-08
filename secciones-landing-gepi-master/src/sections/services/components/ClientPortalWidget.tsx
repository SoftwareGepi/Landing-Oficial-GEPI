import { useState } from 'react';
import type {
  ClientPortalSeed,
  PortalFilterId,
} from '../../../data/problemServices';

export interface ClientPortalWidgetProps {
  readonly data: ClientPortalSeed;
}

export function ClientPortalWidget({ data }: ClientPortalWidgetProps) {
  const [activeFilter, setActiveFilter] = useState<PortalFilterId>('all');

  const filteredOrders =
    activeFilter === 'all'
      ? data.orders
      : data.orders.filter((order) => order.status === activeFilter);

  const totalAmount = filteredOrders.reduce(
    (accumulator, order) => accumulator + order.amount,
    0,
  );

  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-hairline-dark bg-carbon-elevated forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-hairline-dark px-4 py-3 forced-colors:border-[CanvasText]">
        <span className="min-w-0 break-words font-mono text-xs font-semibold text-ink-on-dark">
          {data.title}
        </span>

        <div
          role="group"
          aria-label={data.filterAriaLabel}
          className="flex flex-wrap gap-1 font-mono text-[11px]"
        >
          {data.filters.map((filter) => {
            const isSelected = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={[
                  'rounded-xs px-2 py-0.5 transition-colors duration-fast ease-mechanical',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-dark',
                  isSelected
                    ? 'bg-accent-dark font-semibold text-carbon forced-colors:border forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
                    : 'border border-hairline-dark text-ink-on-dark-muted pointer-fine:hover:text-ink-on-dark forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]',
                ].join(' ')}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex flex-col items-start gap-3 bg-carbon p-4 forced-colors:bg-[Canvas]">
          <p className="font-mono text-xs text-ink-on-dark-muted">
            {data.emptyStateMessage}
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="rounded-xs bg-accent-dark px-3 py-1.5 font-mono text-xs font-semibold text-carbon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-dark forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]"
          >
            {data.resetFilterLabel}
          </button>
        </div>
      ) : (
        <div
          role="region"
          aria-label={data.tableAriaLabel}
          tabIndex={0}
          className="overflow-x-auto bg-carbon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-dark forced-colors:bg-[Canvas]"
        >
          <table className="w-full min-w-[26rem] border-collapse text-left font-mono text-xs tabular-nums">
            <thead>
              <tr className="border-b border-hairline-dark text-[11px] text-ink-on-dark-muted forced-colors:border-[CanvasText]">
                <th scope="col" className="px-4 py-2.5 font-medium">
                  {data.headers[0]}
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  {data.headers[1]}
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  {data.headers[2]}
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  {data.headers[3]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline-dark forced-colors:divide-[CanvasText]">
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-2.5 font-semibold text-ink-on-dark">
                    {order.id}
                  </td>
                  <td className="px-4 py-2.5 text-ink-on-dark-muted">
                    {order.account}
                  </td>
                  <td className="px-4 py-2.5 text-right text-ink-on-dark">
                    USD {order.amount.toLocaleString('es-AR')}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <span
                      className={[
                        'inline-block rounded-xs border px-2 py-0.5 text-[10px] font-semibold',
                        order.status === 'facturado'
                          ? 'border-accent-dark bg-accent-dark/15 text-accent-dark forced-colors:border-[Highlight] forced-colors:text-[Highlight]'
                          : 'border-hairline-dark bg-carbon-elevated text-ink-on-dark forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]',
                      ].join(' ')}
                    >
                      {order.label}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-hairline-dark px-4 py-2.5 font-mono text-[11px] tabular-nums text-ink-on-dark-muted forced-colors:border-[CanvasText]"
      >
        <span>
          Mostrando {filteredOrders.length} órdenes · Total: USD{' '}
          {totalAmount.toLocaleString('es-AR')}
        </span>
        <span>{data.referenceNote}</span>
      </div>
    </div>
  );
}
