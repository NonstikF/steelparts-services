import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import type { Lang } from '../data/content';
import { ScrollProgressBar } from './MotionPrimitives';
import { Navbar } from './Navbar';
import { HeroSection, type SelectedVehiclePayload } from './HeroSection';
import { ServicesBento } from './ServicesBento';
import { PartsCatalog } from './PartsCatalog';
import { ProcessSection } from './ProcessSection';
import { QuoteBuilder } from './QuoteBuilder';
import { ReviewsAndLocation } from './ReviewsAndLocation';
import { DemoWatermark } from './DemoWatermark';

export const SteelPartsApp: React.FC = () => {
  const [lang, setLang] = useState<Lang>('es');
  const [selectedVehicle, setSelectedVehicle] =
    useState<SelectedVehiclePayload | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('steelparts-lang');
    if (saved === 'es' || saved === 'en') {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('steelparts-lang', lang);
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f5f6f7] text-[#111317] relative">
        <ScrollProgressBar />
        <DemoWatermark lang={lang} />
        <Navbar lang={lang} onToggleLang={setLang} />
        <main>
          <HeroSection
            lang={lang}
            onSelectFromFinder={(vehicle) => setSelectedVehicle({ ...vehicle })}
          />
          <ServicesBento lang={lang} />
          <PartsCatalog lang={lang} />
          <ProcessSection lang={lang} />
          <QuoteBuilder lang={lang} externalVehicle={selectedVehicle} />
          <ReviewsAndLocation lang={lang} />
        </main>
      </div>
    </MotionConfig>
  );
};
