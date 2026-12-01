import type { APIRoute } from 'astro';
import {
  deleteBrief,
  listBriefs,
  saveBrief,
  verifyAdminKey,
  type IncomingFile,
} from '../../lib/briefStore';
import type { BriefPayload } from '../../lib/briefTypes';

export const prerender = false;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function cleanString(value: unknown, maxLen = 1200): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanStringArray(value: unknown, maxItems = 25): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((v) => cleanString(v, 200))
    .filter(Boolean)
    .slice(0, maxItems);
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const contentType = request.headers.get('content-type') || '';
    let rawPayload: Record<string, unknown> = {};
    const incomingFiles: IncomingFile[] = [];

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const rawJson = formData.get('payload');
      if (typeof rawJson !== 'string') {
        return jsonResponse({ ok: false, error: 'Faltan los datos del formulario.' }, 400);
      }
      rawPayload = JSON.parse(rawJson) as Record<string, unknown>;

      for (const item of formData.getAll('logoFiles')) {
        if (item instanceof File && item.size > 0) {
          incomingFiles.push({ role: 'logo', file: item });
        }
      }
      for (const item of formData.getAll('photoFiles')) {
        if (item instanceof File && item.size > 0) {
          incomingFiles.push({ role: 'photo', file: item });
        }
      }
    } else {
      rawPayload = (await request.json()) as Record<string, unknown>;
    }

    const contactName = cleanString(rawPayload.contactName, 140);
    const domainChoice = cleanString(rawPayload.domainChoice, 120);
    const customDomain = cleanString(rawPayload.customDomain, 140);

    if (!contactName) {
      return jsonResponse({ ok: false, error: 'Por favor escribe tu nombre.' }, 400);
    }
    if (!domainChoice) {
      return jsonResponse({ ok: false, error: 'Por favor selecciona una opción de dominio.' }, 400);
    }
    if (domainChoice === 'other' && !customDomain) {
      return jsonResponse(
        { ok: false, error: 'Escribe el dominio personalizado que tienes en mente.' },
        400
      );
    }

    const payload: BriefPayload = {
      contactName,
      contactRole: cleanString(rawPayload.contactRole, 120),
      contactPhone: cleanString(rawPayload.contactPhone, 60),
      contactEmail: cleanString(rawPayload.contactEmail, 140),

      domainChoice,
      customDomain,

      brandDisplayName: cleanString(rawPayload.brandDisplayName, 140) || 'SP STEELPARTS',
      brandTagline: cleanString(rawPayload.brandTagline, 200),
      logoDeliveryMethod:
        rawPayload.logoDeliveryMethod === 'upload' ||
        rawPayload.logoDeliveryMethod === 'email'
          ? rawPayload.logoDeliveryMethod
          : 'whatsapp',

      selectedServices: cleanStringArray(rawPayload.selectedServices),
      servicesNotes: cleanString(rawPayload.servicesNotes, 1500),
      catalogMode:
        rawPayload.catalogMode === 'customize' || rawPayload.catalogMode === 'simple'
          ? rawPayload.catalogMode
          : 'keep-demo',
      catalogFocus: cleanString(rawPayload.catalogFocus, 1500),
      promoChoice:
        rawPayload.promoChoice === 'change' || rawPayload.promoChoice === 'remove'
          ? rawPayload.promoChoice
          : 'keep-30',
      customPromoText: cleanString(rawPayload.customPromoText, 400),
      highlights: cleanStringArray(rawPayload.highlights),
      languageMode: rawPayload.languageMode === 'es-only' ? 'es-only' : 'bilingual',

      publicWhatsapp: cleanString(rawPayload.publicWhatsapp, 60),
      publicOfficePhone: cleanString(rawPayload.publicOfficePhone, 60),
      publicEmail: cleanString(rawPayload.publicEmail, 140),
      publicAddress: cleanString(rawPayload.publicAddress, 300),
      publicHoursWeek: cleanString(rawPayload.publicHoursWeek, 120),
      publicHoursSat: cleanString(rawPayload.publicHoursSat, 120),
      publicPayments: cleanString(rawPayload.publicPayments, 260),
      publicInstagram: cleanString(rawPayload.publicInstagram, 240),
      publicFacebook: cleanString(rawPayload.publicFacebook, 240),

      primaryGoals: cleanStringArray(rawPayload.primaryGoals),
      extraSectionsOrNotes: cleanString(rawPayload.extraSectionsOrNotes, 3000),
    };

    const saved = await saveBrief(payload, incomingFiles);
    return jsonResponse({
      ok: true,
      id: saved.id,
      submittedAt: saved.submittedAt,
      assetCount: saved.assets.length,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'No se pudieron guardar las respuestas.';
    return jsonResponse({ ok: false, error: message }, 400);
  }
};

export const GET: APIRoute = async ({ request, url }) => {
  const key = request.headers.get('x-admin-key') || url.searchParams.get('key');
  if (!verifyAdminKey(key)) {
    return jsonResponse({ ok: false, error: 'Clave de acceso incorrecta.' }, 401);
  }

  const briefs = await listBriefs();
  return jsonResponse({ ok: true, briefs });
};

export const DELETE: APIRoute = async ({ request, url }) => {
  const key = request.headers.get('x-admin-key') || url.searchParams.get('key');
  if (!verifyAdminKey(key)) {
    return jsonResponse({ ok: false, error: 'Clave de acceso incorrecta.' }, 401);
  }

  const id = url.searchParams.get('id') || '';
  const deleted = await deleteBrief(id);
  if (!deleted) {
    return jsonResponse({ ok: false, error: 'Registro no encontrado.' }, 404);
  }
  return jsonResponse({ ok: true, deleted: id });
};
