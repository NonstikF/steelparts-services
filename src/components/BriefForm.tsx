import React, { useState } from 'react';
import {
  ArrowSquareOut,
  CheckCircle,
  CloudArrowUp,
  FileText,
  Globe,
  Image as ImageIcon,
  PaperPlaneTilt,
  Sparkle,
  Trash,
  WarningCircle,
} from '@phosphor-icons/react';
import { BUSINESS } from '../data/content';
import {
  DOMAIN_OPTIONS,
  GOAL_OPTIONS,
  HIGHLIGHT_OPTIONS,
  MAX_FILE_SIZE_BYTES,
  MAX_TOTAL_FILES,
  SERVICE_OPTIONS,
  type BriefPayload,
} from '../lib/briefTypes';
import { SteelPartsLogo } from './SteelPartsLogo';

const INITIAL_PAYLOAD: BriefPayload = {
  contactName: '',
  contactRole: '',
  contactPhone: '',
  contactEmail: '',

  domainChoice: 'spsteelparts.com',
  customDomain: '',

  brandDisplayName: 'SP STEELPARTS',
  brandTagline: 'SOLUCIONES DE DIRECCIÓN Y SUSPENSIÓN',
  logoDeliveryMethod: 'upload',

  selectedServices: [...SERVICE_OPTIONS],
  servicesNotes: '',
  catalogMode: 'keep-demo',
  catalogFocus: '',
  promoChoice: 'keep-30',
  customPromoText: '',
  highlights: [...HIGHLIGHT_OPTIONS],
  languageMode: 'bilingual',

  publicWhatsapp: BUSINESS.whatsappDisplay,
  publicOfficePhone: BUSINESS.officePhoneDisplay,
  publicEmail: BUSINESS.email,
  publicAddress: BUSINESS.addressFull,
  publicHoursWeek: 'Lunes a Viernes · 8:00 a.m. - 6:00 p.m.',
  publicHoursSat: 'Sábado · 8:00 a.m. - 3:00 p.m. (Domingo cerrado)',
  publicPayments: 'Efectivo, transferencias y tarjetas Visa / Mastercard',
  publicInstagram: BUSINESS.instagramUrl,
  publicFacebook: BUSINESS.facebookUrl,

  primaryGoals: [
    'Recibir más cotizaciones directas por WhatsApp',
    'Posicionar la marca SP STEELPARTS de forma profesional',
  ],
  extraSectionsOrNotes: '',
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const BriefForm: React.FC = () => {
  const [form, setForm] = useState<BriefPayload>(INITIAL_PAYLOAD);
  const [logoFiles, setLogoFiles] = useState<File[]>([]);
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    id: string;
    submittedAt: string;
    assetCount: number;
    domain: string;
  } | null>(null);

  const updateField = <K extends keyof BriefPayload>(key: K, value: BriefPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleInArray = (
    key: 'selectedServices' | 'highlights' | 'primaryGoals',
    item: string
  ) => {
    setForm((prev) => {
      const current = prev[key];
      const exists = current.includes(item);
      return {
        ...prev,
        [key]: exists ? current.filter((v) => v !== item) : [...current, item],
      };
    });
  };

  const handleAddFiles = (
    incoming: FileList | null,
    target: 'logo' | 'photo'
  ) => {
    if (!incoming || incoming.length === 0) return;
    setError(null);

    const picked = Array.from(incoming);
    for (const f of picked) {
      if (f.size > MAX_FILE_SIZE_BYTES) {
        setError(`El archivo "${f.name}" supera el límite de 15 MB.`);
        return;
      }
    }

    const totalAfter = logoFiles.length + photoFiles.length + picked.length;
    if (totalAfter > MAX_TOTAL_FILES) {
      setError(`Puedes subir hasta ${MAX_TOTAL_FILES} archivos en total.`);
      return;
    }

    if (target === 'logo') {
      setLogoFiles((prev) => [...prev, ...picked]);
      updateField('logoDeliveryMethod', 'upload');
    } else {
      setPhotoFiles((prev) => [...prev, ...picked]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.contactName.trim()) {
      setError('Por favor ingresa tu nombre en la sección 01.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (form.domainChoice === 'other' && !form.customDomain.trim()) {
      setError('Por favor escribe el dominio personalizado que prefieres en la sección 02.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('payload', JSON.stringify(form));
      for (const file of logoFiles) {
        fd.append('logoFiles', file);
      }
      for (const file of photoFiles) {
        fd.append('photoFiles', file);
      }

      const res = await fetch('/api/brief', {
        method: 'POST',
        body: fd,
      });

      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        submittedAt?: string;
        assetCount?: number;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.id) {
        throw new Error(data.error || 'Ocurrió un error al guardar tus respuestas.');
      }

      setSubmitted({
        id: data.id,
        submittedAt: data.submittedAt || new Date().toISOString(),
        assetCount: data.assetCount || 0,
        domain: form.domainChoice === 'other' ? form.customDomain : form.domainChoice,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'No pudimos conectar con el servidor. Intenta de nuevo.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#8b94a4] transition focus:border-[#6EC80E] focus:outline-none focus:ring-2 focus:ring-[#6EC80E]/25';
  const labelClass =
    'block text-xs font-semibold uppercase tracking-[0.08em] text-[#424955] mb-1.5';

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f5f6f7] bg-light-grid">
        <header className="bg-[#14171b] text-white border-b border-white/10">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
            <SteelPartsLogo variant="horizontal" theme="dark" />
            <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#6EC80E]">
              Brief Registrado
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-10">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#6EC80E]/15 text-[#4f9406]">
              <CheckCircle size={30} weight="fill" />
            </div>

            <h1 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-tight text-[#111317] sm:text-3xl">
              ¡Listo! Recibimos tus respuestas
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#424955] sm:text-base">
              Toda la información quedó guardada de forma segura. Con esto ya podemos
              apartar tu dominio y comenzar a armar la versión final de{' '}
              <strong className="text-[#111317]">{form.brandDisplayName}</strong> sobre el
              diseño <strong>Industrial</strong>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-black/10 bg-[#f5f6f7] p-4 sm:grid-cols-3">
              <div>
                <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#687182]">
                  Folio
                </span>
                <span className="mt-0.5 block font-[family-name:var(--font-mono)] text-sm font-semibold text-[#111317]">
                  {submitted.id}
                </span>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#687182]">
                  Dominio elegido
                </span>
                <span className="mt-0.5 block font-[family-name:var(--font-mono)] text-sm font-semibold text-[#4f9406]">
                  {submitted.domain}
                </span>
              </div>
              <div>
                <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#687182]">
                  Archivos adjuntos
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-[#111317]">
                  {submitted.assetCount === 0
                    ? 'Por WhatsApp / correo'
                    : `${submitted.assetCount} archivo(s)`}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/?estilo=industrial"
                className="inline-flex items-center gap-2 rounded-lg bg-[#14171b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1f2329]"
              >
                Volver a la vista previa Industrial
                <ArrowSquareOut size={16} />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setLogoFiles([]);
                  setPhotoFiles([]);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm font-medium text-[#424955] transition hover:border-black/30 hover:text-[#111317]"
              >
                Enviar otra corrección
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6f7] bg-light-grid pb-20">
      {/* Top Industrial Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#14171b]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <SteelPartsLogo variant="horizontal" theme="dark" />
          <a
            href="/?estilo=industrial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90 transition hover:border-[#6EC80E] hover:text-white"
          >
            Ver diseño Industrial
            <ArrowSquareOut size={14} />
          </a>
        </div>
      </header>

      {/* Hero Intro */}
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#6EC80E]/35 bg-[#6EC80E]/10 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4f9406]">
            <Sparkle size={14} weight="fill" />
            Inicio de Proyecto · Landing Page
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold uppercase tracking-tight text-[#111317] sm:text-4xl">
            Cuestionario de arranque para{' '}
            <span className="text-[#4f9406]">SP STEELPARTS</span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#424955] sm:text-base">
            Con estas preguntas rápidas definimos su dominio, marca oficial y qué
            información quieren mostrar en la versión final del diseño{' '}
            <strong className="text-[#111317]">Industrial</strong>. Ya dejamos
            prellenados los datos de la demostración para que solo ajusten lo necesario.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="rounded-md border border-black/10 bg-[#f5f6f7] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[#424955]">
              Diseño: Opción 1 · Industrial
            </span>
            <span className="rounded-md border border-black/10 bg-[#f5f6f7] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[#424955]">
              Tiempo estimado: 3 – 5 min
            </span>
            <span className="rounded-md border border-black/10 bg-[#f5f6f7] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[#424955]">
              Guardado directo en servidor
            </span>
          </div>
        </div>
      </section>

      {/* Main Form */}
      <main className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3.5 text-sm text-red-800"
          >
            <WarningCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SECTION 01: CONTACTO */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/8 pb-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14171b] font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E]">
                01
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-tight text-[#111317]">
                  Datos de quien llena el formulario
                </h2>
                <p className="text-xs text-[#687182]">
                  Para saber con quién coordinar revisiones y aprobación final.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contactName" className={labelClass}>
                  Nombre completo <span className="text-[#c41230]">*</span>
                </label>
                <input
                  id="contactName"
                  type="text"
                  required
                  value={form.contactName}
                  onChange={(e) => updateField('contactName', e.target.value)}
                  placeholder="Ej. Carlos Martínez"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contactRole" className={labelClass}>
                  Puesto / Rol en el negocio
                </label>
                <input
                  id="contactRole"
                  type="text"
                  value={form.contactRole}
                  onChange={(e) => updateField('contactRole', e.target.value)}
                  placeholder="Ej. Director, Socio, Administración..."
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contactPhone" className={labelClass}>
                  WhatsApp o teléfono de contacto
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  value={form.contactPhone}
                  onChange={(e) => updateField('contactPhone', e.target.value)}
                  placeholder="Ej. 664 666 2171"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contactEmail" className={labelClass}>
                  Correo electrónico (opcional)
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) => updateField('contactEmail', e.target.value)}
                  placeholder="correo@ejemplo.com"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* SECTION 02: DOMINIO */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/8 pb-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14171b] font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E]">
                02
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-tight text-[#111317]">
                  Elección de dominio web
                </h2>
                <p className="text-xs text-[#687182]">
                  Opciones <code className="font-mono">.com</code> verificadas como
                  disponibles hoy (incluidas en el hospedaje anual).
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {DOMAIN_OPTIONS.map((opt) => {
                const selected = form.domainChoice === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`relative flex cursor-pointer flex-col rounded-xl border p-4 transition ${
                      selected
                        ? 'border-[#6EC80E] bg-[#6EC80E]/8 ring-2 ring-[#6EC80E]/20'
                        : 'border-black/12 bg-white hover:border-black/25'
                    } ${opt.value === 'other' ? 'sm:col-span-2' : ''}`}
                  >
                    <input
                      type="radio"
                      name="domainChoice"
                      value={opt.value}
                      checked={selected}
                      onChange={() => updateField('domainChoice', opt.value)}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-sm font-bold text-[#111317]">
                        <Globe
                          size={16}
                          className={selected ? 'text-[#4f9406]' : 'text-[#687182]'}
                        />
                        {opt.label}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                          opt.value === 'spsteelparts.com'
                            ? 'bg-[#14171b] text-[#6EC80E]'
                            : 'bg-black/6 text-[#424955]'
                        }`}
                      >
                        {opt.tag}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#5c6575]">{opt.note}</p>
                  </label>
                );
              })}
            </div>

            {form.domainChoice === 'other' && (
              <div className="mt-4">
                <label htmlFor="customDomain" className={labelClass}>
                  Escribe tu idea de dominio <span className="text-[#c41230]">*</span>
                </label>
                <input
                  id="customDomain"
                  type="text"
                  required
                  value={form.customDomain}
                  onChange={(e) => updateField('customDomain', e.target.value)}
                  placeholder="Ej. spsteelpartstijuana.com"
                  className={inputClass}
                />
              </div>
            )}

            <p className="mt-3 text-xs text-[#687182]">
              Nota: <code className="font-mono">steelparts.com</code> ya pertenece a otra
              empresa; por eso recomendamos{' '}
              <strong className="text-[#111317]">spsteelparts.com</strong> que coincide
              con su marca registrada en IMPI.
            </p>
          </section>

          {/* SECTION 03: MARCA, LOGO IMPI Y FOTOS */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/8 pb-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14171b] font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E]">
                03
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-tight text-[#111317]">
                  Marca oficial, logo IMPI y fotos
                </h2>
                <p className="text-xs text-[#687182]">
                  Para reemplazar el logo de demostración por el oficial y usar fotos
                  reales si desean.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="brandDisplayName" className={labelClass}>
                  Nombre comercial en el sitio
                </label>
                <input
                  id="brandDisplayName"
                  type="text"
                  value={form.brandDisplayName}
                  onChange={(e) => updateField('brandDisplayName', e.target.value)}
                  placeholder="Ej. SP STEELPARTS"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="brandTagline" className={labelClass}>
                  Subtítulo o eslogan (opcional)
                </label>
                <input
                  id="brandTagline"
                  type="text"
                  value={form.brandTagline}
                  onChange={(e) => updateField('brandTagline', e.target.value)}
                  placeholder="Ej. Soluciones de Dirección y Suspensión"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <span className={labelClass}>¿Cómo prefieren enviarnos el logo oficial?</span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'upload', label: 'Subirlo aquí ahora' },
                  { id: 'whatsapp', label: 'Enviar por WhatsApp' },
                  { id: 'email', label: 'Enviar por correo' },
                ].map((opt) => {
                  const active = form.logoDeliveryMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateField(
                          'logoDeliveryMethod',
                          opt.id as BriefPayload['logoDeliveryMethod']
                        )
                      }
                      className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        active
                          ? 'border-[#6EC80E] bg-[#6EC80E]/12 text-[#111317]'
                          : 'border-black/12 bg-white text-[#424955] hover:border-black/25'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* File uploaders */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Logo uploader */}
              <div className="rounded-xl border border-dashed border-black/20 bg-[#f9fafb] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#111317]">
                  <CloudArrowUp size={18} className="text-[#4f9406]" />
                  Logo oficial registrado en IMPI (opcional)
                </div>
                <p className="mt-1 text-[11px] text-[#687182]">
                  Acepta SVG, AI, PDF, EPS, PNG, JPG o ZIP (máx. 15 MB por archivo).
                </p>
                <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#14171b] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1f2329]">
                  Seleccionar logo
                  <input
                    type="file"
                    multiple
                    accept=".svg,.png,.jpg,.jpeg,.webp,.pdf,.ai,.eps,.zip"
                    onChange={(e) => {
                      handleAddFiles(e.target.files, 'logo');
                      e.target.value = '';
                    }}
                    className="sr-only"
                  />
                </label>

                {logoFiles.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {logoFiles.map((f, idx) => (
                      <li
                        key={`${f.name}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-md border border-black/10 bg-white px-2.5 py-1.5 text-xs"
                      >
                        <span className="flex items-center gap-1.5 truncate text-[#111317]">
                          <FileText size={14} className="shrink-0 text-[#4f9406]" />
                          <span className="truncate">{f.name}</span>
                          <span className="shrink-0 text-[10px] text-[#687182]">
                            ({formatBytes(f.size)})
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setLogoFiles((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Quitar ${f.name}`}
                          className="text-[#687182] hover:text-red-600"
                        >
                          <Trash size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Workshop photos uploader */}
              <div className="rounded-xl border border-dashed border-black/20 bg-[#f9fafb] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#111317]">
                  <ImageIcon size={18} className="text-[#4f9406]" />
                  Fotos reales del taller o piezas (opcional)
                </div>
                <p className="mt-1 text-[11px] text-[#687182]">
                  Fachada, banco de pruebas, equipo o refacciones. También puedes enviarlas
                  después por WhatsApp.
                </p>
                <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-black/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#111317] transition hover:border-black/40">
                  Seleccionar fotos
                  <input
                    type="file"
                    multiple
                    accept=".png,.jpg,.jpeg,.webp"
                    onChange={(e) => {
                      handleAddFiles(e.target.files, 'photo');
                      e.target.value = '';
                    }}
                    className="sr-only"
                  />
                </label>

                {photoFiles.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {photoFiles.map((f, idx) => (
                      <li
                        key={`${f.name}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-md border border-black/10 bg-white px-2.5 py-1.5 text-xs"
                      >
                        <span className="flex items-center gap-1.5 truncate text-[#111317]">
                          <ImageIcon size={14} className="shrink-0 text-[#4f9406]" />
                          <span className="truncate">{f.name}</span>
                          <span className="shrink-0 text-[10px] text-[#687182]">
                            ({formatBytes(f.size)})
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPhotoFiles((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Quitar ${f.name}`}
                          className="text-[#687182] hover:text-red-600"
                        >
                          <Trash size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          {/* SECTION 04: CONTENIDO DE LA LANDING PAGE */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/8 pb-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14171b] font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E]">
                04
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-tight text-[#111317]">
                  Qué quieren mostrar en la landing page
                </h2>
                <p className="text-xs text-[#687182]">
                  Confirma qué secciones, servicios y promociones de la demo dejamos o
                  ajustamos.
                </p>
              </div>
            </div>

            {/* Services */}
            <div className="mt-5">
              <span className={labelClass}>Servicios que deben aparecer destacados</span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SERVICE_OPTIONS.map((service) => {
                  const checked = form.selectedServices.includes(service);
                  return (
                    <label
                      key={service}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 text-xs transition ${
                        checked
                          ? 'border-[#6EC80E] bg-[#6EC80E]/8 text-[#111317] font-medium'
                          : 'border-black/10 bg-white text-[#424955] hover:border-black/20'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleInArray('selectedServices', service)}
                        className="mt-0.5 h-4 w-4 accent-[#6EC80E]"
                      />
                      <span>{service}</span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-3">
                <label htmlFor="servicesNotes" className={labelClass}>
                  ¿Algún servicio adicional a agregar o detalle que quieran recalcar?
                </label>
                <textarea
                  id="servicesNotes"
                  rows={2}
                  value={form.servicesNotes}
                  onChange={(e) => updateField('servicesNotes', e.target.value)}
                  placeholder="Ej. Agregar alineación, programación de módulos específicos, o destacar más la venta de mayoreo..."
                  className={inputClass}
                />
              </div>
            </div>

            {/* Catalog */}
            <div className="mt-6 border-t border-black/8 pt-5">
              <span className={labelClass}>Sección de catálogo de piezas de muestra</span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  {
                    id: 'keep-demo',
                    title: 'Dejar ejemplos de la demo',
                    desc: 'CR-V, Silverado, Escape, F-150, Versa, NP300, kits de retenes.',
                  },
                  {
                    id: 'customize',
                    title: 'Cambiar por piezas prioritarias',
                    desc: 'Nos indican los modelos o códigos SKU que más venden.',
                  },
                  {
                    id: 'simple',
                    title: 'Mostrarlo más resumido',
                    desc: 'Solo categorías generales sin fichas de modelos específicos.',
                  },
                ].map((opt) => {
                  const active = form.catalogMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateField(
                          'catalogMode',
                          opt.id as BriefPayload['catalogMode']
                        )
                      }
                      className={`rounded-xl border p-3.5 text-left transition ${
                        active
                          ? 'border-[#6EC80E] bg-[#6EC80E]/10 ring-1 ring-[#6EC80E]/30'
                          : 'border-black/12 bg-white hover:border-black/25'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#111317]">
                        {opt.title}
                      </span>
                      <span className="mt-1 block text-[11px] leading-snug text-[#5c6575]">
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              {form.catalogMode === 'customize' && (
                <div className="mt-3">
                  <label htmlFor="catalogFocus" className={labelClass}>
                    ¿Qué vehículos, piezas o códigos SKU quieren destacar?
                  </label>
                  <textarea
                    id="catalogFocus"
                    rows={3}
                    value={form.catalogFocus}
                    onChange={(e) => updateField('catalogFocus', e.target.value)}
                    placeholder="Ej. Cremalleras Toyota Tacoma, Honda Civic, kits de retenes más vendidos..."
                    className={inputClass}
                  />
                </div>
              )}
            </div>

            {/* Promo */}
            <div className="mt-6 border-t border-black/8 pt-5">
              <span className={labelClass}>
                Barra superior de promoción (en la demo dice: “30% OFF INSTALACIÓN”)
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'keep-30', label: 'Mantener 30% OFF en instalación' },
                  { id: 'change', label: 'Cambiar por otra promoción o aviso' },
                  { id: 'remove', label: 'Quitar esa barra de promoción' },
                ].map((opt) => {
                  const active = form.promoChoice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateField(
                          'promoChoice',
                          opt.id as BriefPayload['promoChoice']
                        )
                      }
                      className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                        active
                          ? 'border-[#6EC80E] bg-[#6EC80E]/12 text-[#111317]'
                          : 'border-black/12 bg-white text-[#424955] hover:border-black/25'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {form.promoChoice === 'change' && (
                <div className="mt-3">
                  <label htmlFor="customPromoText" className={labelClass}>
                    ¿Qué texto o promoción ponemos en su lugar?
                  </label>
                  <input
                    id="customPromoText"
                    type="text"
                    value={form.customPromoText}
                    onChange={(e) => updateField('customPromoText', e.target.value)}
                    placeholder="Ej. Diagnóstico gratis al reparar con nosotros · Garantía por escrito"
                    className={inputClass}
                  />
                </div>
              )}
            </div>

            {/* Highlights & Language */}
            <div className="mt-6 border-t border-black/8 pt-5">
              <span className={labelClass}>Diferenciadores y beneficios a incluir</span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {HIGHLIGHT_OPTIONS.map((item) => {
                  const checked = form.highlights.includes(item);
                  return (
                    <label
                      key={item}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 text-xs transition ${
                        checked
                          ? 'border-[#6EC80E] bg-[#6EC80E]/8 text-[#111317] font-medium'
                          : 'border-black/10 bg-white text-[#424955] hover:border-black/20'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleInArray('highlights', item)}
                        className="mt-0.5 h-4 w-4 accent-[#6EC80E]"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-5">
                <span className={labelClass}>Idioma de la página</span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    {
                      id: 'bilingual',
                      title: 'Bilingüe (Español + Inglés)',
                      desc: 'Recomendado para atraer también clientes de San Diego.',
                    },
                    {
                      id: 'es-only',
                      title: 'Solo Español',
                      desc: 'Toda la página enfocada únicamente en español.',
                    },
                  ].map((opt) => {
                    const active = form.languageMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          updateField(
                            'languageMode',
                            opt.id as BriefPayload['languageMode']
                          )
                        }
                        className={`rounded-xl border p-3.5 text-left transition ${
                          active
                            ? 'border-[#6EC80E] bg-[#6EC80E]/10 ring-1 ring-[#6EC80E]/30'
                            : 'border-black/12 bg-white hover:border-black/25'
                        }`}
                      >
                        <span className="block text-xs font-bold text-[#111317]">
                          {opt.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-[#5c6575]">
                          {opt.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 05: DATOS PÚBLICOS DEL NEGOCIO */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/8 pb-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14171b] font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E]">
                05
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-tight text-[#111317]">
                  Confirmación de datos públicos del negocio
                </h2>
                <p className="text-xs text-[#687182]">
                  Ya cargamos los datos de la demo. Solo edita si algún teléfono, horario
                  o red social debe cambiar.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="publicWhatsapp" className={labelClass}>
                  WhatsApp para recibir cotizaciones
                </label>
                <input
                  id="publicWhatsapp"
                  type="text"
                  value={form.publicWhatsapp}
                  onChange={(e) => updateField('publicWhatsapp', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="publicOfficePhone" className={labelClass}>
                  Teléfono de oficina
                </label>
                <input
                  id="publicOfficePhone"
                  type="text"
                  value={form.publicOfficePhone}
                  onChange={(e) => updateField('publicOfficePhone', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="publicEmail" className={labelClass}>
                  Correo público de contacto
                </label>
                <input
                  id="publicEmail"
                  type="email"
                  value={form.publicEmail}
                  onChange={(e) => updateField('publicEmail', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="publicPayments" className={labelClass}>
                  Métodos de pago aceptados
                </label>
                <input
                  id="publicPayments"
                  type="text"
                  value={form.publicPayments}
                  onChange={(e) => updateField('publicPayments', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="publicAddress" className={labelClass}>
                  Dirección del taller
                </label>
                <input
                  id="publicAddress"
                  type="text"
                  value={form.publicAddress}
                  onChange={(e) => updateField('publicAddress', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="publicHoursWeek" className={labelClass}>
                  Horario entre semana
                </label>
                <input
                  id="publicHoursWeek"
                  type="text"
                  value={form.publicHoursWeek}
                  onChange={(e) => updateField('publicHoursWeek', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="publicHoursSat" className={labelClass}>
                  Horario fin de semana
                </label>
                <input
                  id="publicHoursSat"
                  type="text"
                  value={form.publicHoursSat}
                  onChange={(e) => updateField('publicHoursSat', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="publicInstagram" className={labelClass}>
                  Instagram
                </label>
                <input
                  id="publicInstagram"
                  type="text"
                  value={form.publicInstagram}
                  onChange={(e) => updateField('publicInstagram', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="publicFacebook" className={labelClass}>
                  Facebook
                </label>
                <input
                  id="publicFacebook"
                  type="text"
                  value={form.publicFacebook}
                  onChange={(e) => updateField('publicFacebook', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* SECTION 06: OBJETIVOS Y COMENTARIOS EXTRA */}
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center gap-3 border-b border-black/8 pb-4">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14171b] font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E]">
                06
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-tight text-[#111317]">
                  Objetivos y comentarios adicionales
                </h2>
                <p className="text-xs text-[#687182]">
                  Cuéntanos qué es lo más importante que quieren lograr con su página.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <span className={labelClass}>Prioridades principales del sitio web</span>
              <div className="flex flex-wrap gap-2">
                {GOAL_OPTIONS.map((goal) => {
                  const selected = form.primaryGoals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleInArray('primaryGoals', goal)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        selected
                          ? 'border-[#14171b] bg-[#14171b] text-white'
                          : 'border-black/15 bg-white text-[#424955] hover:border-black/30'
                      }`}
                    >
                      {selected ? '✓ ' : '+ '}
                      {goal}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="extraSectionsOrNotes" className={labelClass}>
                ¿Algún cambio, sección adicional o nota especial para la landing page?
              </label>
              <textarea
                id="extraSectionsOrNotes"
                rows={4}
                value={form.extraSectionsOrNotes}
                onChange={(e) => updateField('extraSectionsOrNotes', e.target.value)}
                placeholder="Ej. Queremos resaltar años de experiencia, facturación, marcas específicas con las que trabajamos, algún detalle del logo o cualquier duda..."
                className={inputClass}
              />
            </div>
          </section>

          {/* SUBMIT BAR */}
          <div className="flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-[#14171b]/15 bg-[#14171b] p-5 text-white sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="font-[family-name:var(--font-display)] text-base font-bold uppercase tracking-wide">
                ¿Todo listo para iniciar?
              </p>
              <p className="mt-0.5 text-xs text-white/70">
                Al enviar, tus respuestas y archivos se guardan directamente para comenzar
                el desarrollo.
              </p>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#6EC80E] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#111317] transition hover:bg-[#7ee216] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <PaperPlaneTilt size={18} weight="bold" />
              {submitting ? 'Guardando respuestas...' : 'Guardar y enviar brief'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};
