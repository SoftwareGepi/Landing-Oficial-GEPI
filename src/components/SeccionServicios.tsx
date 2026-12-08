import { useId, useState } from 'react';
import { Sello } from './Logo';
import {
  servicesSectionData,
  type ServiceBandData,
  type ServiceBandId,
  type ServicesSectionData,
} from './datosProblemaServicios';
import { ClientPortalWidget } from './servicios/ClientPortalWidget';
import { RbacMatrixWidget } from './servicios/RbacMatrixWidget';
import { ServiceBand } from './servicios/ServiceBand';
import { WebhookInspectorWidget } from './servicios/WebhookInspectorWidget';

export interface ServicesSectionProps {
  readonly data?: ServicesSectionData;
  readonly id?: string;
  readonly className?: string;
}

function renderBandPanelSlot(band: ServiceBandData) {
  switch (band.widgetKind) {
    case 'rbac-matrix':
      return <RbacMatrixWidget data={band.widgetData} />;
    case 'webhook-inspector':
      return <WebhookInspectorWidget data={band.widgetData} />;
    case 'client-portal':
      return <ClientPortalWidget data={band.widgetData} />;
  }
}

export function ServicesSection({
  data = servicesSectionData,
  id,
  className = '',
}: ServicesSectionProps) {
  const headingId = useId();
  const bandIdPrefix = useId();

  const [activeServiceId, setActiveServiceId] = useState<ServiceBandId | null>(
    data.defaultExpandedId,
  );

  const sectionId = id ?? data.sectionId;

  const handleToggleBand = (bandId: ServiceBandId) => {
    setActiveServiceId((current) => (current === bandId ? null : bandId));
  };

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className={[
        'tablero-grilla px-5 py-24 text-white sm:px-8 lg:py-32 forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          data-revelar
          className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end"
        >
          <div>
            <Sello texto="Servicios" className="text-white/60 [&_svg]:text-white" />
            <h2 id={headingId} className="max-w-[20ch] text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-medium tracking-[-0.035em] text-balance">
              {data.heading}
            </h2>
          </div>
          <p className="max-w-[44ch] break-words text-base leading-[1.6] text-white/60">
            {data.lead}
          </p>
        </div>

        {/* 3 Bandas horizontales full-width separadas por 1px */}
        <div
          data-revelar
          role="region"
          aria-label={data.accordionListAriaLabel}
          className="min-w-0 divide-y divide-white/10 border-b border-t border-white/10 forced-colors:divide-[CanvasText] forced-colors:border-[CanvasText]"
        >
          {data.bands.map((band) => {
            const isExpanded = activeServiceId === band.id;
            const triggerId = `${bandIdPrefix}-trigger-${band.id}`;
            const panelId = `${bandIdPrefix}-panel-${band.id}`;

            return (
              <ServiceBand
                key={band.id}
                band={band}
                isExpanded={isExpanded}
                triggerId={triggerId}
                panelId={panelId}
                expandActionLabel={data.expandActionLabel}
                collapseActionLabel={data.collapseActionLabel}
                onToggle={() => handleToggleBand(band.id)}
              >
                {renderBandPanelSlot(band)}
              </ServiceBand>
            );
          })}
        </div>
      </div>
    </section>
  );
}
