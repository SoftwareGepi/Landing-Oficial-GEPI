import { useRef, type KeyboardEvent } from 'react';
import type {
  ComparisonModeData,
  ComparisonModeId,
} from '../../../data/problemServices';

export interface ComparisonToggleProps {
  readonly modes: readonly [ComparisonModeData, ComparisonModeData];
  readonly activeModeId: ComparisonModeId;
  readonly onSelectMode: (modeId: ComparisonModeId) => void;
  readonly ariaLabel: string;
  readonly idPrefix: string;
  readonly panelId: string;
}

export function ComparisonToggle({
  modes,
  activeModeId,
  onSelectMode,
  ariaLabel,
  idPrefix,
  panelId,
}: ComparisonToggleProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % modes.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + modes.length) % modes.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = modes.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const targetMode = modes[nextIndex];
    if (targetMode) {
      onSelectMode(targetMode.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-grid w-full max-w-sm grid-cols-2 rounded-sm border border-carbon bg-paper-alt p-1 font-mono text-xs forced-colors:border-[CanvasText]"
    >
      {modes.map((mode, index) => {
        const isSelected = mode.id === activeModeId;
        const tabId = `${idPrefix}-tab-${mode.id}`;
        const activeClasses =
          mode.id === 'after'
            ? 'bg-accent-light text-white forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
            : 'bg-carbon text-paper forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]';

        return (
          <button
            key={mode.id}
            ref={(element) => {
              buttonRefs.current[index] = element;
            }}
            id={tabId}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={panelId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelectMode(mode.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              'min-w-0 rounded-[4px] px-3.5 py-2.5 text-center font-semibold transition-colors duration-fast ease-mechanical',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-light',
              isSelected
                ? activeClasses
                : 'bg-transparent text-ink-secondary pointer-fine:hover:text-carbon forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]',
            ].join(' ')}
          >
            <span className="break-words">{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
}
