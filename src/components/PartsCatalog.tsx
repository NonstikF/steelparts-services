import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MagnifyingGlass,
  WhatsappLogo,
  Truck,
  ArrowUpRight,
} from '@phosphor-icons/react';
import {
  COPY,
  PARTS_CATALOG,
  buildWhatsAppUrl,
  type Lang,
  type PartItem,
} from '../data/content';
import { Reveal, PRECISION_EASE } from './MotionPrimitives';

interface PartsCatalogProps {
  lang: Lang;
}

type CategoryKey = 'all' | PartItem['category'];

export const PartsCatalog: React.FC<PartsCatalogProps> = ({ lang }) => {
  const t = COPY[lang].catalog;
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [query, setQuery] = useState('');

  const categories: { key: CategoryKey; label: string }[] = [
    { key: 'all', label: t.allLabel },
    { key: 'eps', label: t.categories.eps },
    { key: 'hydraulic', label: t.categories.hydraulic },
    { key: 'cv-axle', label: t.categories['cv-axle'] },
    { key: 'pumps', label: t.categories.pumps },
    { key: 'seals', label: t.categories.seals },
  ];

  const filteredParts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PARTS_CATALOG.filter((item) => {
      const matchCat =
        activeCategory === 'all' || item.category === activeCategory;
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

  const getPartWaLink = (item: PartItem) => {
    const localized = item[lang];
    const msg =
      lang === 'es'
        ? `Hola SteelParts, quiero cotizar la pieza: ${localized.name} (${item.vehicle} ${item.years} · SKU ${item.sku}). ¿Tienen disponibilidad?`
        : `Hi SteelParts, I would like a quote for: ${localized.name} (${item.vehicle} ${item.years} · SKU ${item.sku}). Is it in stock?`;
    return buildWhatsAppUrl(msg);
  };

  const emptyWaLink = buildWhatsAppUrl(
    lang === 'es'
      ? `Hola SteelParts, busco una refacción para: ${query || 'mi vehículo'}. ¿Me pueden cotizar disponibilidad?`
      : `Hi SteelParts, I am looking for a part for: ${query || 'my vehicle'}. Can you check availability?`
  );

  return (
    <section
      id="catalogo"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-white border-y border-[#dfe3e8]"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-10 space-y-3 border-l-4 border-[#6EC80E] pl-5">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold italic tracking-tight leading-[1.06] pb-1 text-[#111317]">
            {t.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#424955] leading-relaxed">
            {t.subtext}
          </p>
        </Reveal>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div
            role="tablist"
            aria-label={lang === 'es' ? 'Categorías de refacciones' : 'Part categories'}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative px-4 py-2 rounded text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? 'text-white border-[#14171b]'
                      : 'text-[#313742] bg-[#f5f6f7] border-[#dfe3e8] hover:border-[#14171b] hover:text-[#111317]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalog-active-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded bg-[#14171b] border-b-2 border-[#6EC80E]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-96 space-y-1.5">
            <label
              htmlFor="catalog-search"
              className="block text-xs font-semibold text-[#424955]"
            >
              {t.searchLabel}
            </label>
            <div className="relative">
              <MagnifyingGlass
                weight="bold"
                className="w-4 h-4 text-[#687182] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded bg-[#f5f6f7] border border-[#cfd5df] pl-10 pr-4 py-2.5 text-sm text-[#111317] placeholder:text-[#687182] focus:outline-none focus:border-[#6EC80E] focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {filteredParts.length > 0 ? (
            <motion.div
              layout
              className="parts-results grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredParts.map((item) => {
                const localized = item[lang];
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: PRECISION_EASE }}
                    className="bg-[#f8f9fa] border border-[#dfe3e8] hover:border-[#6EC80E] rounded-md overflow-hidden flex flex-col justify-between transition-colors group"
                  >
                    <div className="relative h-48 overflow-hidden bg-[#14171b]">
                      <img
                        src={item.image}
                        alt={localized.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="rounded-sm bg-[#111317]/90 px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-white">
                          {item.sku}
                        </span>
                        <span
                          className={`rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            item.condition === 'remanufactured'
                              ? 'bg-[#8E140B] text-white'
                              : item.condition === 'new'
                              ? 'bg-[#6EC80E] text-[#0c0e10]'
                              : 'bg-white text-[#111317]'
                          }`}
                        >
                          {localized.badge}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-2">
                        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#448105]">
                          {item.vehicle} · {item.years}
                        </p>
                        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold italic text-[#111317] leading-snug">
                          {localized.name}
                        </h3>
                        <p className="text-sm text-[#424955] leading-relaxed">
                          {localized.detail}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#e2e6ec] flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#5c6575]">
                          {item.spec}
                        </span>
                        <a
                          href={getPartWaLink(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded bg-[#14171b] hover:bg-[#6EC80E] text-white hover:text-[#0c0e10] px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap"
                        >
                          <WhatsappLogo weight="fill" className="w-3.5 h-3.5" />
                          <span>{t.inquireBtn}</span>
                          <ArrowUpRight weight="bold" className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-xl mx-auto rounded-md border border-[#dfe3e8] bg-[#f8f9fa] p-8 text-center space-y-4"
            >
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold italic text-[#111317]">
                {t.emptyTitle}
              </h3>
              <p className="text-sm text-[#424955]">{t.emptyBody}</p>
              <a
                href={emptyWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#6EC80E] text-[#0c0e10] px-5 py-2.5 text-sm font-bold hover:bg-[#7EE216] transition-colors"
              >
                <WhatsappLogo weight="fill" className="w-4 h-4" />
                {t.emptyCta}
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-md bg-[#f5f6f7] border-l-4 border-[#6EC80E] border-y border-r border-[#dfe3e8] px-5 py-4 text-sm text-[#1f2329]">
          <div className="flex items-center gap-3 font-medium">
            <Truck weight="duotone" className="w-5 h-5 text-[#4f9406] shrink-0" />
            <span>{t.fleetNote}</span>
          </div>
          <a
            href="#cotizar"
            className="text-[#448105] font-bold hover:text-[#111317] transition-colors whitespace-nowrap"
          >
            {lang === 'es' ? 'Cotizar mayoreo →' : 'Request wholesale quote →'}
          </a>
        </div>
      </div>
    </section>
  );
};
