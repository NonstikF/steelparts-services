import React from 'react';
import type { Lang } from '../data/content';

interface DemoWatermarkProps {
  lang: Lang;
}

const WATERMARK_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220" viewBox="0 0 340 220">
    <g transform="rotate(-24 170 110)">
      <text x="170" y="108" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="28" letter-spacing="8" fill="#7a8494" fill-opacity="0.11">DEMO</text>
      <text x="170" y="130" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="10" letter-spacing="3" fill="#7a8494" fill-opacity="0.095">VISTA PREVIA · STEELPARTS</text>
    </g>
  </svg>`
);

export const DemoWatermark: React.FC<DemoWatermarkProps> = ({ lang }) => {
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
        role="status"
        aria-label={lang === 'es' ? 'Sitio en modo demostración' : 'Demo preview site'}
        className="fixed bottom-5 left-5 z-40 pointer-events-none select-none inline-flex items-center gap-2 rounded-md bg-[#14171b]/92 border border-[#6EC80E]/60 px-3.5 py-2 text-xs font-bold tracking-wider uppercase text-white shadow-[0_10px_28px_-8px_rgba(0,0,0,0.5)] backdrop-blur-sm"
      >
        <span className="w-2 h-2 rounded-full bg-[#6EC80E]" />
        <span>
          {lang === 'es' ? 'DEMO · Vista previa' : 'DEMO · Preview'}
        </span>
      </div>
    </>
  );
};
