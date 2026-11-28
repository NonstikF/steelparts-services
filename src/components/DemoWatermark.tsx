import React from 'react';
import type { Lang } from '../data/content';

interface DemoWatermarkProps {
  lang?: Lang;
}

const buildWatermarkUri = (subtitle: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220" viewBox="0 0 340 220">
  <g transform="rotate(-24 170 110)" text-anchor="middle" font-family="sans-serif" fill="#8792a3">
    <text x="170" y="108" font-weight="800" font-size="28" letter-spacing="8" fill-opacity="0.17">DEMO</text>
    <text x="170" y="130" font-weight="600" font-size="10" letter-spacing="3" fill-opacity="0.14">${subtitle}</text>
  </g>
</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

const WATERMARK_ES = buildWatermarkUri('VISTA PREVIA · STEELPARTS');
const WATERMARK_EN = buildWatermarkUri('PREVIEW · STEELPARTS');

export const DemoWatermark: React.FC<DemoWatermarkProps> = ({ lang = 'es' }) => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none select-none"
      style={{
        backgroundImage: lang === 'en' ? WATERMARK_EN : WATERMARK_ES,
        backgroundRepeat: 'repeat',
      }}
    />
  );
};
