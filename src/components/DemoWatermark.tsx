import React from 'react';
import { Swatches } from '@phosphor-icons/react';
import type { Lang } from '../data/content';

export type VisualDirection = '1' | '2';

interface DemoWatermarkProps {
  lang: Lang;
  direction: VisualDirection;
  onChangeDirection: (next: VisualDirection) => void;
}

const WATERMARK_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220" viewBox="0 0 340 220">
    <g transform="rotate(-24 170 110)">
      <text x="170" y="108" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="28" letter-spacing="8" fill="#7a8494" fill-opacity="0.10">DEMO</text>
      <text x="170" y="130" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="10" letter-spacing="3" fill="#7a8494" fill-opacity="0.085">VISTA PREVIA · STEELPARTS</text>
    </g>
  </svg>`
);

export const DemoWatermark: React.FC<DemoWatermarkProps> = ({
  lang,
  direction,
  onChangeDirection,
}) => {
  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-30 pointer-events-none select-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,${WATERMARK_SVG}")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div
        role="region"
        aria-label={
          lang === 'es'
            ? 'Selector de dirección visual DEMO'
            : 'DEMO visual direction switcher'
        }
        className="fixed bottom-4 left-4 z-40 flex flex-wrap items-center gap-1.5 rounded-md bg-[#111317]/95 border border-white/15 p-1.5 text-xs text-white shadow-[0_14px_34px_-8px_rgba(0,0,0,0.65)] backdrop-blur-md max-w-[calc(100vw-5.5rem)]"
      >
        <span className="inline-flex items-center gap-1.5 px-2 py-1 font-bold uppercase tracking-wider text-[11px] text-[#cfd5df]">
          <Swatches weight="fill" className="w-3.5 h-3.5 text-[#6EC80E]" />
          <span className="hidden sm:inline">DEMO</span>
        </span>

        <div className="inline-flex items-center gap-1" role="group">
          <button
            type="button"
            onClick={() => onChangeDirection('1')}
            aria-pressed={direction === '1'}
            className={`px-2.5 py-1.5 rounded text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              direction === '1'
                ? 'bg-[#6EC80E] text-[#0c0e10]'
                : 'bg-white/10 text-[#cfd5df] hover:bg-white/20 hover:text-white'
            }`}
          >
            {lang === 'es' ? '01 · Industrial' : '01 · Industrial'}
          </button>

          <button
            type="button"
            onClick={() => onChangeDirection('2')}
            aria-pressed={direction === '2'}
            className={`px-2.5 py-1.5 rounded text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              direction === '2'
                ? 'bg-[#6EC80E] text-[#0c0e10]'
                : 'bg-white/10 text-[#cfd5df] hover:bg-white/20 hover:text-white'
            }`}
          >
            {lang === 'es' ? '02 · Editorial' : '02 · Editorial'}
          </button>
        </div>
      </div>
    </>
  );
};
