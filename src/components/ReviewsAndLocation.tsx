import React, { useEffect, useState } from 'react';
import {
  Star,
  MapPin,
  Phone,
  WhatsappLogo,
  EnvelopeSimple,
  Clock,
  CreditCard,
  InstagramLogo,
  FacebookLogo,
  ArrowUpRight,
  NavigationArrow,
} from '@phosphor-icons/react';
import {
  COPY,
  BUSINESS,
  GOOGLE_REVIEWS,
  buildWhatsAppUrl,
  type Lang,
} from '../data/content';
import { Reveal, ActionButton } from './MotionPrimitives';
import { SteelPartsLogo } from './SteelPartsLogo';

interface ReviewsAndLocationProps {
  lang: Lang;
}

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
    if (weekday === 'Sat') {
      return totalMinutes >= 8 * 60 && totalMinutes < 15 * 60;
    }
    return totalMinutes >= 8 * 60 && totalMinutes < 18 * 60;
  } catch {
    return true;
  }
}

export const ReviewsAndLocation: React.FC<ReviewsAndLocationProps> = ({ lang }) => {
  const tReviews = COPY[lang].reviews;
  const tLoc = COPY[lang].location;
  const tFooter = COPY[lang].footer;
  const [openNow, setOpenNow] = useState(true);

  useEffect(() => {
    setOpenNow(isTijuanaShopOpen());
  }, []);

  const quickWaUrl = buildWhatsAppUrl(
    lang === 'es'
      ? 'Hola SteelParts Services, me comunico desde su sitio web para solicitar una cotización.'
      : 'Hi SteelParts Services, I am reaching out from your website to request a quote.'
  );

  return (
    <>
      <section id="resenas" className="py-20 sm:py-28 px-4 sm:px-6 bg-[#f5f6f7]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal className="max-w-2xl space-y-3 border-l-4 border-[#6EC80E] pl-5">
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold italic tracking-tight leading-[1.06] pb-1 text-[#111317]">
                {tReviews.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#424955] leading-relaxed">
                {tReviews.subtext}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-md bg-white border border-[#cfd5df] hover:border-[#14171b] px-4 py-3 transition-colors"
              >
                <div className="flex items-center gap-0.5 text-[#559e07]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} weight="fill" className="w-4 h-4" />
                  ))}
                </div>
                <span className="text-sm font-bold text-[#111317]">
                  {BUSINESS.rating} / 5
                </span>
                <span className="text-xs font-medium text-[#5c6575] hidden sm:inline">
                  {tReviews.googleBtn}
                </span>
                <ArrowUpRight weight="bold" className="w-4 h-4 text-[#111317]" />
              </a>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.map((review, idx) => {
              const localized = review[lang];
              return (
                <Reveal key={review.author} delay={0.04 * idx}>
                  <article className="h-full rounded-md bg-white border border-[#dfe3e8] p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_-16px_rgba(17,19,23,0.12)]">
                    <div className="space-y-4">
                      <div className="flex items-center gap-1 text-[#559e07]">
                        {Array.from({ length: review.rating }).map((_, s) => (
                          <Star key={s} weight="fill" className="w-4 h-4" />
                        ))}
                      </div>
                      <p className="text-sm sm:text-[15px] text-[#1f2329] leading-relaxed line-clamp-4">
                        {localized.quote}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#e8ecf0]">
                      <p className="text-sm font-bold text-[#111317]">{review.author}</p>
                      <p className="text-xs text-[#687182] mt-0.5">
                        {localized.context}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="ubicacion"
        className="py-20 sm:py-28 px-4 sm:px-6 bg-white border-t border-[#dfe3e8]"
      >
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-12 space-y-3 border-l-4 border-[#6EC80E] pl-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#313742]">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  openNow ? 'bg-[#6EC80E]' : 'bg-[#C41230]'
                }`}
              />
              <span>{openNow ? tLoc.statusOpen : tLoc.statusClosed}</span>
              <span className="text-[#687182]">· Tijuana (PST)</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-bold italic tracking-tight leading-[1.06] pb-1 text-[#111317]">
              {tLoc.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#424955] leading-relaxed">
              {tLoc.subtext}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal delay={0.05} className="lg:col-span-5">
              <div className="h-full rounded-md bg-[#f8f9fa] border border-[#dfe3e8] p-6 sm:p-8 flex flex-col justify-between gap-7">
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded bg-[#eef7e3] border border-[#c8e8a4] flex items-center justify-center text-[#4f9406] shrink-0">
                      <MapPin weight="duotone" className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#687182] mb-1">
                        {tLoc.addressTitle}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold text-[#111317]">
                        {BUSINESS.addressFull}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded bg-white border border-[#dfe3e8] flex items-center justify-center text-[#4f9406] shrink-0">
                      <Clock weight="duotone" className="w-5 h-5" />
                    </span>
                    <div className="w-full">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#687182] mb-2">
                        {tLoc.hoursTitle}
                      </h3>
                      <dl className="space-y-1.5 text-sm">
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#424955]">{tLoc.hoursWeek}</dt>
                          <dd className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#111317]">
                            {tLoc.hoursWeekTime}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#424955]">{tLoc.hoursSat}</dt>
                          <dd className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#111317]">
                            {tLoc.hoursSatTime}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#687182]">{tLoc.hoursSun}</dt>
                          <dd className="font-[family-name:var(--font-mono)] text-xs text-[#687182]">
                            {tLoc.hoursSunTime}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded bg-white border border-[#dfe3e8] flex items-center justify-center text-[#4f9406] shrink-0">
                      <Phone weight="duotone" className="w-5 h-5" />
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#687182]">
                        {tLoc.contactTitle}
                      </h3>
                      <div className="flex flex-col gap-1.5 text-sm">
                        <a
                          href={quickWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[#111317] hover:text-[#4f9406] transition-colors font-bold"
                        >
                          <WhatsappLogo weight="fill" className="w-4 h-4 text-[#559e07]" />
                          WhatsApp: {BUSINESS.whatsappDisplay}
                        </a>
                        <a
                          href={`tel:${BUSINESS.officePhoneTel}`}
                          className="inline-flex items-center gap-2 text-[#313742] hover:text-[#111317] transition-colors font-medium"
                        >
                          <Phone weight="regular" className="w-4 h-4 text-[#687182]" />
                          {tLoc.callBtn}: {BUSINESS.officePhoneDisplay}
                        </a>
                        <a
                          href={`mailto:${BUSINESS.email}`}
                          className="inline-flex items-center gap-2 text-[#424955] hover:text-[#111317] transition-colors break-all"
                        >
                          <EnvelopeSimple weight="regular" className="w-4 h-4 text-[#687182]" />
                          {BUSINESS.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pt-4 border-t border-[#e2e6ec]">
                    <CreditCard weight="duotone" className="w-5 h-5 text-[#4f9406] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#687182] mb-1">
                        {tLoc.paymentsTitle}
                      </p>
                      <p className="text-xs sm:text-sm text-[#424955]">
                        {tLoc.paymentsBody}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <ActionButton
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="dark"
                    size="md"
                    icon={<NavigationArrow weight="fill" className="w-4 h-4 text-[#6EC80E]" />}
                  >
                    {tLoc.directionsBtn}
                  </ActionButton>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="h-full min-h-[380px] lg:min-h-[520px] rounded-md overflow-hidden border border-[#dfe3e8] shadow-[0_12px_32px_-16px_rgba(17,19,23,0.16)]">
                <iframe
                  title="SteelParts Services Tijuana Google Maps"
                  src={BUSINESS.googleMapsEmbed}
                  className="w-full h-full min-h-[380px] lg:min-h-[520px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="bg-[#14171b] text-white border-t-4 border-[#6EC80E] pt-14 pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3">
            <SteelPartsLogo variant="stacked" theme="dark" subtitle={tFooter.tagline} />
            <p className="text-xs text-[#9aa3b2]">{tFooter.bilingualNote}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-white/10 border border-white/15 hover:border-[#6EC80E] px-4 py-2.5 text-sm font-medium text-white transition-colors"
            >
              <InstagramLogo weight="duotone" className="w-4 h-4 text-[#6EC80E]" />
              @steelparts.services
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-white/10 border border-white/15 hover:border-[#6EC80E] px-4 py-2.5 text-sm font-medium text-white transition-colors"
            >
              <FacebookLogo weight="duotone" className="w-4 h-4 text-[#6EC80E]" />
              SteelParts Facebook
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9aa3b2]">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. {tFooter.rights}
          </p>
          <p className="font-[family-name:var(--font-mono)]">
            {BUSINESS.addressShort} · Tijuana, B.C.
          </p>
        </div>
      </footer>

      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp SteelParts Services"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-md bg-[#6EC80E] hover:bg-[#7EE216] text-[#0c0e10] px-4 py-3 font-bold text-sm shadow-[0_12px_28px_-6px_rgba(17,19,23,0.45)] transition-all duration-300 active:scale-95"
      >
        <WhatsappLogo weight="fill" className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
};
