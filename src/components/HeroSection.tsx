import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, Wrench, MagnifyingGlass } from '@phosphor-icons/react';
import { COPY, type Lang } from '../data/content';
import {
  VEHICLE_DATABASE,
  VEHICLE_YEARS,
  getModelsForMake,
} from '../data/vehicles';
import { ActionButton, PRECISION_EASE } from './MotionPrimitives';

export interface SelectedVehiclePayload {
  make: string;
  model: string;
  year: string;
}

interface HeroSectionProps {
  lang: Lang;
  onSelectFromFinder: (vehicle: SelectedVehiclePayload) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onSelectFromFinder,
}) => {
  const t = COPY[lang].hero;
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);

  const [make, setMake] = useState(VEHICLE_DATABASE[0].make);
  const [model, setModel] = useState(VEHICLE_DATABASE[0].models[0]);
  const [year, setYear] = useState('2019');

  const models = getModelsForMake(make);

  const handleMakeChange = (nextMake: string) => {
    setMake(nextMake);
    const nextModels = getModelsForMake(nextMake);
    setModel(nextModels[0] || '');
  };

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectFromFinder({ make, model, year });
    const el = document.getElementById('cotizar');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const brandNames = VEHICLE_DATABASE.map((v) => v.make);

  return (
    <>
      <section
        id="inicio"
        ref={heroRef}
        className="relative min-h-[calc(100dvh-6.25rem)] flex flex-col justify-between bg-[#14171b] text-white overflow-hidden"
      >
        <motion.div
          style={{ y: bgY }}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src="/images/workshop-precision.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-50 scale-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111317]/95 via-[#111317]/78 to-[#111317]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-[#111317]/50" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-12 sm:pt-16 pb-10 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="overflow-hidden">
                <motion.h1
                  initial={reduce ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, ease: PRECISION_EASE }}
                  className="font-[family-name:var(--font-display)] text-[2.75rem] sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem] font-bold italic uppercase tracking-tight leading-[0.98] pb-1 text-white"
                >
                  {t.headlineTop}
                  <span className="block text-[#6EC80E] mt-1">
                    {t.headlineBottom}
                  </span>
                </motion.h1>
              </div>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: PRECISION_EASE }}
                className="text-base sm:text-lg text-[#dde2ea] leading-relaxed max-w-[52ch]"
              >
                {t.subtext}
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: PRECISION_EASE }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <ActionButton href="#cotizar" variant="primary" size="lg">
                  {t.primaryCta}
                </ActionButton>
                <ActionButton
                  href="#catalogo"
                  variant="outlineLight"
                  size="lg"
                  icon={<Wrench weight="bold" className="w-4 h-4" />}
                >
                  {t.secondaryCta}
                </ActionButton>
              </motion.div>

              <motion.dl
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: PRECISION_EASE }}
                className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/15 max-w-xl"
              >
                {t.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold italic text-[#6EC80E]">
                      {stat.value}
                    </dt>
                    <dd className="text-xs sm:text-[13px] text-[#cfd5df] mt-0.5 leading-snug">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, x: 24, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.16, ease: PRECISION_EASE }}
              className="lg:col-span-5 hidden sm:block"
            >
              <div className="relative rounded-md overflow-hidden border border-white/15 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] bg-[#0f1114]">
                <div className="h-1.5 w-full bg-[#6EC80E]" />
                <img
                  src="/images/hero-eps-rack.jpg"
                  alt={
                    lang === 'es'
                      ? 'Cremallera electrónica EPS remanufacturada SteelParts'
                      : 'SteelParts Remanufactured EPS Steering Rack'
                  }
                  className="w-full aspect-[4/3] object-cover"
                  loading="eager"
                />
                <div className="px-4 py-3 bg-[#14171b] border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">
                    {lang === 'es'
                      ? 'Cremalleras EPS · Hidráulicas · Flechas'
                      : 'EPS Racks · Hydraulic · CV Axles'}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[#6EC80E]">
                    TIJUANA, B.C.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-8">
          <motion.form
            onSubmit={handleFinderSubmit}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: PRECISION_EASE }}
            className="bg-white text-[#111317] rounded-md shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] border-l-4 border-[#6EC80E] p-4 sm:p-5"
          >
            <div className="flex items-center gap-2 mb-3.5">
              <MagnifyingGlass weight="bold" className="w-4 h-4 text-[#4f9406]" />
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#111317]">
                {t.finderTitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-make"
                  className="block text-xs font-semibold text-[#424955] mb-1"
                >
                  {t.finderMake}
                </label>
                <select
                  id="hero-make"
                  value={make}
                  onChange={(e) => handleMakeChange(e.target.value)}
                  className="w-full rounded border border-[#cfd5df] bg-[#f8f9fa] px-3 py-2.5 text-sm font-semibold text-[#111317] focus:outline-none focus:border-[#6EC80E]"
                >
                  {VEHICLE_DATABASE.map((item) => (
                    <option key={item.make} value={item.make}>
                      {item.make}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-4">
                <label
                  htmlFor="hero-model"
                  className="block text-xs font-semibold text-[#424955] mb-1"
                >
                  {t.finderModel}
                </label>
                <select
                  id="hero-model"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full rounded border border-[#cfd5df] bg-[#f8f9fa] px-3 py-2.5 text-sm font-semibold text-[#111317] focus:outline-none focus:border-[#6EC80E]"
                >
                  {models.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label
                  htmlFor="hero-year"
                  className="block text-xs font-semibold text-[#424955] mb-1"
                >
                  {t.finderYear}
                </label>
                <select
                  id="hero-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded border border-[#cfd5df] bg-[#f8f9fa] px-3 py-2.5 text-sm font-semibold text-[#111317] focus:outline-none focus:border-[#6EC80E]"
                >
                  {VEHICLE_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-[#6EC80E] hover:bg-[#7EE216] text-[#0c0e10] font-bold text-sm px-4 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.finderBtn}</span>
                  <ArrowRight weight="bold" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.form>
        </div>

        <div aria-hidden="true" className="h-2 w-full bg-[#6EC80E]" />
      </section>

      <section
        aria-label={lang === 'es' ? 'Marcas que atendemos' : 'Vehicle makes we service'}
        className="bg-white border-b border-[#dfe3e8] py-5 overflow-hidden"
      >
        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="animate-marquee items-center gap-10 pr-10">
            {[...brandNames, ...brandNames].map((brand, i) => (
              <div key={`${brand}-${i}`} className="flex items-center gap-10 shrink-0">
                <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold italic tracking-[0.12em] uppercase text-[#424955] hover:text-[#111317] transition-colors">
                  {brand}
                </span>
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 bg-[#6EC80E] rotate-45"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
