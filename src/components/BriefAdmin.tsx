import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowClockwise,
  ArrowSquareOut,
  Check,
  Copy,
  DownloadSimple,
  FileText,
  Globe,
  Lock,
  SignOut,
  Trash,
  WarningCircle,
} from '@phosphor-icons/react';
import type { BriefSubmission, UploadedAsset } from '../lib/briefTypes';
import { SteelPartsLogo } from './SteelPartsLogo';

const SESSION_KEY = 'sp_brief_admin_key';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function isPreviewableImage(asset: UploadedAsset): boolean {
  return (
    asset.mimeType.startsWith('image/') &&
    ['.png', '.jpg', '.jpeg', '.webp', '.svg'].some((ext) =>
      asset.storedName.toLowerCase().endsWith(ext)
    )
  );
}

function buildMarkdownSummary(item: BriefSubmission): string {
  const p = item.payload;
  const domain = p.domainChoice === 'other' ? `${p.customDomain} (personalizado)` : p.domainChoice;
  const catalogLabel =
    p.catalogMode === 'keep-demo'
      ? 'Mantener ejemplos de la demo'
      : p.catalogMode === 'customize'
        ? `Personalizar (${p.catalogFocus || 'sin detalle'})`
        : 'Versión resumida';
  const promoLabel =
    p.promoChoice === 'keep-30'
      ? 'Mantener 30% OFF en instalación'
      : p.promoChoice === 'change'
        ? `Cambiar por: ${p.customPromoText || '(sin especificar)'}`
        : 'Quitar barra de promoción';

  return [
    `# Brief SP STEELPARTS · ${item.id}`,
    `- Fecha: ${formatDate(item.submittedAt)}`,
    `- Diseño: ${item.designChosen}`,
    '',
    '## 1. Contacto',
    `- Nombre: ${p.contactName}${p.contactRole ? ` (${p.contactRole})` : ''}`,
    `- Teléfono/WhatsApp: ${p.contactPhone || '—'}`,
    `- Correo: ${p.contactEmail || '—'}`,
    '',
    '## 2. Dominio elegido',
    `- ${domain}`,
    '',
    '## 3. Marca e identidad',
    `- Nombre comercial: ${p.brandDisplayName}`,
    `- Subtítulo/eslogan: ${p.brandTagline || '—'}`,
    `- Entrega de logo IMPI: ${p.logoDeliveryMethod}`,
    `- Archivos adjuntos: ${item.assets.length > 0 ? item.assets.map((a) => `${a.role}: ${a.originalName}`).join(', ') : 'Ninguno'}`,
    '',
    '## 4. Contenido Landing Page',
    `- Servicios: ${p.selectedServices.join('; ') || '—'}`,
    `- Notas de servicios: ${p.servicesNotes || '—'}`,
    `- Catálogo: ${catalogLabel}`,
    `- Promoción superior: ${promoLabel}`,
    `- Diferenciadores: ${p.highlights.join('; ') || '—'}`,
    `- Idioma: ${p.languageMode === 'bilingual' ? 'Bilingüe (ES + EN)' : 'Solo Español'}`,
    '',
    '## 5. Datos públicos confirmados',
    `- WhatsApp cotizaciones: ${p.publicWhatsapp}`,
    `- Oficina: ${p.publicOfficePhone}`,
    `- Correo público: ${p.publicEmail}`,
    `- Dirección: ${p.publicAddress}`,
    `- Horario L-V: ${p.publicHoursWeek}`,
    `- Horario Fin de semana: ${p.publicHoursSat}`,
    `- Pagos: ${p.publicPayments}`,
    `- Instagram: ${p.publicInstagram}`,
    `- Facebook: ${p.publicFacebook}`,
    '',
    '## 6. Objetivos y notas extra',
    `- Prioridades: ${p.primaryGoals.join('; ') || '—'}`,
    `- Comentarios adicionales: ${p.extraSectionsOrNotes || '—'}`,
  ].join('\n');
}

export const BriefAdmin: React.FC = () => {
  const [adminKey, setAdminKey] = useState('');
  const [keyInput, setKeyInput] = useState('');
  const [briefs, setBriefs] = useState<BriefSubmission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchBriefs = useCallback(async (keyToUse: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/brief', {
        headers: { 'x-admin-key': keyToUse },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        briefs?: BriefSubmission[];
        error?: string;
      };
      if (!res.ok || !data.ok) {
        if (res.status === 401) {
          sessionStorage.removeItem(SESSION_KEY);
          setAdminKey('');
        }
        throw new Error(data.error || 'No se pudieron cargar las respuestas.');
      }
      setBriefs(data.briefs || []);
      setAdminKey(keyToUse);
      sessionStorage.setItem(SESSION_KEY, keyToUse);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error de conexión.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      fetchBriefs(saved);
    }
  }, [fetchBriefs]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyInput.trim()) return;
    fetchBriefs(keyInput.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAdminKey('');
    setKeyInput('');
    setBriefs([]);
    setError(null);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(`¿Eliminar permanentemente el registro ${id}?`)) return;
    try {
      const res = await fetch(`/api/brief?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey },
      });
      if (!res.ok) {
        throw new Error('No se pudo eliminar el registro.');
      }
      setBriefs((prev) => prev.filter((b) => b.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al eliminar.');
    }
  };

  const handleCopySummary = async (item: BriefSubmission) => {
    await navigator.clipboard.writeText(buildMarkdownSummary(item));
    setCopiedId(item.id);
    setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 2200);
  };

  const handleDownloadJson = (item: BriefSubmission) => {
    const blob = new Blob([JSON.stringify(item, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fileUrl = (id: string, storedName: string, download = false) =>
    `/api/brief/file?id=${encodeURIComponent(id)}&file=${encodeURIComponent(storedName)}&key=${encodeURIComponent(adminKey)}${download ? '&download=1' : ''}`;

  if (!adminKey) {
    return (
      <div className="min-h-screen bg-[#f5f6f7] bg-light-grid flex flex-col">
        <header className="bg-[#14171b] text-white border-b border-white/10">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
            <SteelPartsLogo variant="horizontal" theme="dark" />
            <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#6EC80E]">
              Panel Privado
            </span>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12">
          <form
            onSubmit={handleLogin}
            className="w-full rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14171b] text-[#6EC80E]">
              <Lock size={22} weight="bold" />
            </div>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-tight text-[#111317]">
              Respuestas del Brief
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#5c6575]">
              Ingresa tu clave de administrador para revisar las respuestas y descargar
              los archivos enviados por el cliente.
            </p>

            {error && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                <WarningCircle size={16} weight="fill" className="shrink-0" />
                {error}
              </div>
            )}

            <div className="mt-5">
              <label
                htmlFor="adminKey"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#424955]"
              >
                Clave de acceso
              </label>
              <input
                id="adminKey"
                type="password"
                autoFocus
                required
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Ingresa tu clave..."
                className="w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#6EC80E] focus:outline-none focus:ring-2 focus:ring-[#6EC80E]/25"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full rounded-xl bg-[#14171b] px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#1f2329] disabled:opacity-60"
            >
              {loading ? 'Verificando...' : 'Entrar al panel'}
            </button>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6f7] bg-light-grid pb-16">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#14171b]/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <SteelPartsLogo variant="horizontal" theme="dark" />
            <span className="hidden rounded-md bg-[#6EC80E]/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[#6EC80E] sm:inline-block">
              Respuestas ({briefs.length})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/brief"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90 transition hover:border-[#6EC80E] hover:text-white"
            >
              Abrir formulario
              <ArrowSquareOut size={14} />
            </a>
            <button
              type="button"
              onClick={() => fetchBriefs(adminKey)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90 transition hover:border-white/35"
            >
              <ArrowClockwise size={14} className={loading ? 'animate-spin' : ''} />
              Recargar
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/75 transition hover:border-red-400/50 hover:text-red-300"
            >
              <SignOut size={14} />
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
            <WarningCircle size={18} weight="fill" />
            {error}
          </div>
        )}

        {briefs.length === 0 ? (
          <div className="rounded-2xl border border-black/10 bg-white p-10 text-center">
            <p className="font-[family-name:var(--font-display)] text-xl font-bold uppercase text-[#111317]">
              Aún no hay respuestas guardadas
            </p>
            <p className="mt-2 text-sm text-[#5c6575]">
              Cuando el cliente envíe el cuestionario en{' '}
              <a href="/brief" className="font-mono font-semibold text-[#4f9406] underline">
                /brief
              </a>
              , aparecerá aquí automáticamente con sus respuestas y archivos adjuntos.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {briefs.map((item) => {
              const p = item.payload;
              const domain =
                p.domainChoice === 'other'
                  ? `${p.customDomain} (personalizado)`
                  : p.domainChoice;

              return (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xs"
                >
                  {/* Card Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 bg-[#14171b] px-5 py-4 text-white sm:px-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#6EC80E]">
                          {item.id}
                        </span>
                        <span className="text-xs text-white/50">·</span>
                        <span className="text-xs text-white/75">
                          {formatDate(item.submittedAt)}
                        </span>
                      </div>
                      <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
                        {p.contactName}
                        {p.contactRole && (
                          <span className="ml-2 text-sm font-normal text-white/65">
                            — {p.contactRole}
                          </span>
                        )}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#6EC80E] px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-bold text-[#111317]">
                        <Globe size={14} weight="bold" />
                        {domain}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopySummary(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check size={14} weight="bold" className="text-[#6EC80E]" />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            Copiar resumen
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadJson(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                      >
                        <DownloadSimple size={14} />
                        JSON
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-400/30 bg-red-500/15 px-2.5 py-1.5 text-xs font-semibold text-red-200 transition hover:bg-red-500/30"
                        title="Eliminar registro"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-2">
                    {/* Left Column */}
                    <div className="space-y-5">
                      <div>
                        <h3 className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#4f9406]">
                          01 · Contacto y Marca
                        </h3>
                        <dl className="mt-2 space-y-1.5 text-sm">
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">WhatsApp / Tel:</dt>
                            <dd className="font-medium text-[#111317]">
                              {p.contactPhone || '—'}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Correo:</dt>
                            <dd className="font-medium text-[#111317]">
                              {p.contactEmail || '—'}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Nombre en sitio:</dt>
                            <dd className="font-semibold text-[#111317]">
                              {p.brandDisplayName}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Eslogan:</dt>
                            <dd className="text-right text-[#111317]">
                              {p.brandTagline || '—'}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#687182]">Entrega de logo IMPI:</dt>
                            <dd className="font-mono text-xs font-semibold uppercase text-[#111317]">
                              {p.logoDeliveryMethod}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div>
                        <h3 className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#4f9406]">
                          02 · Contenido de la Landing Page
                        </h3>
                        <div className="mt-2 space-y-3 text-sm">
                          <div>
                            <span className="text-xs font-semibold text-[#687182]">
                              Servicios elegidos ({p.selectedServices.length}):
                            </span>
                            <ul className="mt-1 flex flex-wrap gap-1.5">
                              {p.selectedServices.map((s) => (
                                <li
                                  key={s}
                                  className="rounded-md bg-[#f5f6f7] px-2 py-1 text-xs text-[#111317]"
                                >
                                  {s}
                                </li>
                              ))}
                            </ul>
                            {p.servicesNotes && (
                              <p className="mt-1.5 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-950">
                                <strong>Nota servicios:</strong> {p.servicesNotes}
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 gap-2 rounded-xl bg-[#f5f6f7] p-3 text-xs sm:grid-cols-2">
                            <div>
                              <span className="block font-semibold text-[#687182]">
                                Catálogo
                              </span>
                              <span className="text-[#111317]">
                                {p.catalogMode === 'keep-demo'
                                  ? 'Dejar ejemplos de la demo'
                                  : p.catalogMode === 'customize'
                                    ? 'Personalizar piezas'
                                    : 'Más resumido'}
                              </span>
                            </div>
                            <div>
                              <span className="block font-semibold text-[#687182]">
                                Idioma
                              </span>
                              <span className="text-[#111317]">
                                {p.languageMode === 'bilingual'
                                  ? 'Bilingüe (ES + EN)'
                                  : 'Solo Español'}
                              </span>
                            </div>
                            <div className="sm:col-span-2">
                              <span className="block font-semibold text-[#687182]">
                                Barra de promoción
                              </span>
                              <span className="text-[#111317]">
                                {p.promoChoice === 'keep-30'
                                  ? 'Mantener 30% OFF en instalación'
                                  : p.promoChoice === 'change'
                                    ? `Cambiar por: "${p.customPromoText}"`
                                    : 'Quitar barra de promoción'}
                              </span>
                            </div>
                          </div>

                          {p.catalogFocus && (
                            <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-950">
                              <strong>Piezas prioritarias:</strong> {p.catalogFocus}
                            </p>
                          )}

                          <div>
                            <span className="text-xs font-semibold text-[#687182]">
                              Diferenciadores:
                            </span>
                            <ul className="mt-1 flex flex-wrap gap-1.5">
                              {p.highlights.map((h) => (
                                <li
                                  key={h}
                                  className="rounded-md border border-[#6EC80E]/30 bg-[#6EC80E]/8 px-2 py-0.5 text-xs text-[#111317]"
                                >
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-5">
                      <div>
                        <h3 className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#4f9406]">
                          03 · Datos Públicos Confirmados
                        </h3>
                        <dl className="mt-2 space-y-1.5 text-xs">
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">WhatsApp público:</dt>
                            <dd className="font-mono font-semibold text-[#111317]">
                              {p.publicWhatsapp}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Teléfono oficina:</dt>
                            <dd className="font-mono font-semibold text-[#111317]">
                              {p.publicOfficePhone}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Correo público:</dt>
                            <dd className="text-[#111317]">{p.publicEmail}</dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Dirección:</dt>
                            <dd className="text-right text-[#111317]">{p.publicAddress}</dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Horario L-V:</dt>
                            <dd className="text-right text-[#111317]">{p.publicHoursWeek}</dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Horario Fin:</dt>
                            <dd className="text-right text-[#111317]">{p.publicHoursSat}</dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Pagos:</dt>
                            <dd className="text-right text-[#111317]">{p.publicPayments}</dd>
                          </div>
                          <div className="flex justify-between gap-2 border-b border-black/5 pb-1">
                            <dt className="text-[#687182]">Instagram:</dt>
                            <dd className="truncate text-[#111317]">{p.publicInstagram}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#687182]">Facebook:</dt>
                            <dd className="truncate text-[#111317]">{p.publicFacebook}</dd>
                          </div>
                        </dl>
                      </div>

                      <div>
                        <h3 className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#4f9406]">
                          04 · Objetivos y Comentarios Extra
                        </h3>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {p.primaryGoals.map((g) => (
                            <li
                              key={g}
                              className="rounded-full bg-[#14171b] px-2.5 py-1 text-[11px] font-medium text-white"
                            >
                              {g}
                            </li>
                          ))}
                        </ul>
                        {p.extraSectionsOrNotes ? (
                          <div className="mt-3 rounded-xl border border-black/10 bg-[#f9fafb] p-3 text-xs leading-relaxed text-[#111317] whitespace-pre-wrap">
                            {p.extraSectionsOrNotes}
                          </div>
                        ) : (
                          <p className="mt-2 text-xs text-[#687182]">
                            Sin comentarios adicionales.
                          </p>
                        )}
                      </div>

                      {/* Uploaded files */}
                      <div>
                        <h3 className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#4f9406]">
                          05 · Archivos Adjuntos ({item.assets.length})
                        </h3>
                        {item.assets.length === 0 ? (
                          <p className="mt-2 text-xs text-[#687182]">
                            No adjuntaron archivos en el formulario (revisar WhatsApp o
                            correo).
                          </p>
                        ) : (
                          <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {item.assets.map((asset) => (
                              <div
                                key={asset.storedName}
                                className="flex flex-col justify-between rounded-xl border border-black/10 bg-[#f9fafb] p-3"
                              >
                                {isPreviewableImage(asset) && (
                                  <div className="mb-2 flex h-24 items-center justify-center overflow-hidden rounded-lg bg-white border border-black/8 p-1">
                                    <img
                                      src={fileUrl(item.id, asset.storedName)}
                                      alt={asset.originalName}
                                      className="max-h-full max-w-full object-contain"
                                    />
                                  </div>
                                )}
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <span className="inline-block rounded bg-[#14171b] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[#6EC80E]">
                                      {asset.role === 'logo' ? 'Logo IMPI' : 'Foto taller'}
                                    </span>
                                    <p className="mt-1 truncate text-xs font-semibold text-[#111317]">
                                      <FileText
                                        size={12}
                                        className="mr-1 inline-block text-[#687182]"
                                      />
                                      {asset.originalName}
                                    </p>
                                    <p className="text-[10px] text-[#687182]">
                                      {formatBytes(asset.size)}
                                    </p>
                                  </div>
                                  <a
                                    href={fileUrl(item.id, asset.storedName, true)}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#14171b] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#4f9406]"
                                  >
                                    <DownloadSimple size={13} />
                                    Bajar
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
