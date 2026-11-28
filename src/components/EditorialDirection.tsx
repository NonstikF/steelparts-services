import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  WhatsappLogo,
  Star,
  MapPin,
  Clock,
  CreditCard,
  InstagramLogo,
  FacebookLogo,
  MagnifyingGlass,
  BookmarkSimple,
  Trash,
  CarProfile,
  Check,
  Tag,
  WarningCircle,
  X,
  List,
  NavigationArrow,
} from '@phosphor-icons/react';
import {
  COPY,
  BUSINESS,
  PARTS_CATALOG,
  GOOGLE_REVIEWS,
  buildWhatsAppUrl,
  type Lang,
  type PartItem,
} from '../data/content';
import {
  VEHICLE_DATABASE,
  VEHICLE_YEARS,
  POPULAR_PRESETS,
  getModelsForMake,
} from '../data/vehicles';
import { SteelPartsLogo } from './SteelPartsLogo';
import { PRECISION_EASE } from './MotionPrimitives';

interface EditorialDirectionProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
}

interface SavedVehicleCombo {
  id: string;
  make: string;
  model: string;
  year: string;
  serviceIndex: number;
}

const STORAGE_KEY = 'steelparts-saved-vehicles';
const OTHER_VALUE = '__other__';

function isTijuanaShopOpen(): boolean {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Tijuana',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value || '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value || '0');
    const totalMinutes = hour * 60 + minute;

    if (weekday === 'Sun') return false;
    if (weekday === 'Sat') return totalMinutes >= 8 * 60 && totalMinutes < 15 * 60;
    return totalMinutes >= 8 * 60 && totalMinutes < 18 * 60;
  } catch {
    return true;
  }
}

export const EditorialDirection: React.FC<EditorialDirectionProps> = ({
  lang,
  onToggleLang,
}) => {
  const t = COPY[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<'all' | PartItem['category']>('all');
  const [query, setQuery] = useState('');
  const [openNow, setOpenNow] = useState(true);

  // Quote builder state (cascading combos + saved vehicles)
  const [make, setMake] = useState(VEHICLE_DATABASE[0].make);
  const [selectedModel, setSelectedModel] = useState(VEHICLE_DATABASE[0].models[0]);
  const [customModel, setCustomModel] = useState('');
  const [year, setYear] = useState('2019');
  const [serviceIndex, setServiceIndex] = useState(0);
  const [customerTypeIndex, setCustomerTypeIndex] = useState(0);
  const [notes, setNotes] = useState('');
  const [applyPromo, setApplyPromo] = useState(true);
  const [error, setError] = useState('');
  const [savedVehicles, setSavedVehicles] = useState<SavedVehicleCombo[]>([]);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    setOpenNow(isTijuanaShopOpen());
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedVehicleCombo[];
        if (Array.isArray(parsed)) setSavedVehicles(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const heroSlides = [
    {
      num: '01',
      label: lang === 'es' ? 'Cremalleras EPS' : 'EPS Steering Racks',
      caption:
        lang === 'es'
          ? 'Reconstrucción, venta y programación de cremalleras electrónicas e hidráulicas'
          : 'Rebuilding, sales, and calibration of electronic & hydraulic steering racks',
      image: '/images/hero-eps-rack.jpg',
    },
    {
      num: '02',
      label: lang === 'es' ? 'Flechas Homocinéticas' : 'CV Axles',
      caption:
        lang === 'es'
          ? 'Flechas nuevas y reconstruidas con juntas balanceadas y cubrepolvos de neopreno'
          : 'New and rebuilt CV half-shafts with balanced joints and neoprene boots',
      image: '/images/service-cv-axle.jpg',
    },
    {
      num: '03',
      label: lang === 'es' ? 'Bombas & Sellos' : 'Pumps & Seals',
      caption:
        lang === 'es'
          ? 'Bombas de power, hidroboosters, cajas sinfín y kits de retenes por medida'
          : 'Power steering pumps, hydroboost units, worm gears, and rack seal kits',
      image: '/images/service-hydraulics.jpg',
    },
    {
      num: '04',
      label: lang === 'es' ? 'Taller Tijuana' : 'Tijuana Shop',
      caption:
        lang === 'es'
          ? 'Bahías equipadas en Calle 8va #2433, Zona Centro · Diagnóstico con evidencia en video'
          : 'Equipped lift bays in Downtown Tijuana · Transparent video diagnostics',
      image: '/images/workshop-precision.jpg',
    },
  ];

  const modelsForMake = useMemo(() => getModelsForMake(make), [make]);
  const activeModel =
    selectedModel === OTHER_VALUE ? customModel.trim() : selectedModel;
  const selectedService = t.quote.services[serviceIndex] || t.quote.services[0];
  const selectedCustomerType =
    t.quote.customerTypes[customerTypeIndex] || t.quote.customerTypes[0];

  const handleMakeChange = (nextMake: string) => {
    setMake(nextMake);
    const list = getModelsForMake(nextMake);
    setSelectedModel(list[0] || OTHER_VALUE);
    setCustomModel('');
    if (error) setError('');
  };

  const applyCombo = (combo: {
    make: string;
    model: string;
    year: string;
    serviceIndex: number;
  }) => {
    setMake(combo.make);
    const list = getModelsForMake(combo.make);
    if (list.includes(combo.model)) {
      setSelectedModel(combo.model);
      setCustomModel('');
    } else {
      setSelectedModel(OTHER_VALUE);
      setCustomModel(combo.model);
    }
    setYear(combo.year);
    setServiceIndex(combo.serviceIndex);
    setError('');
  };

  const handleSaveCombo = () => {
    if (!activeModel) {
      setError(t.quote.errorRequired);
      return;
    }
    const id = `${make}-${activeModel}-${year}-${serviceIndex}`;
    const item: SavedVehicleCombo = {
      id,
      make,
      model: activeModel,
      year,
      serviceIndex,
    };
    const updated = [item, ...savedVehicles.filter((v) => v.id !== id)].slice(0, 5);
    setSavedVehicles(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

  const handleRemoveSaved = (id: string) => {
    const updated = savedVehicles.filter((v) => v.id !== id);
    setSavedVehicles(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const previewMessage = useMemo(() => {
    const modelDisplay = activeModel || (lang === 'es' ? '[Modelo]' : '[Model]');
    if (lang === 'es') {
      const lines = [
        'Hola SteelParts Services, quiero cotizar mi vehículo:',
        `• Vehículo: ${make} ${modelDisplay} ${year}`,
        `• Servicio / Falla: ${selectedService}`,
        `• Modalidad: ${selectedCustomerType}`,
      ];
      if (notes.trim()) lines.push(`• Detalle: ${notes.trim()}`);
      if (applyPromo)
        lines.push('• Promoción: Mencionando su sitio web (30% OFF en instalación)');
      return lines.join('\n');
    }
    const lines = [
      'Hi SteelParts Services, I would like a quote for my vehicle:',
      `• Vehicle: ${make} ${modelDisplay} ${year}`,
      `• Service / Issue: ${selectedService}`,
      `• Type: ${selectedCustomerType}`,
    ];
    if (notes.trim()) lines.push(`• Notes: ${notes.trim()}`);
    if (applyPromo) lines.push('• Promo: Website visitor (30% OFF installation)');
    return lines.join('\n');
  }, [lang, make, activeModel, year, selectedService, selectedCustomerType, notes, applyPromo]);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModel) {
      setError(t.quote.errorRequired);
      return;
    }
    setError('');
    window.open(buildWhatsAppUrl(previewMessage), '_blank', 'noopener,noreferrer');
  };

  const categories: { key: 'all' | PartItem['category']; label: string }[] = [
    { key: 'all', label: t.catalog.allLabel },
    { key: 'eps', label: t.catalog.categories.eps },
    { key: 'hydraulic', label: t.catalog.categories.hydraulic },
    { key: 'cv-axle', label: t.catalog.categories['cv-axle'] },
    { key: 'pumps', label: t.catalog.categories.pumps },
    { key: 'seals', label: t.catalog.categories.seals },
  ];

  const filteredParts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PARTS_CATALOG.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const localized = item[lang];
      return (
        localized.name.toLowerCase().includes(q) ||
        localized.detail.toLowerCase().includes(q) ||
        item.vehicle.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.years.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query, lang]);

  const serviceImages = [
    '/images/hero-eps-rack.jpg',
    '/images/service-cv-axle.jpg',
    '/images/service-hydraulics.jpg',
    '/images/workshop-precision.jpg',
    '/images/service-hydraulics.jpg',
  ];

  const navLinks = [
    { num: '01', href: '#ed-servicios', label: t.nav.services },
    { num: '02', href: '#ed-catalogo', label: t.nav.catalog },
    { num: '03', href: '#ed-cotizar', label: lang === 'es' ? 'Cotizador' : 'Quote' },
    { num: '04', href: '#ed-ubicacion', label: t.nav.location },
  ];

  const quickWaUrl = buildWhatsAppUrl(
    lang === 'es'
      ? 'Hola SteelParts Services, me comunico desde su sitio web para solicitar una cotización.'
      : 'Hi SteelParts Services, I am reaching out from your website to request a quote.'
  );

  return (
    <div className="min-h-screen bg-[#eceeeb] text-[#111317] font-[family-name:var(--font-grotesk)]">
      {/* Swiss Architectural Header */}
      <header className="sticky top-0 z-40 bg-[#eceeeb] border-b border-[#121417]">
        <div className="max-w-[1440px] mx-auto flex items-stretch justify-between h-16">
          <a
            href="#ed-inicio"
            className="flex items-center px-4 sm:px-6 border-r border-[#121417]/15 shrink-0"
          >
            <SteelPartsLogo
              variant="horizontal"
              theme="light"
              subtitle={lang === 'es' ? 'DIRECCIÓN Y SUSPENSIÓN' : 'STEERING & SUSPENSION'}
            />
          </a>

          <nav
            aria-label={lang === 'es' ? 'Navegación editorial' : 'Editorial navigation'}
            className="hidden lg:flex items-stretch flex-1"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-6 border-r border-[#121417]/15 text-xs font-bold uppercase tracking-[0.12em] text-[#111317] hover:bg-white transition-colors"
              >
                <span className="font-[family-name:var(--font-mono)] text-[#4f9406]">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-stretch shrink-0">
            <div className="flex items-center px-3 border-l border-[#121417]/15 gap-1">
              <button
                type="button"
                onClick={() => onToggleLang('es')}
                className={`px-2 py-1 text-xs font-bold uppercase cursor-pointer ${
                  lang === 'es'
                    ? 'bg-[#121417] text-white'
                    : 'text-[#424955] hover:text-[#121417]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2 py-1 text-xs font-bold uppercase cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#121417] text-white'
                    : 'text-[#424955] hover:text-[#121417]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#ed-cotizar"
              className="hidden sm:inline-flex items-center gap-2 px-6 bg-[#6EC80E] hover:bg-[#7EE216] text-[#0c0e10] font-bold text-xs uppercase tracking-[0.14em] border-l border-[#121417] transition-colors"
            >
              <span>{t.nav.cta}</span>
              <ArrowRight weight="bold" className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={lang === 'es' ? 'Abrir menú' : 'Open menu'}
              className="lg:hidden px-4 border-l border-[#121417]/15 flex items-center justify-center text-[#121417] cursor-pointer"
            >
              <List weight="bold" className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#eceeeb] flex flex-col justify-between p-6 lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#121417]">
                <SteelPartsLogo variant="horizontal" theme="light" />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={lang === 'es' ? 'Cerrar menú' : 'Close menu'}
                  className="p-2 border border-[#121417] bg-white cursor-pointer"
                >
                  <X weight="bold" className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-6 flex flex-col">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 py-4 border-b border-[#121417]/20"
                  >
                    <span className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#4f9406]">
                      {item.num}
                    </span>
                    <span className="font-[family-name:var(--font-condensed)] text-4xl font-extrabold uppercase tracking-tight text-[#121417]">
                      {item.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <a
                href="#ed-cotizar"
                onClick={() => setMenuOpen(false)}
                className="w-full py-3.5 bg-[#6EC80E] text-[#0c0e10] font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 border border-[#121417]"
              >
                {t.nav.cta}
                <ArrowRight weight="bold" className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 50/50 SWISS MOTORSPORT POSTER HERO */}
      <section
        id="ed-inicio"
        className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-[#121417] min-h-[calc(100dvh-4rem)]"
      >
        {/* Left Editorial Poster Column */}
        <div className="lg:col-span-6 bg-white flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#121417]">
          <div className="p-6 sm:p-10 xl:p-14 flex-1 flex flex-col justify-center space-y-6">
            <div className="flex items-center justify-between text-xs font-[family-name:var(--font-mono)] uppercase text-[#424955] border-b border-[#121417]/15 pb-3">
              <span>TIJUANA · CALLE 8VA #2433</span>
              <span className="bg-[#C41230] text-white px-2 py-0.5 font-bold">
                30% OFF INSTALACIÓN
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: PRECISION_EASE }}
              className="font-[family-name:var(--font-condensed)] text-[3.5rem] sm:text-[5rem] xl:text-[6.2rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[#111317]"
            >
              {lang === 'es' ? (
                <>
                  DIRECCIÓN Y
                  <br />
                  SUSPENSIÓN
                  <br />
                  <span className="text-[#4f9406]">SIN RODEOS.</span>
                </>
              ) : (
                <>
                  STEERING &
                  <br />
                  SUSPENSION
                  <br />
                  <span className="text-[#4f9406]">DONE RIGHT.</span>
                </>
              )}
            </motion.h1>

            <p className="text-base sm:text-lg text-[#313742] leading-relaxed max-w-[48ch]">
              {t.hero.subtext}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#ed-cotizar"
                className="inline-flex items-center gap-2.5 bg-[#121417] hover:bg-[#6EC80E] text-white hover:text-[#0c0e10] px-6 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] transition-colors"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight weight="bold" className="w-4 h-4" />
              </a>
              <a
                href={`tel:${BUSINESS.officePhoneTel}`}
                className="inline-flex items-center gap-2.5 bg-[#eceeeb] hover:bg-[#dfe3de] border border-[#121417] text-[#121417] px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.1em] transition-colors"
              >
                <Phone weight="bold" className="w-4 h-4 text-[#4f9406]" />
                <span>{BUSINESS.officePhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Exposed 3-cell Swiss Metric Footer inside Hero */}
          <dl className="grid grid-cols-3 border-t border-[#121417] bg-[#6EC80E] text-[#0c0e10]">
            {t.hero.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-4 sm:p-5 ${idx < 2 ? 'border-r border-[#121417]' : ''}`}
              >
                <dt className="font-[family-name:var(--font-condensed)] text-2xl sm:text-3xl font-extrabold uppercase leading-none">
                  {stat.value}
                </dt>
                <dd className="text-[11px] sm:text-xs font-semibold mt-1 leading-tight">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Interactive Live Showcase Switcher */}
        <div className="lg:col-span-6 bg-[#111317] text-white flex flex-col justify-between min-h-[420px]">
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={heroSlides[activeSlide].num}
                src={heroSlides[activeSlide].image}
                alt={heroSlides[activeSlide].label}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: PRECISION_EASE }}
                className="w-full h-full object-cover min-h-[340px] lg:min-h-[520px]"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-black/30 pointer-events-none" />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#6EC80E] font-bold mb-1">
                  {heroSlides[activeSlide].num} / 04 — {heroSlides[activeSlide].label}
                </p>
                <p className="text-sm sm:text-base text-[#e6ebf2] max-w-md">
                  {heroSlides[activeSlide].caption}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/15 bg-[#14171b]">
            {heroSlides.map((slide, idx) => {
              const active = activeSlide === idx;
              return (
                <button
                  key={slide.num}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`text-left px-4 py-3.5 border-r border-b sm:border-b-0 border-white/15 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6EC80E] text-[#0c0e10]'
                      : 'text-[#cfd5df] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="block font-[family-name:var(--font-mono)] text-[10px] font-bold">
                    {slide.num}
                  </span>
                  <span className="block text-xs font-bold uppercase tracking-wide mt-0.5 truncate">
                    {slide.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 01: SERVICES — INTERACTIVE SPLIT INDEX LIST */}
      <section
        id="ed-servicios"
        className="max-w-[1440px] mx-auto border-b border-[#121417] bg-[#eceeeb]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-10 xl:p-14 border-b lg:border-b-0 lg:border-r border-[#121417]">
            <div className="mb-10">
              <h2 className="font-[family-name:var(--font-condensed)] text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#111317]">
                {t.services.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#313742] mt-4 max-w-[54ch]">
                {t.services.subtext}
              </p>
            </div>

            <div className="border-t border-[#121417]">
              {t.services.cards.map((card, idx) => {
                const isSelected = activeServiceIdx === idx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    className={`w-full text-left py-5 px-4 border-b border-[#121417] transition-colors cursor-pointer ${
                      isSelected ? 'bg-white' : 'hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#4f9406]">
                          0{idx + 1}
                        </span>
                        <h3 className="font-[family-name:var(--font-condensed)] text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111317]">
                          {card.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        weight="bold"
                        className={`w-5 h-5 shrink-0 transition-transform ${
                          isSelected ? 'text-[#4f9406] translate-x-0.5 -translate-y-0.5' : 'text-[#687182]'
                        }`}
                      />
                    </div>

                    {isSelected && (
                      <div className="pl-8 pt-3 space-y-3">
                        <p className="text-sm text-[#313742] leading-relaxed">
                          {card.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {card.highlights.map((h) => (
                            <span
                              key={h}
                              className="inline-flex items-center gap-1.5 bg-[#eceeeb] border border-[#121417]/20 px-2.5 py-1 text-xs font-semibold text-[#111317]"
                            >
                              <Check weight="bold" className="w-3.5 h-3.5 text-[#4f9406]" />
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#14171b] text-white flex flex-col justify-between">
            <div className="relative flex-1 min-h-[320px] overflow-hidden">
              <img
                src={serviceImages[activeServiceIdx]}
                alt={t.services.cards[activeServiceIdx].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 border-t border-white/15 space-y-4">
              <p className="font-[family-name:var(--font-mono)] text-xs text-[#6EC80E] uppercase">
                0{activeServiceIdx + 1} / 05
              </p>
              <p className="font-[family-name:var(--font-condensed)] text-3xl font-bold uppercase leading-tight">
                {t.services.cards[activeServiceIdx].title}
              </p>
              <a
                href="#ed-cotizar"
                className="inline-flex items-center gap-2 bg-[#6EC80E] text-[#0c0e10] px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#7EE216] transition-colors"
              >
                {t.nav.cta}
                <ArrowRight weight="bold" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: TECHNICAL PARTS SPEC-SHEET CATALOG */}
      <section
        id="ed-catalogo"
        className="max-w-[1440px] mx-auto bg-white border-b border-[#121417] p-6 sm:p-10 xl:p-14"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#121417]">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-condensed)] text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#111317]">
              {t.catalog.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#313742] mt-3">
              {t.catalog.subtext}
            </p>
          </div>

          <div className="w-full lg:w-96">
            <label
              htmlFor="ed-catalog-search"
              className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-1.5"
            >
              {t.catalog.searchLabel}
            </label>
            <div className="relative">
              <MagnifyingGlass
                weight="bold"
                className="w-4 h-4 text-[#424955] absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="ed-catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="w-full bg-[#eceeeb] border border-[#121417] pl-10 pr-4 py-2.5 text-sm text-[#111317] placeholder:text-[#5c6575] focus:outline-none focus:bg-white"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 py-5 border-b border-[#121417]/20">
          {categories.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#121417] text-[#6EC80E] border-[#121417]'
                    : 'bg-[#eceeeb] text-[#121417] border-[#121417]/25 hover:border-[#121417]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="divide-y divide-[#121417]/20">
          {filteredParts.map((item) => {
            const localized = item[lang];
            const waMsg =
              lang === 'es'
                ? `Hola SteelParts, quiero cotizar: ${localized.name} (${item.vehicle} ${item.years} · SKU ${item.sku}).`
                : `Hi SteelParts, I would like a quote for: ${localized.name} (${item.vehicle} ${item.years} · SKU ${item.sku}).`;

            return (
              <article
                key={item.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#f6f7f5] px-2 transition-colors"
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={localized.name}
                    className="w-20 h-14 object-cover bg-[#14171b] border border-[#121417]/20 shrink-0"
                    loading="lazy"
                  />
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#111317] md:hidden">
                    {item.sku}
                  </span>
                </div>

                <div className="md:col-span-2 hidden md:block">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold bg-[#eceeeb] border border-[#121417]/20 px-2 py-1 text-[#111317]">
                    {item.sku}
                  </span>
                </div>

                <div className="md:col-span-4 space-y-1">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#4f9406] uppercase">
                    {item.vehicle} · {item.years}
                  </p>
                  <h3 className="font-[family-name:var(--font-condensed)] text-2xl font-bold uppercase tracking-tight text-[#111317] leading-none">
                    {localized.name}
                  </h3>
                  <p className="text-xs text-[#424955] leading-relaxed">
                    {localized.detail}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:flex-col items-start gap-1.5">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      item.condition === 'remanufactured'
                        ? 'bg-[#8E140B] text-white'
                        : item.condition === 'new'
                        ? 'bg-[#6EC80E] text-[#0c0e10]'
                        : 'bg-[#121417] text-white'
                    }`}
                  >
                    {localized.badge}
                  </span>
                  <span className="text-xs text-[#5c6575]">{item.spec}</span>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <a
                    href={buildWhatsAppUrl(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#121417] hover:bg-[#6EC80E] text-white hover:text-[#0c0e10] px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                  >
                    <WhatsappLogo weight="fill" className="w-3.5 h-3.5" />
                    {t.catalog.inquireBtn}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* DARK CARBON WORKSHOP PROCESS BAND + PULL QUOTE */}
      <section className="max-w-[1440px] mx-auto bg-[#111317] text-white border-b border-[#121417]">
        <div className="p-6 sm:p-10 xl:p-14 border-b border-white/15">
          <h2 className="font-[family-name:var(--font-condensed)] text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92]">
            {t.process.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {t.process.steps.map((step) => (
            <div key={step.num} className="p-6 sm:p-8 space-y-4">
              <p className="font-[family-name:var(--font-condensed)] text-6xl font-extrabold text-[#6EC80E] leading-none">
                {step.num}
              </p>
              <h3 className="font-[family-name:var(--font-condensed)] text-2xl font-bold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-[#cfd5df] leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 03: SWISS BLUEPRINT QUOTE BUILDER (WITH CASCADING COMBOS + SAVED VEHICLES) */}
      <section
        id="ed-cotizar"
        className="max-w-[1440px] mx-auto bg-[#eceeeb] border-b border-[#121417] p-6 sm:p-10 xl:p-14"
      >
        <div className="mb-8 max-w-2xl">
          <h2 className="font-[family-name:var(--font-condensed)] text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#111317]">
            {t.quote.headline}
          </h2>
          <p className="text-sm sm:text-base text-[#313742] mt-3">
            {t.quote.subtext}
          </p>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#111317] mr-1">
            {t.quote.presetsLabel}
          </span>
          {POPULAR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyCombo(preset)}
              className="inline-flex items-center gap-1.5 bg-white border border-[#121417]/30 hover:border-[#121417] hover:bg-[#6EC80E] px-3 py-1.5 text-xs font-bold text-[#111317] transition-colors cursor-pointer"
            >
              <CarProfile weight="bold" className="w-3.5 h-3.5" />
              {lang === 'es' ? preset.esLabel : preset.enLabel}
            </button>
          ))}
        </div>

        {savedVehicles.length > 0 && (
          <div className="mb-5 bg-white border border-[#121417] p-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#111317]">
              <BookmarkSimple weight="fill" className="w-3.5 h-3.5 text-[#4f9406]" />
              {t.quote.savedVehiclesTitle}:
            </span>
            {savedVehicles.map((item) => (
              <div
                key={item.id}
                className="inline-flex items-center border border-[#121417] bg-[#eceeeb] text-xs"
              >
                <button
                  type="button"
                  onClick={() => applyCombo(item)}
                  className="px-2.5 py-1 font-bold text-[#111317] hover:bg-[#6EC80E] cursor-pointer"
                >
                  {item.make} {item.model} {item.year}
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveSaved(item.id)}
                  aria-label={lang === 'es' ? 'Eliminar guardado' : 'Remove saved'}
                  className="px-1.5 py-1 border-l border-[#121417] text-[#424955] hover:text-[#C41230] cursor-pointer"
                >
                  <Trash weight="bold" className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#121417] bg-white">
          <form
            onSubmit={handleQuoteSubmit}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#121417]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="ed-make"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-1.5"
                >
                  01 · {t.quote.makeLabel}
                </label>
                <select
                  id="ed-make"
                  value={make}
                  onChange={(e) => handleMakeChange(e.target.value)}
                  className="w-full bg-[#eceeeb] border border-[#121417] px-3 py-2.5 text-sm font-bold text-[#111317] focus:outline-none focus:bg-white"
                >
                  {VEHICLE_DATABASE.map((v) => (
                    <option key={v.make} value={v.make}>
                      {v.make}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="ed-model"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-1.5"
                >
                  02 · {t.quote.modelLabel}
                </label>
                <select
                  id="ed-model"
                  value={selectedModel}
                  onChange={(e) => {
                    setSelectedModel(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full bg-[#eceeeb] border border-[#121417] px-3 py-2.5 text-sm font-bold text-[#111317] focus:outline-none focus:bg-white"
                >
                  {modelsForMake.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                  <option value={OTHER_VALUE}>{t.quote.otherModelOption}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ed-year"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-1.5"
                >
                  03 · {t.quote.yearLabel}
                </label>
                <select
                  id="ed-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full bg-[#eceeeb] border border-[#121417] px-3 py-2.5 text-sm font-bold text-[#111317] focus:outline-none focus:bg-white"
                >
                  {VEHICLE_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {selectedModel === OTHER_VALUE && (
              <div>
                <label
                  htmlFor="ed-custom-model"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-1.5"
                >
                  {t.quote.customModelLabel} *
                </label>
                <input
                  id="ed-custom-model"
                  type="text"
                  value={customModel}
                  onChange={(e) => {
                    setCustomModel(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.quote.customModelPlaceholder}
                  className="w-full bg-[#eceeeb] border border-[#121417] px-3 py-2.5 text-sm text-[#111317] focus:outline-none focus:bg-white"
                />
              </div>
            )}

            {error && (
              <p role="alert" className="flex items-center gap-2 text-xs font-bold text-[#C41230]">
                <WarningCircle weight="fill" className="w-4 h-4" />
                {error}
              </p>
            )}

            <div>
              <label
                htmlFor="ed-service"
                className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-1.5"
              >
                04 · {t.quote.serviceLabel}
              </label>
              <select
                id="ed-service"
                value={serviceIndex}
                onChange={(e) => setServiceIndex(Number(e.target.value))}
                className="w-full bg-[#eceeeb] border border-[#121417] px-3 py-2.5 text-sm font-bold text-[#111317] focus:outline-none focus:bg-white"
              >
                {t.quote.services.map((srv, idx) => (
                  <option key={srv} value={idx}>
                    {srv}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-2">
                05 · {t.quote.customerTypeLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {t.quote.customerTypes.map((label, idx) => {
                  const active = customerTypeIndex === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setCustomerTypeIndex(idx)}
                      className={`text-left px-3.5 py-2.5 border text-xs font-bold uppercase tracking-wide cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#121417] text-[#6EC80E] border-[#121417]'
                          : 'bg-[#eceeeb] text-[#111317] border-[#121417]/25 hover:border-[#121417]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="ed-notes"
                className="block text-xs font-bold uppercase tracking-wider text-[#111317] mb-1.5"
              >
                {t.quote.notesLabel}
              </label>
              <textarea
                id="ed-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.quote.notesPlaceholder}
                className="w-full bg-[#eceeeb] border border-[#121417] px-3 py-2 text-sm text-[#111317] placeholder:text-[#5c6575] focus:outline-none focus:bg-white resize-none"
              />
            </div>

            <label className="flex items-center gap-3 border border-[#C41230] bg-[#fdf2f4] px-4 py-3 cursor-pointer">
              <input
                type="checkbox"
                checked={applyPromo}
                onChange={(e) => setApplyPromo(e.target.checked)}
                className="w-4 h-4 accent-[#121417]"
              />
              <span className="flex items-center gap-2 text-xs font-bold text-[#111317]">
                <Tag weight="fill" className="w-4 h-4 text-[#C41230]" />
                {t.quote.promoReminder}
              </span>
            </label>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#6EC80E] hover:bg-[#7EE216] text-[#0c0e10] border border-[#121417] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <WhatsappLogo weight="fill" className="w-4 h-4" />
                {t.quote.submitCta}
              </button>

              <button
                type="button"
                onClick={handleSaveCombo}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#eceeeb] text-[#111317] border border-[#121417] px-4 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <BookmarkSimple
                  weight={justSaved ? 'fill' : 'regular'}
                  className="w-4 h-4 text-[#4f9406]"
                />
                {justSaved
                  ? lang === 'es'
                    ? 'Guardado'
                    : 'Saved'
                  : t.quote.saveVehicleBtn}
              </button>
            </div>
          </form>

          <div className="lg:col-span-5 bg-[#111317] text-white flex flex-col justify-between">
            <div className="bg-[#6EC80E] text-[#0c0e10] px-6 py-4 flex items-center justify-between border-b border-[#121417]">
              <span className="font-[family-name:var(--font-condensed)] text-xl font-extrabold uppercase tracking-wide">
                {t.quote.previewTitle}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold">
                +52 1 {BUSINESS.whatsappDisplay}
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <pre className="whitespace-pre-wrap font-[family-name:var(--font-mono)] text-xs sm:text-sm text-[#e6ebf2] leading-relaxed border border-white/15 bg-black/35 p-5">
                {previewMessage}
              </pre>

              <div className="border-t border-white/15 pt-5 text-xs text-[#cfd5df] space-y-2">
                <p>✓ {lang === 'es' ? 'Garantía por Escrito en cada servicio' : 'Written Warranty on every job'}</p>
                <p>✓ {lang === 'es' ? 'Evidencia en foto y video durante la reparación' : 'Photo & video proof during repair'}</p>
                <p>✓ {lang === 'es' ? 'Visa, Mastercard, transferencia y efectivo' : 'Visa, Mastercard, transfer & cash'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS + LOCATION */}
      <section className="max-w-[1440px] mx-auto bg-white border-b border-[#121417] p-6 sm:p-10 xl:p-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#121417]">
          <h2 className="font-[family-name:var(--font-condensed)] text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#111317]">
            {t.reviews.headline}
          </h2>
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#eceeeb] border border-[#121417] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#6EC80E] transition-colors"
          >
            <Star weight="fill" className="w-4 h-4 text-[#4f9406]" />
            {BUSINESS.rating} / 5 ({BUSINESS.reviewCount}) · {t.reviews.googleBtn}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-[#121417]/20">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.author}
              className="p-6 border-r border-b border-[#121417]/20 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex gap-0.5 text-[#4f9406]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} weight="fill" className="w-3.5 h-3.5" />
                  ))}
                </div>
                <p className="text-sm text-[#111317] leading-relaxed">
                  {review[lang].quote}
                </p>
              </div>
              <div className="pt-3 border-t border-[#121417]/15">
                <p className="text-xs font-bold uppercase text-[#111317]">
                  {review.author}
                </p>
                <p className="text-[11px] text-[#5c6575]">{review[lang].context}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="ed-ubicacion"
        className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-[#121417] bg-[#eceeeb]"
      >
        <div className="lg:col-span-5 p-6 sm:p-10 space-y-6 border-b lg:border-b-0 lg:border-r border-[#121417]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase">
            <span
              className={`w-2.5 h-2.5 ${openNow ? 'bg-[#6EC80E]' : 'bg-[#C41230]'}`}
            />
            <span>{openNow ? t.location.statusOpen : t.location.statusClosed}</span>
            <span className="text-[#5c6575]">· TIJUANA (PST)</span>
          </div>

          <h2 className="font-[family-name:var(--font-condensed)] text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.94] text-[#111317]">
            {t.location.headline}
          </h2>

          <div className="space-y-4 text-sm border-t border-[#121417]/20 pt-5">
            <p className="flex items-start gap-2.5 font-semibold text-[#111317]">
              <MapPin weight="bold" className="w-4 h-4 text-[#4f9406] shrink-0 mt-1" />
              {BUSINESS.addressFull}
            </p>
            <p className="flex items-center gap-2.5 text-[#313742]">
              <Clock weight="bold" className="w-4 h-4 text-[#4f9406] shrink-0" />
              {t.location.hoursWeek}: {t.location.hoursWeekTime} · {t.location.hoursSat}: {t.location.hoursSatTime}
            </p>
            <p className="flex items-center gap-2.5 text-[#313742]">
              <CreditCard weight="bold" className="w-4 h-4 text-[#4f9406] shrink-0" />
              {t.location.paymentsBody}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#121417] text-white hover:bg-[#6EC80E] hover:text-[#0c0e10] px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <NavigationArrow weight="fill" className="w-4 h-4" />
              {t.location.directionsBtn}
            </a>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-[#121417] text-[#111317] px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#6EC80E] transition-colors"
            >
              <WhatsappLogo weight="fill" className="w-4 h-4 text-[#4f9406]" />
              {BUSINESS.whatsappDisplay}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 min-h-[380px]">
          <iframe
            title="SteelParts Services Tijuana Google Maps"
            src={BUSINESS.googleMapsEmbed}
            className="w-full h-full min-h-[380px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <footer className="bg-[#111317] text-white pt-12 pb-24 px-6">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <SteelPartsLogo variant="stacked" theme="dark" subtitle={t.footer.tagline} />
          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#6EC80E] px-4 py-2 text-xs font-bold uppercase tracking-wider"
            >
              <InstagramLogo weight="bold" className="w-4 h-4 text-[#6EC80E]" />
              @steelparts.services
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#6EC80E] px-4 py-2 text-xs font-bold uppercase tracking-wider"
            >
              <FacebookLogo weight="bold" className="w-4 h-4 text-[#6EC80E]" />
              SteelParts Facebook
            </a>
          </div>
        </div>
      </footer>

      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp SteelParts Services"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 bg-[#6EC80E] hover:bg-[#7EE216] text-[#0c0e10] border border-[#121417] px-4 py-3 font-bold text-xs uppercase tracking-wider shadow-[0_10px_24px_-6px_rgba(0,0,0,0.45)]"
      >
        <WhatsappLogo weight="fill" className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
};
