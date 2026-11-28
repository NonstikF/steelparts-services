import { Swatches } from '@phosphor-icons/react';
import type { Lang } from '../data/content';

const directions = [
  { id: 'industrial', label: 'Industrial' },
  { id: 'circuito', label: 'Circuito' },
  { id: 'despiece', label: 'Despiece' },
] as const;

export type Direction = (typeof directions)[number]['id'];

export function readDirection(value: string | null): Direction | null {
  if (value === '1' || value === 'industrial') return 'industrial';
  if (value === '2' || value === 'circuito') return 'circuito';
  return value === 'despiece' ? value : null;
}

export function DirectionSwitcher({ lang, direction, onChange }: {
  lang: Lang;
  direction: Direction;
  onChange: (next: Direction) => void;
}) {
  return (
    <aside className="direction-bar" aria-labelledby="demo-label">
      <div className="direction-inner">
        <span id="demo-label" className="demo-label"><Swatches aria-hidden="true" size={17} />{lang === 'es' ? 'Demostración' : 'Demo'}</span>
        <div role="group" aria-label={lang === 'es' ? 'Dirección visual' : 'Visual direction'}>
          {directions.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={direction === id} onClick={() => onChange(id)}>
              <i aria-hidden="true" className={'swatch-' + id} />{label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
