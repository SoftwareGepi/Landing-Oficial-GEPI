import { useId, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  problemSectionData,
  type ComparisonModeId,
  type ProblemSectionData,
} from '../../data/problemServices';
import { ComparisonToggle } from './components/ComparisonToggle';
import { OperationalArtifact } from './components/OperationalArtifact';
import { PainPointsGrid } from './components/PainPointsGrid';

gsap.registerPlugin(ScrollTrigger, Flip);

const DESKTOP_MOTION_QUERY =
  '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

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
  const sectionRef = useRef<HTMLElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const hasInteractedRef = useRef<boolean>(false);

  const headingId = useId();
  const togglePrefix = useId();
  const panelId = useId();

  const [activeModeId, setActiveModeId] = useState<ComparisonModeId>('before');

  const sectionId = id ?? data.sectionId;
  const activeMode =
    data.modes.find((mode) => mode.id === activeModeId) ?? data.modes[0];
  const activeTabId = `${togglePrefix}-tab-${activeMode.id}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION_QUERY, () => {
        gsap.from('[data-problem-reveal]', {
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

  useGSAP(
    () => {
      if (!hasInteractedRef.current) {
        return;
      }

      const capturedFlipState = flipStateRef.current;
      flipStateRef.current = null;

      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION_QUERY, () => {
        if (capturedFlipState) {
          Flip.from(capturedFlipState, {
            duration: 0.32,
            ease: 'power3.out',
            simple: true,
            clearProps: 'transform',
          });
        }

        gsap.fromTo(
          '[data-artifact-col]',
          { y: 6, opacity: 0.65 },
          {
            y: 0,
            opacity: 1,
            duration: 0.28,
            stagger: 0.04,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      });
    },
    { scope: sectionRef, dependencies: [activeMode.id] },
  );

  const handleSelectMode = (nextModeId: ComparisonModeId) => {
    if (nextModeId === activeModeId) {
      return;
    }

    hasInteractedRef.current = true;

    if (
      typeof window !== 'undefined' &&
      sectionRef.current &&
      window.matchMedia(DESKTOP_MOTION_QUERY).matches
    ) {
      const flipTargets =
        sectionRef.current.querySelectorAll('[data-flip-id]');
      flipStateRef.current =
        flipTargets.length > 0 ? Flip.getState(flipTargets) : null;
    } else {
      flipStateRef.current = null;
    }

    setActiveModeId(nextModeId);
  };

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      aria-labelledby={headingId}
      className={[
        'w-full overflow-x-clip bg-paper py-20 text-ink-primary sm:py-28 lg:py-32',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mx-auto w-full max-w-swiss px-4 sm:px-6 lg:px-8">
        {/* Cabecera editorial + Conmutador mecánico de dos posiciones */}
        <div
          data-problem-reveal=""
          className="grid grid-cols-1 gap-8 border-b border-hairline-light pb-12 lg:grid-cols-12 lg:items-end forced-colors:border-[CanvasText]"
        >
          <div className="min-w-0 lg:col-span-7">
            <h2
              id={headingId}
              className="max-w-[20ch] break-words font-display text-[clamp(2.1rem,4.5vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink-primary"
            >
              {data.heading}
            </h2>
            <p className="mt-5 max-w-[58ch] break-words text-base leading-[1.6] text-ink-secondary sm:text-lg">
              {data.lead}
            </p>
          </div>

          <div className="flex min-w-0 flex-col items-start gap-2 lg:col-span-5 lg:items-end">
            <ComparisonToggle
              modes={data.modes}
              activeModeId={activeMode.id}
              onSelectMode={handleSelectMode}
              ariaLabel={data.comparisonToggleAriaLabel}
              idPrefix={togglePrefix}
              panelId={panelId}
            />
            <span
              aria-live="polite"
              aria-atomic="true"
              className="font-mono text-[11px] text-ink-secondary"
            >
              {activeMode.caption}
            </span>
          </div>
        </div>

        {/* Escenario de 3 módulos en grilla estructural 1px */}
        <div data-problem-reveal="">
          <OperationalArtifact
            mode={activeMode}
            panelId={panelId}
            activeTabId={activeTabId}
            regionLabel={data.artifactRegionLabel}
          />
        </div>

        {/* Grilla tabular suiza de 3 filas horizontales */}
        <div data-problem-reveal="">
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
