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
import { DemoWatermark, type VisualDirection } from './DemoWatermark';
import { EditorialDirection } from './EditorialDirection';

export const SteelPartsApp: React.FC = () => {
  const [lang, setLang] = useState<Lang>('es');
  const [direction, setDirection] = useState<VisualDirection>('1');
  const [selectedVehicle, setSelectedVehicle] =
    useState<SelectedVehiclePayload | null>(null);

  useEffect(() => {
    const savedLang = window.localStorage.getItem('steelparts-lang');
    if (savedLang === 'es' || savedLang === 'en') {
      setLang(savedLang);
    }

    const params = new URLSearchParams(window.location.search);
    const paramStyle = params.get('estilo');
    if (paramStyle === '1' || paramStyle === '2') {
      setDirection(paramStyle);
      return;
    }

    const savedDir = window.localStorage.getItem('steelparts-direction');
    if (savedDir === '1' || savedDir === '2') {
      setDirection(savedDir);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('steelparts-lang', lang);
  }, [lang]);

  const handleChangeDirection = (next: VisualDirection) => {
    setDirection(next);
    window.localStorage.setItem('steelparts-direction', next);
    const url = new URL(window.location.href);
    url.searchParams.set('estilo', next);
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        <ScrollProgressBar />
        <DemoWatermark
          lang={lang}
          direction={direction}
          onChangeDirection={handleChangeDirection}
        />

        {direction === '1' ? (
          <div className="min-h-screen bg-[#f5f6f7] text-[#111317] relative">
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
        ) : (
          <EditorialDirection lang={lang} onToggleLang={setLang} />
        )}
      </div>
    </MotionConfig>
  );
};
