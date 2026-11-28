import React, { useState, useMemo, useEffect } from 'react';
import {
  WhatsappLogo,
  Tag,
  CheckCircle,
  WarningCircle,
  Clock,
  BookmarkSimple,
  Trash,
  CarProfile,
} from '@phosphor-icons/react';
import { COPY, BUSINESS, buildWhatsAppUrl, type Lang } from '../data/content';
import {
  VEHICLE_DATABASE,
  VEHICLE_YEARS,
  POPULAR_PRESETS,
  getModelsForMake,
} from '../data/vehicles';
import { Reveal, ActionButton } from './MotionPrimitives';
import type { SelectedVehiclePayload } from './HeroSection';

interface SavedVehicleCombo {
  id: string;
  make: string;
  model: string;
  year: string;
  serviceIndex: number;
}

interface QuoteBuilderProps {
  lang: Lang;
  externalVehicle?: SelectedVehiclePayload | null;
}

const STORAGE_KEY = 'steelparts-saved-vehicles';
const OTHER_VALUE = '__other__';

export const QuoteBuilder: React.FC<QuoteBuilderProps> = ({
  lang,
  externalVehicle,
}) => {
  const t = COPY[lang].quote;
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

  const modelsForMake = useMemo(() => getModelsForMake(make), [make]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedVehicleCombo[];
        if (Array.isArray(parsed)) setSavedVehicles(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!externalVehicle) return;
    setMake(externalVehicle.make);
    const list = getModelsForMake(externalVehicle.make);
    if (list.includes(externalVehicle.model)) {
      setSelectedModel(externalVehicle.model);
      setCustomModel('');
    } else {
      setSelectedModel(OTHER_VALUE);
      setCustomModel(externalVehicle.model);
    }
    setYear(externalVehicle.year);
    setError('');
  }, [externalVehicle]);

  const activeModel =
    selectedModel === OTHER_VALUE ? customModel.trim() : selectedModel;

  const selectedService = t.services[serviceIndex] || t.services[0];
  const selectedCustomerType =
    t.customerTypes[customerTypeIndex] || t.customerTypes[0];

  const handleMakeChange = (nextMake: string) => {
    setMake(nextMake);
    const nextModels = getModelsForMake(nextMake);
    setSelectedModel(nextModels[0] || OTHER_VALUE);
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
      setError(t.errorRequired);
      return;
    }
    const comboId = `${make}-${activeModel}-${year}-${serviceIndex}`;
    const nextItem: SavedVehicleCombo = {
      id: comboId,
      make,
      model: activeModel,
      year,
      serviceIndex,
    };
    const updated = [
      nextItem,
      ...savedVehicles.filter((item) => item.id !== comboId),
    ].slice(0, 5);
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
    const updated = savedVehicles.filter((item) => item.id !== id);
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
    if (applyPromo)
      lines.push('• Promo: Website visitor (30% OFF installation)');
    return lines.join('\n');
  }, [
    lang,
    make,
    activeModel,
    year,
    selectedService,
    selectedCustomerType,
    notes,
    applyPromo,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModel) {
      setError(t.errorRequired);
      return;
    }
    setError('');
    window.open(buildWhatsAppUrl(previewMessage), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="cotizar"
      tabIndex={-1}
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

        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5c6575] mr-1">
            {t.presetsLabel}
          </span>
          {POPULAR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyCombo(preset)}
              className="inline-flex items-center gap-1.5 rounded border border-[#d6dce3] bg-[#f5f6f7] hover:border-[#6EC80E] hover:bg-[#eef7e3] px-3 py-1.5 text-xs font-semibold text-[#1f2329] transition-colors cursor-pointer"
            >
              <CarProfile weight="duotone" className="w-3.5 h-3.5 text-[#4f9406]" />
              {lang === 'es' ? preset.esLabel : preset.enLabel}
            </button>
          ))}
        </div>

        {savedVehicles.length > 0 && (
          <div className="mb-6 rounded-md bg-[#f5f6f7] border border-[#dfe3e8] p-3.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111317] mr-1">
              <BookmarkSimple weight="fill" className="w-3.5 h-3.5 text-[#559e07]" />
              {t.savedVehiclesTitle}:
            </span>
            {savedVehicles.map((item) => (
              <div
                key={item.id}
                className="inline-flex items-center rounded bg-white border border-[#cfd5df] overflow-hidden text-xs"
              >
                <button
                  type="button"
                  onClick={() => applyCombo(item)}
                  className="px-2.5 py-1 font-semibold text-[#111317] hover:bg-[#eef7e3] transition-colors cursor-pointer"
                >
                  {item.make} {item.model} {item.year}
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveSaved(item.id)}
                  aria-label={lang === 'es' ? 'Eliminar guardado' : 'Remove saved'}
                  className="px-1.5 py-1 text-[#687182] hover:text-[#C41230] border-l border-[#e5e8ec] cursor-pointer"
                >
                  <Trash weight="bold" className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Reveal delay={0.04} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-md bg-[#f8f9fa] border border-[#dfe3e8] p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-make"
                    className="block text-xs font-bold uppercase tracking-wider text-[#313742]"
                  >
                    {t.makeLabel}
                  </label>
                  <select
                    id="quote-make"
                    value={make}
                    onChange={(e) => handleMakeChange(e.target.value)}
                    className="w-full rounded bg-white border border-[#cfd5df] px-3.5 py-3 text-sm font-semibold text-[#111317] focus:outline-none focus:border-[#6EC80E] transition-colors"
                  >
                    {VEHICLE_DATABASE.map((entry) => (
                      <option key={entry.make} value={entry.make}>
                        {entry.make}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-model-select"
                    className="block text-xs font-bold uppercase tracking-wider text-[#313742]"
                  >
                    {t.modelLabel}
                  </label>
                  <select
                    id="quote-model-select"
                    value={selectedModel}
                    onChange={(e) => {
                      setSelectedModel(e.target.value);
                      if (error) setError('');
                    }}
                    className="w-full rounded bg-white border border-[#cfd5df] px-3.5 py-3 text-sm font-semibold text-[#111317] focus:outline-none focus:border-[#6EC80E] transition-colors"
                  >
                    {modelsForMake.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                    <option value={OTHER_VALUE}>{t.otherModelOption}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-year-select"
                    className="block text-xs font-bold uppercase tracking-wider text-[#313742]"
                  >
                    {t.yearLabel}
                  </label>
                  <select
                    id="quote-year-select"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full rounded bg-white border border-[#cfd5df] px-3.5 py-3 text-sm font-semibold text-[#111317] focus:outline-none focus:border-[#6EC80E] transition-colors"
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
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-custom-model"
                    className="block text-xs font-bold uppercase tracking-wider text-[#313742]"
                  >
                    {t.customModelLabel} *
                  </label>
                  <input
                    id="quote-custom-model"
                    type="text"
                    value={customModel}
                    onChange={(e) => {
                      setCustomModel(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={t.customModelPlaceholder}
                    className="w-full rounded bg-white border border-[#cfd5df] px-3.5 py-3 text-sm text-[#111317] placeholder:text-[#687182] focus:outline-none focus:border-[#6EC80E]"
                  />
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="flex items-center gap-2 text-xs font-semibold text-[#C41230]"
                >
                  <WarningCircle weight="fill" className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </p>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-service"
                  className="block text-xs font-bold uppercase tracking-wider text-[#313742]"
                >
                  {t.serviceLabel}
                </label>
                <select
                  id="quote-service"
                  value={serviceIndex}
                  onChange={(e) => setServiceIndex(Number(e.target.value))}
                  className="w-full rounded bg-white border border-[#cfd5df] px-3.5 py-3 text-sm font-semibold text-[#111317] focus:outline-none focus:border-[#6EC80E] transition-colors"
                >
                  {t.services.map((srv, idx) => (
                    <option key={srv} value={idx}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#313742]">
                  {t.customerTypeLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {t.customerTypes.map((typeLabel, idx) => {
                    const active = customerTypeIndex === idx;
                    return (
                      <button
                        key={typeLabel}
                        type="button"
                        onClick={() => setCustomerTypeIndex(idx)}
                        className={`text-left px-4 py-2.5 rounded border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#14171b] border-[#14171b] text-white border-l-4 border-l-[#6EC80E]'
                            : 'bg-white border-[#cfd5df] text-[#313742] hover:border-[#14171b]'
                        }`}
                      >
                        {typeLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-[#313742]"
                >
                  {t.notesLabel}
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="w-full rounded bg-white border border-[#cfd5df] px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#687182] focus:outline-none focus:border-[#6EC80E] transition-colors resize-none"
                />
              </div>

              <label className="flex items-center gap-3 rounded bg-[#fdf2f4] border border-[#f2c6ce] px-4 py-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={applyPromo}
                  onChange={(e) => setApplyPromo(e.target.checked)}
                  className="w-4 h-4 accent-[#4f9406] rounded"
                />
                <span className="flex items-center gap-2 text-xs sm:text-sm text-[#111317] font-semibold">
                  <Tag weight="fill" className="w-4 h-4 text-[#C41230] shrink-0" />
                  {t.promoReminder}
                </span>
              </label>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <ActionButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={<WhatsappLogo weight="fill" className="w-4 h-4" />}
                  >
                    {t.submitCta}
                  </ActionButton>

                  <button
                    type="button"
                    onClick={handleSaveCombo}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#cfd5df] bg-white hover:border-[#14171b] px-4 py-3 text-xs sm:text-sm font-semibold text-[#1f2329] transition-colors cursor-pointer"
                  >
                    <BookmarkSimple
                      weight={justSaved ? 'fill' : 'regular'}
                      className={`w-4 h-4 ${justSaved ? 'text-[#559e07]' : ''}`}
                    />
                    {justSaved
                      ? lang === 'es'
                        ? 'Auto guardado'
                        : 'Vehicle saved'
                      : t.saveVehicleBtn}
                  </button>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5c6575]">
                  <Clock weight="bold" className="w-4 h-4 text-[#4f9406]" />
                  {BUSINESS.whatsappDisplay}
                </span>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="rounded-md bg-[#14171b] text-white border-t-4 border-[#6EC80E] p-6 sm:p-8 space-y-6 shadow-[0_20px_48px_-20px_rgba(17,19,23,0.45)]">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded bg-[#6EC80E]/15 border border-[#6EC80E]/35 flex items-center justify-center text-[#6EC80E]">
                    <WhatsappLogo weight="fill" className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{t.previewTitle}</p>
                    <p className="font-[family-name:var(--font-mono)] text-xs text-[#6EC80E]">
                      +52 1 {BUSINESS.whatsappDisplay}
                    </p>
                  </div>
                </div>
              </div>

              <pre className="whitespace-pre-wrap font-[family-name:var(--font-sans)] text-sm text-[#e6ebf2] leading-relaxed bg-[#0c0e11] border border-white/10 rounded p-4 sm:p-5">
                {previewMessage}
              </pre>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#cfd5df]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle weight="fill" className="w-4 h-4 text-[#6EC80E] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Cotización sin compromiso y disponibilidad al momento'
                      : 'No-obligation quote and real-time parts stock'}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle weight="fill" className="w-4 h-4 text-[#6EC80E] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Todo trabajo incluye Garantía por Escrito'
                      : 'Every repair is backed by a Written Warranty'}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle weight="fill" className="w-4 h-4 text-[#6EC80E] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Visa, Mastercard, transferencia y efectivo'
                      : 'Visa, Mastercard, transfer, and cash accepted'}
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
