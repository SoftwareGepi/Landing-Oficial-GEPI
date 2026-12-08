import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  servicesSectionData,
  type ServiceBandData,
  type ServiceBandId,
  type ServicesSectionData,
} from '../../data/problemServices';
import { ClientPortalWidget } from './components/ClientPortalWidget';
import { RbacMatrixWidget } from './components/RbacMatrixWidget';
import { ServiceBand } from './components/ServiceBand';
import { WebhookInspectorWidget } from './components/WebhookInspectorWidget';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_MOTION_QUERY =
  '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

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
  const sectionRef = useRef<HTMLElement>(null);
  const refreshFrameRef = useRef<number | null>(null);
  const hasToggledRef = useRef<boolean>(false);

  const headingId = useId();
  const bandIdPrefix = useId();

  const [activeServiceId, setActiveServiceId] = useState<ServiceBandId | null>(
    data.defaultExpandedId,
  );

  const sectionId = id ?? data.sectionId;

  const scheduleScrollTriggerRefresh = useCallback(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (refreshFrameRef.current !== null) {
      window.cancelAnimationFrame(refreshFrameRef.current);
    }

    refreshFrameRef.current = window.requestAnimationFrame(() => {
      refreshFrameRef.current = null;
      ScrollTrigger.refresh();
    });
  }, []);

  useEffect(() => {
    return () => {
      if (refreshFrameRef.current !== null) {
        window.cancelAnimationFrame(refreshFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasToggledRef.current || typeof window === 'undefined') {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scheduleScrollTriggerRefresh();
    }
  }, [activeServiceId, scheduleScrollTriggerRefresh]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION_QUERY, () => {
        gsap.from('[data-services-reveal]', {
          y: 14,
          opacity: 0,
          duration: 0.48,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const handleToggleBand = (bandId: ServiceBandId) => {
    hasToggledRef.current = true;
    setActiveServiceId((current) => (current === bandId ? null : bandId));
  };

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-labelledby={headingId}
      className={[
        'surface-dark w-full overflow-x-clip border-t border-hairline-dark bg-carbon py-20 text-ink-on-dark sm:py-28 lg:py-32 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mx-auto w-full max-w-swiss px-4 sm:px-6 lg:px-8">
        <div
          data-services-reveal=""
          className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end"
        >
          <h2
            id={headingId}
            className="max-w-[20ch] break-words font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink-on-dark"
          >
            {data.heading}
          </h2>
          <p className="max-w-[44ch] break-words text-base leading-[1.6] text-ink-on-dark-muted">
            {data.lead}
          </p>
        </div>

        {/* 3 Bandas horizontales full-width separadas por 1px */}
        <div
          data-services-reveal=""
          role="region"
          aria-label={data.accordionListAriaLabel}
          className="min-w-0 divide-y divide-hairline-dark border-b border-t border-hairline-dark forced-colors:divide-[CanvasText] forced-colors:border-[CanvasText]"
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
                onHeightSettled={scheduleScrollTriggerRefresh}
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
