import { useState } from 'react';
import type {
  ClientPortalSeed,
  PortalFilterId,
} from '../datosProblemaServicios';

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
    <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-nodo forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 forced-colors:border-[CanvasText]">
        <span className="min-w-0 break-words font-mono text-xs font-semibold text-white">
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
                  'rounded-md px-2 py-0.5 transition-colors duration-200 ease-salida',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-senal',
                  isSelected
                    ? 'bg-senal font-semibold text-tablero forced-colors:border forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
                    : 'border border-white/10 text-white/60 pointer-fine:hover:text-white forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]',
                ].join(' ')}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex flex-col items-start gap-3 bg-tablero p-4 forced-colors:bg-[Canvas]">
          <p className="font-mono text-xs text-white/60">
            {data.emptyStateMessage}
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="rounded-md bg-senal px-3 py-1.5 font-mono text-xs font-semibold text-tablero focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-senal forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]"
          >
            {data.resetFilterLabel}
          </button>
        </div>
      ) : (
        <div
          role="region"
          aria-label={data.tableAriaLabel}
          tabIndex={0}
          className="overflow-x-auto bg-tablero focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-senal forced-colors:bg-[Canvas]"
        >
          <table className="w-full min-w-[26rem] border-collapse text-left font-mono text-xs tabular-nums">
            <thead>
              <tr className="border-b border-white/10 text-[11px] text-white/60 forced-colors:border-[CanvasText]">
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
            <tbody className="divide-y divide-white/10 forced-colors:divide-[CanvasText]">
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-2.5 font-semibold text-white">
                    {order.id}
                  </td>
                  <td className="px-4 py-2.5 text-white/60">
                    {order.account}
                  </td>
                  <td className="px-4 py-2.5 text-right text-white">
                    USD {order.amount.toLocaleString('es-AR')}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <span
                      className={[
                        'inline-block rounded-md border px-2 py-0.5 text-[10px] font-semibold',
                        order.status === 'facturado'
                          ? 'border-senal bg-senal/15 text-senal forced-colors:border-[Highlight] forced-colors:text-[Highlight]'
                          : 'border-white/10 bg-nodo text-white forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]',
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
        className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] tabular-nums text-white/60 forced-colors:border-[CanvasText]"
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
