import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { COPY, type Lang } from '../data/content';
import { ScrollProgressBar } from './MotionPrimitives';
import { Navbar } from './Navbar';
import { HeroSection, type SelectedVehiclePayload } from './HeroSection';
import { ServicesBento } from './ServicesBento';
import { PartsCatalog } from './PartsCatalog';
import { ProcessSection } from './ProcessSection';
import { QuoteBuilder } from './QuoteBuilder';
import { ReviewsAndLocation } from './ReviewsAndLocation';
import { DirectionSwitcher, readDirection, type Direction } from './DirectionSwitcher';
import { DirectionHero } from './DirectionHero';
import { DemoWatermark } from './DemoWatermark';

export const SteelPartsApp: React.FC = () => {
  const [lang, setLang] = useState<Lang>('es');
  const [direction, setDirection] = useState<Direction>('industrial');
  const [selectedVehicle, setSelectedVehicle] =
    useState<SelectedVehiclePayload | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = readDirection(params.get('estilo'));
    if (requested) setDirection(requested);
    try {
      const savedLang = window.localStorage.getItem('steelparts-lang');
      if (savedLang === 'es' || savedLang === 'en') setLang(savedLang);
      const saved = readDirection(window.localStorage.getItem('steelparts-direction'));
      if (!requested && saved) setDirection(saved);
    } catch {
      // Direct links still work when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleChangeLang = (next: Lang) => {
    setLang(next);
    try { window.localStorage.setItem('steelparts-lang', next); } catch { /* Optional preference */ }
  };

  const handleChangeDirection = (next: Direction) => {
    setDirection(next);
    try { window.localStorage.setItem('steelparts-direction', next); } catch { /* Optional preference */ }
    const url = new URL(window.location.href);
    url.searchParams.set('estilo', next);
    url.hash = '';
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={'min-h-screen relative direction-' + direction}>
        <ScrollProgressBar />
        <DemoWatermark lang={lang} />
        <DirectionSwitcher lang={lang} direction={direction} onChange={handleChangeDirection} />
        {direction !== 'industrial' && <div className="offer-strip"><a className="offer-link" href="#cotizar">{COPY[lang].promo.tag} ↗</a></div>}
        <Navbar lang={lang} onToggleLang={handleChangeLang} light={direction === 'despiece'} showOfferBanner={direction === 'industrial'} />
        <main>
          {direction === 'industrial'
            ? <HeroSection lang={lang} onSelectFromFinder={setSelectedVehicle} />
            : <DirectionHero direction={direction} lang={lang} onSelect={setSelectedVehicle} />}
          {direction === 'despiece'
            ? [<PartsCatalog key="catalog" lang={lang} />, <ServicesBento key="services" lang={lang} />]
            : [<ServicesBento key="services" lang={lang} />, <PartsCatalog key="catalog" lang={lang} />]}
          <ProcessSection lang={lang} />
          <QuoteBuilder lang={lang} externalVehicle={selectedVehicle} />
          <ReviewsAndLocation lang={lang} />
        </main>
      </div>
    </MotionConfig>
  );
};
