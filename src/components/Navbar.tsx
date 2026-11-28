import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, WhatsappLogo, Phone } from '@phosphor-icons/react';
import { COPY, BUSINESS, buildWhatsAppUrl, type Lang } from '../data/content';
import { SteelPartsLogo } from './SteelPartsLogo';
import { ActionButton, PRECISION_EASE } from './MotionPrimitives';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  light?: boolean;
  showOfferBanner?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, light = false, showOfferBanner = true }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPromo, setShowPromo] = useState(true);
  const [pastTop, setScrolled] = useState(false);
  const scrolled = light || pastTop;
  const t = COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = [
    { href: '#servicios', label: t.nav.services },
    { href: '#catalogo', label: t.nav.catalog },
    { href: '#proceso', label: t.nav.process },
    { href: '#resenas', label: t.nav.reviews },
    { href: '#ubicacion', label: t.nav.location },
  ];

  const promoWaMessage =
    lang === 'es'
      ? 'Hola SteelParts, vi su promoción de 30% OFF en instalación en su sitio web y quiero cotizar mi vehículo.'
      : 'Hi SteelParts, I saw your 30% OFF installation promo on your website and would like a quote for my vehicle.';

  return (
    <>
      <AnimatePresence>
        {showOfferBanner && showPromo && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: PRECISION_EASE }}
            className="relative z-40 bg-[#111317] text-white border-b border-white/10 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs sm:text-[13px]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="bg-[#C41230] px-2 py-0.5 text-[11px] font-bold tracking-wider uppercase text-white rounded-sm">
                  {t.promo.tag}
                </span>
                <span className="text-[#e2e7ef]">{t.promo.text}</span>
                <a
                  href={buildWhatsAppUrl(promoWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6EC80E] font-semibold underline decoration-[#6EC80E]/60 underline-offset-4 hover:text-[#82E319] transition-colors"
                >
                  {t.promo.cta}
                </a>
              </div>
              <button
                type="button"
                onClick={() => setShowPromo(false)}
                aria-label={lang === 'es' ? 'Cerrar aviso' : 'Dismiss banner'}
                className="p-1 text-[#9aa3b2] hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X weight="bold" className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#dfe3e8] shadow-[0_6px_24px_-12px_rgba(17,19,23,0.14)]'
            : 'bg-[#14171b]/92 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}
          className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
        >
          <a
            href="#inicio"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6EC80E] rounded"
          >
            <SteelPartsLogo
              variant="horizontal"
              theme={scrolled ? 'light' : 'dark'}
              subtitle={lang === 'es' ? 'DIRECCIÓN Y SUSPENSIÓN' : 'STEERING & SUSPENSION'}
            />
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap rounded ${
                    scrolled
                      ? 'text-[#313742] hover:text-[#111317] hover:bg-[#eef1f4]'
                      : 'text-[#d8dee8] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${BUSINESS.officePhoneTel}`}
              className={`hidden xl:inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-mono)] font-medium px-2.5 py-1.5 transition-colors ${
                scrolled
                  ? 'text-[#424955] hover:text-[#111317]'
                  : 'text-[#cfd5df] hover:text-white'
              }`}
            >
              <Phone weight="bold" className="w-3.5 h-3.5 text-[#6EC80E]" />
              {BUSINESS.officePhoneDisplay}
            </a>

            <div
              role="group"
              aria-label={lang === 'es' ? 'Idioma' : 'Language'}
              className={`inline-flex items-center rounded p-0.5 text-xs font-bold border ${
                scrolled
                  ? 'bg-[#f1f3f5] border-[#d6dce3]'
                  : 'bg-white/10 border-white/15'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleLang('es')}
                className={`px-2 py-1 rounded-sm transition-colors cursor-pointer ${
                  lang === 'es'
                    ? 'bg-[#6EC80E] text-[#0c0e10]'
                    : scrolled
                    ? 'text-[#424955] hover:text-[#111317]'
                    : 'text-[#cfd5df] hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2 py-1 rounded-sm transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#6EC80E] text-[#0c0e10]'
                    : scrolled
                    ? 'text-[#424955] hover:text-[#111317]'
                    : 'text-[#cfd5df] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <div className="hidden sm:block">
              <ActionButton href="#cotizar" variant="primary" size="md">
                {t.nav.cta}
              </ActionButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={
                lang === 'es'
                  ? menuOpen
                    ? 'Cerrar menú'
                    : 'Abrir menú'
                  : menuOpen
                  ? 'Close menu'
                  : 'Open menu'
              }
              className={`lg:hidden relative w-10 h-10 rounded flex items-center justify-center border cursor-pointer ${
                scrolled
                  ? 'bg-[#f5f6f7] border-[#d6dce3]'
                  : 'bg-white/10 border-white/15'
              }`}
            >
              <span
                className={`absolute w-5 h-[2px] transition-transform duration-300 ${
                  scrolled ? 'bg-[#111317]' : 'bg-white'
                } ${menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'}`}
              />
              <span
                className={`absolute w-5 h-[2px] bg-[#6EC80E] transition-transform duration-300 ${
                  menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: PRECISION_EASE }}
            className="fixed inset-0 z-50 bg-white lg:hidden flex flex-col justify-between px-6 pt-5 pb-8 overflow-y-auto"
          >
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#e5e8ec]">
                <SteelPartsLogo
                  variant="horizontal"
                  theme="light"
                  subtitle={lang === 'es' ? 'DIRECCIÓN Y SUSPENSIÓN' : 'STEERING & SUSPENSION'}
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={lang === 'es' ? 'Cerrar menú' : 'Close menu'}
                  className="w-10 h-10 rounded border border-[#d6dce3] bg-[#f5f6f7] flex items-center justify-center text-[#111317] cursor-pointer"
                >
                  <X weight="bold" className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col">
                {navItems.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.04 * idx, ease: PRECISION_EASE }}
                    className="font-[family-name:var(--font-display)] text-3xl font-bold italic text-[#111317] hover:text-[#4f9406] py-3.5 border-b border-[#eef0f3]"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-6">
              <ActionButton
                href="#cotizar"
                onClick={() => setMenuOpen(false)}
                variant="primary"
                size="lg"
                className="w-full"
              >
                {t.nav.cta}
              </ActionButton>
              <a
                href={buildWhatsAppUrl(promoWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 bg-[#14171b] text-white text-sm font-semibold"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5 text-[#6EC80E]" />
                WhatsApp {BUSINESS.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
