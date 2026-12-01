export interface UploadedAsset {
  role: 'logo' | 'photo';
  originalName: string;
  storedName: string;
  mimeType: string;
  size: number;
}

export interface BriefPayload {
  // 1. Contacto del responsable
  contactName: string;
  contactRole: string;
  contactPhone: string;
  contactEmail: string;

  // 2. Dominio
  domainChoice: string;
  customDomain: string;

  // 3. Marca e identidad
  brandDisplayName: string;
  brandTagline: string;
  logoDeliveryMethod: 'upload' | 'whatsapp' | 'email';

  // 4. Contenido de la landing page
  selectedServices: string[];
  servicesNotes: string;
  catalogMode: 'keep-demo' | 'customize' | 'simple';
  catalogFocus: string;
  promoChoice: 'keep-30' | 'change' | 'remove';
  customPromoText: string;
  highlights: string[];
  languageMode: 'bilingual' | 'es-only';

  // 5. Datos públicos del negocio (prellenados con la demo)
  publicWhatsapp: string;
  publicOfficePhone: string;
  publicEmail: string;
  publicAddress: string;
  publicHoursWeek: string;
  publicHoursSat: string;
  publicPayments: string;
  publicInstagram: string;
  publicFacebook: string;

  // 6. Objetivos y comentarios adicionales
  primaryGoals: string[];
  extraSectionsOrNotes: string;
}

export interface BriefSubmission {
  id: string;
  submittedAt: string;
  designChosen: string;
  payload: BriefPayload;
  assets: UploadedAsset[];
}

export const DOMAIN_OPTIONS = [
  {
    value: 'spsteelparts.com',
    label: 'spsteelparts.com',
    tag: 'Recomendado · Marca IMPI',
    note: 'Coincide exactamente con su marca registrada SP STEELPARTS.',
  },
  {
    value: 'steelpartsservices.com',
    label: 'steelpartsservices.com',
    tag: 'Disponible',
    note: 'Coincide con su nombre actual en Google Maps e Instagram.',
  },
  {
    value: 'steelpartstj.com',
    label: 'steelpartstj.com',
    tag: 'Disponible',
    note: 'Enfoque directo para clientes locales en Tijuana.',
  },
  {
    value: 'steelpartsmx.com',
    label: 'steelpartsmx.com',
    tag: 'Disponible',
    note: 'Ideal si quieren proyectar envíos a todo México.',
  },
  {
    value: 'other',
    label: 'Otra opción de dominio',
    tag: 'Personalizado',
    note: 'Escríbenos el nombre que tienes en mente y validamos disponibilidad.',
  },
] as const;

export const SERVICE_OPTIONS = [
  'Cremalleras Electrónicas (EPS) y sensores de torque',
  'Cremalleras Hidráulicas y Manuales',
  'Flechas Homocinéticas (nuevas y reconstruidas)',
  'Bombas de Power e Hidroboosters',
  'Cajas de Dirección Sinfín',
  'Suspensión General, Horquillas y Rótulas',
  'Venta de Kits de Retenes, Sellos y Bandas EPS',
  'Instalación y Diagnóstico en Taller',
] as const;

export const HIGHLIGHT_OPTIONS = [
  'Garantía por escrito en cada trabajo',
  'Fotos y videos del proceso por WhatsApp',
  'Precio especial a talleres mecánicos, taxis y Uber',
  'Envíos de refacciones a toda la República',
  'Atención a clientes de Tijuana y San Diego',
  'Sala de espera y estacionamiento para clientes',
] as const;

export const GOAL_OPTIONS = [
  'Recibir más cotizaciones directas por WhatsApp',
  'Atraer clientes de Tijuana y San Diego',
  'Posicionar la marca SP STEELPARTS de forma profesional',
  'Captar talleres mecánicos, flotillas y ventas de mayoreo',
  'Mostrar catálogo de piezas y envíos a todo México',
] as const;

export const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB per file
export const MAX_TOTAL_FILES = 8;

export const ALLOWED_EXTENSIONS = new Set([
  '.svg',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.pdf',
  '.ai',
  '.eps',
  '.zip',
]);
