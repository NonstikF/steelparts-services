import { Swatches } from '@phosphor-icons/react';
import { COPY, type Lang } from '../data/content';

export type Direction = 'industrial' | 'circuito' | 'despiece';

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
  const options = ['circuito', 'despiece'] as const;
  return (
    <div className="direction-bar">
      <div className="direction-inner">
        <span className="demo-label"><Swatches aria-hidden="true" size={16} /> DEMO</span>
        <div role="group" aria-label={lang === 'es' ? 'Dirección visual' : 'Visual direction'}>
          {options.map(option => (
            <button key={option} type="button" aria-pressed={direction === option} onClick={() => onChange(option)}>
              <i aria-hidden="true" className={'swatch-' + option} />{option === 'circuito' ? 'Circuito' : 'Despiece'}
            </button>
          ))}
        </div>
        {direction !== 'industrial' && <a className="offer-link" href="#cotizar">{COPY[lang].promo.tag} ↗</a>}
      </div>
    </div>
  );
}
