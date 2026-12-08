import { useState } from 'react';
import type {
  WebhookInspectorSeed,
  WebhookPayload,
} from '../../../data/problemServices';

export interface WebhookInspectorWidgetProps {
  readonly data: WebhookInspectorSeed;
}

export function WebhookInspectorWidget({
  data,
}: WebhookInspectorWidgetProps) {
  const [runs, setRuns] = useState<number>(data.initialRuns);
  const [payload, setPayload] = useState<WebhookPayload>(data.initialPayload);
  const [statusText, setStatusText] = useState<string>(data.initialStatusText);

  const handleTestWebhook = () => {
    const nextRuns = runs + 1;
    const latency = 112 + Math.floor(Math.random() * 44);
    const invoiceNum = data.baseInvoiceNumber + nextRuns;
    const orderSuffix = data.baseOrderSuffix + nextRuns;
    const timestamp = new Date().toISOString();

    setRuns(nextRuns);
    setPayload({
      event: data.initialPayload.event,
      order_id: `ORD-2026-04${orderSuffix}`,
      erp_invoice: `FC-A-0004-000${invoiceNum}`,
      stock_delta: data.initialPayload.stock_delta,
      whatsapp_notified: data.initialPayload.whatsapp_notified,
      status: data.initialPayload.status,
      latency_ms: latency,
      timestamp,
    });
    setStatusText(`● 200 OK · ${latency}ms · Sincronizado`);
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-hairline-dark bg-carbon-elevated forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-hairline-dark px-4 py-3 forced-colors:border-[CanvasText]">
        <div className="flex min-w-0 flex-wrap items-center gap-2 font-mono text-xs">
          <span className="shrink-0 rounded-xs bg-accent-dark/15 px-1.5 py-0.5 text-[10px] font-semibold text-accent-dark forced-colors:border forced-colors:border-[Highlight] forced-colors:text-[Highlight]">
            {data.method}
          </span>
          <span className="min-w-0 break-all text-ink-on-dark">
            {data.endpointPath}
          </span>
        </div>

        <button
          type="button"
          onClick={handleTestWebhook}
          className="max-w-full rounded-sm border border-accent-dark/60 bg-carbon px-3 py-1 font-mono text-[11px] font-semibold text-accent-dark transition-colors duration-fast ease-mechanical pointer-fine:hover:bg-accent-dark pointer-fine:hover:text-carbon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-dark forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]"
        >
          {data.triggerLabel}
        </button>
      </div>

      <pre className="overflow-x-auto bg-carbon p-4 font-mono text-xs leading-[1.6] tabular-nums text-ink-on-dark forced-colors:bg-[Canvas]">
        <code>{JSON.stringify(payload, null, 2)}</code>
      </pre>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-hairline-dark px-4 py-2.5 font-mono text-[11px] tabular-nums text-ink-on-dark-muted forced-colors:border-[CanvasText]"
      >
        <span className="text-accent-dark forced-colors:text-[Highlight]">
          {statusText}
        </span>
        <span>
          {data.runsLabelPrefix} {runs}
        </span>
      </div>
    </div>
  );
}
