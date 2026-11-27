import { useRef, type KeyboardEvent } from 'react';
import { periods } from '../../data/metrics';
import type { Period } from '../../types/dashboard';

interface PeriodSelectorProps {
  value: Period;
  onChange: (period: Period) => void;
}

/** Segmented single-choice control (radio group) with arrow-key navigation. */
export function PeriodSelector({ value, onChange }: PeriodSelectorProps) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (index: number) => {
    const next = (index + periods.length) % periods.length;
    const option = periods[next];
    if (!option) return;
    onChange(option.id);
    itemRefs.current[next]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        select(index + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        select(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        select(0);
        break;
      case 'End':
        event.preventDefault();
        select(periods.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div role="radiogroup" aria-label="Time period" className="pill segmented">
      {periods.map((option, index) => (
        <button
          key={option.id}
          ref={(element) => {
            itemRefs.current[index] = element;
          }}
          type="button"
          role="radio"
          aria-checked={option.id === value}
          tabIndex={option.id === value ? 0 : -1}
          className="segmented__item"
          onClick={() => onChange(option.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
