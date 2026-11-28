import React from 'react';
import {
  CheckCircle,
  Wrench,
  Package,
  Gauge,
  ArrowUpRight,
} from '@phosphor-icons/react';
import { COPY, type Lang } from '../data/content';
import { Reveal } from './MotionPrimitives';

interface ServicesBentoProps {
  lang: Lang;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({ lang }) => {
  const t = COPY[lang].services;
  const [epsCard, cvCard, hydCard, suspCard, b2bCard] = t.cards;

  return (
    <section id="servicios" className="py-20 sm:py-28 px-4 sm:px-6 bg-[#f5f6f7] bg-light-grid">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-12 space-y-3 border-l-4 border-[#6EC80E] pl-5">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold italic tracking-tight leading-[1.06] pb-1 text-[#111317]">
            {t.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#424955] leading-relaxed">
            {t.subtext}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal delay={0.04} className="lg:col-span-7">
            <article className="h-full bg-white border border-[#dfe3e8] rounded-md overflow-hidden shadow-[0_10px_30px_-18px_rgba(17,19,23,0.16)] flex flex-col justify-between group">
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#14171b]">
                <img
                  src={epsCard.image}
                  alt={epsCard.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute bottom-0 inset-x-0 h-1 bg-[#6EC80E]" />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold italic text-[#111317] leading-tight">
                  {epsCard.title}
                </h3>
                <p className="text-sm sm:text-base text-[#424955] leading-relaxed">
                  {epsCard.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#e8ecf0]">
                  {epsCard.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#1f2329]"
                    >
                      <CheckCircle
                        weight="fill"
                        className="w-4 h-4 text-[#559e07] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <article className="h-full bg-white border border-[#dfe3e8] rounded-md overflow-hidden shadow-[0_10px_30px_-18px_rgba(17,19,23,0.16)] flex flex-col justify-between group">
              <div className="relative h-64 sm:h-72 overflow-hidden bg-[#14171b]">
                <img
                  src={cvCard.image}
                  alt={cvCard.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold italic text-[#111317]">
                  {cvCard.title}
                </h3>
                <p className="text-sm sm:text-base text-[#424955] leading-relaxed">
                  {cvCard.description}
                </p>
                <ul className="space-y-2 pt-4 border-t border-[#e8ecf0]">
                  {cvCard.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium text-[#1f2329]"
                    >
                      <CheckCircle
                        weight="fill"
                        className="w-4 h-4 text-[#559e07] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5">
            <article className="h-full bg-white border border-[#dfe3e8] rounded-md overflow-hidden shadow-[0_10px_30px_-18px_rgba(17,19,23,0.16)] grid grid-cols-1 sm:grid-cols-12 group">
              <div className="sm:col-span-5 relative min-h-[200px] overflow-hidden bg-[#14171b]">
                <img
                  src={hydCard.image}
                  alt={hydCard.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <Gauge weight="duotone" className="w-6 h-6 text-[#559e07]" />
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold italic text-[#111317]">
                    {hydCard.title}
                  </h3>
                  <p className="text-sm text-[#424955] leading-relaxed">
                    {hydCard.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hydCard.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#f1f4f7] border border-[#dfe3e8] px-2.5 py-1 text-xs font-semibold text-[#1f2329]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.18} className="lg:col-span-3">
            <article className="h-full bg-white border border-[#dfe3e8] rounded-md p-6 shadow-[0_10px_30px_-18px_rgba(17,19,23,0.16)] flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded bg-[#eef7e3] border border-[#c8e8a4] flex items-center justify-center text-[#4f9406]">
                  <Wrench weight="duotone" className="w-6 h-6" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold italic text-[#111317]">
                  {suspCard.title}
                </h3>
                <p className="text-sm text-[#424955] leading-relaxed">
                  {suspCard.description}
                </p>
              </div>
              <ul className="space-y-2 pt-3 border-t border-[#e8ecf0]">
                {suspCard.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-semibold text-[#1f2329]"
                  >
                    <CheckCircle
                      weight="fill"
                      className="w-3.5 h-3.5 text-[#559e07] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.22} className="lg:col-span-4">
            <article className="h-full bg-[#14171b] text-white border-t-4 border-[#6EC80E] rounded-md p-6 shadow-[0_14px_34px_-16px_rgba(17,19,23,0.45)] flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded bg-white/10 flex items-center justify-center text-[#6EC80E]">
                    <Package weight="duotone" className="w-6 h-6" />
                  </div>
                  <a
                    href="#cotizar"
                    aria-label={b2bCard.title}
                    className="w-9 h-9 rounded bg-white/10 hover:bg-[#6EC80E] hover:text-[#0c0e10] text-white flex items-center justify-center transition-colors"
                  >
                    <ArrowUpRight weight="bold" className="w-4 h-4" />
                  </a>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold italic text-white">
                  {b2bCard.title}
                </h3>
                <p className="text-sm text-[#cfd5df] leading-relaxed">
                  {b2bCard.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {b2bCard.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded bg-white/10 border border-white/15 px-2.5 py-1 text-xs font-medium text-[#d8f8b4]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
