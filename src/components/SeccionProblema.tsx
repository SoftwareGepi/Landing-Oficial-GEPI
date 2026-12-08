import { useId, useState } from 'react';
import { Sello } from './Logo';
import {
  problemSectionData,
  type ComparisonModeId,
  type ProblemSectionData,
} from './datosProblemaServicios';
import { ComparisonToggle } from './problema/ComparisonToggle';
import { OperationalArtifact } from './problema/OperationalArtifact';
import { PainPointsGrid } from './problema/PainPointsGrid';

export interface ProblemSectionProps {
  readonly data?: ProblemSectionData;
  readonly id?: string;
  readonly className?: string;
}

export function ProblemSection({
  data = problemSectionData,
  id,
  className = '',
}: ProblemSectionProps) {
  const headingId = useId();
  const togglePrefix = useId();
  const panelId = useId();

  const [activeModeId, setActiveModeId] = useState<ComparisonModeId>('before');

  const sectionId = id ?? data.sectionId;
  const activeMode =
    data.modes.find((mode) => mode.id === activeModeId) ?? data.modes[0];
  const activeTabId = `${togglePrefix}-tab-${activeMode.id}`;

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className={[
        'px-5 py-24 sm:px-8 lg:py-32',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Cabecera editorial + Conmutador mecánico de dos posiciones */}
        <div
          data-revelar
          className="grid grid-cols-1 gap-8 border-b border-tinta/12 pb-12 lg:grid-cols-12 lg:items-end forced-colors:border-[CanvasText]"
        >
          <div className="min-w-0 lg:col-span-7">
            <Sello texto="Problema" />
            <h2
              id={headingId}
              className="max-w-[20ch] text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-medium tracking-[-0.035em] text-balance"
            >
              {data.heading}
            </h2>
            <p className="mt-5 max-w-[58ch] break-words text-base leading-[1.6] text-tinta-suave sm:text-lg">
              {data.lead}
            </p>
          </div>

          <div className="flex min-w-0 flex-col items-start gap-2 lg:col-span-5 lg:items-end">
            <ComparisonToggle
              modes={data.modes}
              activeModeId={activeMode.id}
              onSelectMode={setActiveModeId}
              ariaLabel={data.comparisonToggleAriaLabel}
              idPrefix={togglePrefix}
              panelId={panelId}
            />
            <span
              aria-live="polite"
              aria-atomic="true"
              className="font-mono text-[11px] text-tinta-suave"
            >
              {activeMode.caption}
            </span>
          </div>
        </div>

        {/* Escenario de 3 módulos en grilla estructural 1px */}
        <div data-revelar>
          <OperationalArtifact
            mode={activeMode}
            panelId={panelId}
            activeTabId={activeTabId}
            regionLabel={data.artifactRegionLabel}
          />
        </div>

        {/* Grilla tabular suiza de 3 filas horizontales */}
        <div data-revelar>
          <PainPointsGrid
            headers={data.tableHeaders}
            items={data.painPoints}
            listAriaLabel={data.painPointsListAriaLabel}
          />
        </div>
      </div>
    </section>
  );
}
