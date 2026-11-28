import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MagnifyingGlass,
  VideoCamera,
  Cpu,
  ShieldCheck,
} from '@phosphor-icons/react';
import { COPY, type Lang } from '../data/content';
import { Reveal, PRECISION_EASE } from './MotionPrimitives';

interface ProcessSectionProps {
  lang: Lang;
}

const STEP_ICONS = [MagnifyingGlass, VideoCamera, Cpu, ShieldCheck];

export const ProcessSection: React.FC<ProcessSectionProps> = ({ lang }) => {
  const t = COPY[lang].process;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="proceso" className="py-20 sm:py-28 px-4 sm:px-6 bg-[#f5f6f7]">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-12 space-y-3 border-l-4 border-[#6EC80E] pl-5">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold italic tracking-tight leading-[1.06] pb-1 text-[#111317]">
            {t.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#424955] leading-relaxed">
            {t.subtext}
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mb-8">
          <div className="rounded-md overflow-hidden border border-[#d6dce3] bg-[#14171b] relative aspect-[16/9] sm:aspect-[21/9]">
            <img
              src="/images/workshop-precision.jpg"
              alt={
                lang === 'es'
                  ? 'Bahía de diagnóstico y reconstrucción de dirección en SteelParts Services'
                  : 'Steering and suspension diagnostic and rebuilding bay at SteelParts Services'
              }
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111317]/90 via-[#111317]/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E] mb-1">
                  {t.steps[activeStep].num} / 04
                </p>
                <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold italic text-white">
                  {t.steps[activeStep].title}
                </p>
              </div>
              <span className="rounded bg-[#111317]/85 border border-[#6EC80E]/50 px-3.5 py-1.5 text-xs font-semibold text-white">
                {lang === 'es'
                  ? 'Evidencia real por WhatsApp en cada servicio'
                  : 'Live WhatsApp photo & video updates'}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            const isSelected = activeStep === index;
            return (
              <Reveal key={step.num} delay={0.05 * index}>
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  className={`w-full h-full text-left rounded-md bg-white border p-6 flex flex-col justify-between gap-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#14171b] shadow-[0_14px_30px_-16px_rgba(17,19,23,0.22)]'
                      : 'border-[#dfe3e8] hover:border-[#adb5c2]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-10 h-10 rounded flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#6EC80E] text-[#0c0e10]'
                          : 'bg-[#f1f4f7] text-[#4f9406]'
                      }`}
                    >
                      <Icon weight="duotone" className="w-5 h-5" />
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#687182]">
                      {step.num}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold italic text-[#111317]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#424955] leading-relaxed">
                      {step.body}
                    </p>
                  </div>

                  <div className="h-[3px] w-full bg-[#e8ecf0] overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: isSelected ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: PRECISION_EASE }}
                      className="h-full bg-[#6EC80E] origin-left"
                    />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
