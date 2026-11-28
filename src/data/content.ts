export type Lang = 'es' | 'en';

export const BUSINESS = {
  name: 'SteelParts Services',
  shortName: 'STEELPARTS',
  whatsappDisplay: '664 411 4736',
  whatsappE164: '5216644114736',
  officePhoneDisplay: '664 211 1060',
  officePhoneTel: '+526642111060',
  email: 'steelparts_services@outlook.com',
  addressShort: 'Calle 8va #2433, Zona Centro',
  addressFull: 'C. 8va. Miguel Hidalgo #2433, Zona Centro, C.P. 22000, Tijuana, B.C.',
  coordinates: { lat: 32.5287575, lng: -117.028752 },
  googleMapsUrl:
    'https://www.google.com/maps/place/SteelParts+Services/data=!4m2!3m1!1s0x0:0x9e9dbe72385b4658',
  googleMapsEmbed:
    'https://www.google.com/maps?q=32.5287575,-117.028752&z=16&output=embed',
  instagramUrl: 'https://www.instagram.com/steelparts.services/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61551382269883',
  rating: '4.5',
  reviewCount: 31,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export interface PartItem {
  id: string;
  sku: string;
  category: 'eps' | 'hydraulic' | 'cv-axle' | 'pumps' | 'seals';
  condition: 'remanufactured' | 'rebuilt' | 'new';
  vehicle: string;
  years: string;
  image: string;
  spec: string;
  es: {
    name: string;
    detail: string;
    badge: string;
  };
  en: {
    name: string;
    detail: string;
    badge: string;
  };
}

export const PARTS_CATALOG: PartItem[] = [
  {
    id: 'eps-crv',
    sku: 'SP-EPS-CRV17',
    category: 'eps',
    condition: 'remanufactured',
    vehicle: 'Honda CR-V',
    years: '2017 - 2020',
    image: '/images/hero-eps-rack.jpg',
    spec: 'EPS Motor + Calibración',
    es: {
      name: 'Cremallera Electrónica Honda CR-V',
      detail: 'Unidad remanufacturada y probada en banco con módulo EPS calibrado y cubrepolvos nuevos.',
      badge: 'Remanufacturado',
    },
    en: {
      name: 'Honda CR-V Electronic Steering Rack',
      detail: 'Bench-tested remanufactured EPS rack with calibrated assist motor and new bellows.',
      badge: 'Remanufactured',
    },
  },
  {
    id: 'eps-silverado',
    sku: 'SP-EPS-SIL13',
    category: 'eps',
    condition: 'remanufactured',
    vehicle: 'Chevrolet Silverado',
    years: '2013 - 2016',
    image: '/images/hero-eps-rack.jpg',
    spec: 'Banda EPS Reforzada',
    es: {
      name: 'Cremallera Electrónica Silverado',
      detail: 'Reconstrucción completa con banda interna nueva, baleros de precisión y programación lista.',
      badge: 'Remanufacturado',
    },
    en: {
      name: 'Chevy Silverado EPS Steering Rack',
      detail: 'Full rebuild with new internal drive belt, precision bearings, and programming ready.',
      badge: 'Remanufactured',
    },
  },
  {
    id: 'eps-escape-sensor',
    sku: 'SP-TRQ-ESC09',
    category: 'eps',
    condition: 'new',
    vehicle: 'Ford Escape',
    years: '2008 - 2012',
    image: '/images/workshop-precision.jpg',
    spec: 'Torque Sensor + Calibración',
    es: {
      name: 'Sensor de Torque / Alineación EPS',
      detail: 'Instalación y calibración en taller del sensor de ángulo que controla el power steering.',
      badge: 'Especialidad',
    },
    en: {
      name: 'EPS Torque / Alignment Sensor',
      detail: 'In-shop installation and zero-point calibration for Ford Escape power steering systems.',
      badge: 'Specialty',
    },
  },
  {
    id: 'hyd-f150',
    sku: 'SP-HYD-F150',
    category: 'hydraulic',
    condition: 'rebuilt',
    vehicle: 'Ford F-150 / Jeep Grand Cherokee',
    years: '2011 - 2019',
    image: '/images/hero-eps-rack.jpg',
    spec: 'Sellos Viton + Prueba Hidráulica',
    es: {
      name: 'Cremallera Hidráulica Pick-Up y SUV',
      detail: 'Rectificado de barra, retenes de alta presión y prueba hidráulica garantizada sin fugas.',
      badge: 'Reconstruido',
    },
    en: {
      name: 'Hydraulic Steering Rack Truck & SUV',
      detail: 'Shaft resurfacing, high-pressure seals, and leak-free bench pressure testing.',
      badge: 'Rebuilt',
    },
  },
  {
    id: 'cv-versa-march',
    sku: 'SP-CV-NIS12',
    category: 'cv-axle',
    condition: 'rebuilt',
    vehicle: 'Nissan Versa / March / NP300',
    years: '2011 - 2025',
    image: '/images/service-cv-axle.jpg',
    spec: 'Junta Homocinética + Cubrepolvos',
    es: {
      name: 'Flechas Homocinéticas Completas',
      detail: 'Flechas nuevas y reconstruidas con grasa molibdeno, abrazaderas de acero y baleros balanceados.',
      badge: 'Nueva / Reconstruida',
    },
    en: {
      name: 'Complete CV Axle Half-Shafts',
      detail: 'New and rebuilt CV axles packed with moly grease, steel clamps, and balanced joints.',
      badge: 'New / Rebuilt',
    },
  },
  {
    id: 'cv-chevy-compact',
    sku: 'SP-CV-CHV15',
    category: 'cv-axle',
    condition: 'new',
    vehicle: 'Chevrolet Sonic / Spark / Beat / Aveo',
    years: '2010 - 2022',
    image: '/images/service-cv-axle.jpg',
    spec: 'Stock en Mostrador',
    es: {
      name: 'Flecha Homocinética Línea Compacta',
      detail: 'Elimina tronidos al girar y vibración al acelerar. Disponible en inventario para instalar hoy.',
      badge: 'En Stock',
    },
    en: {
      name: 'Compact Line CV Axle Assembly',
      detail: 'Eliminates turn clicking and acceleration shudder. In stock for same-day installation.',
      badge: 'In Stock',
    },
  },
  {
    id: 'pump-hydroboost',
    sku: 'SP-PMP-HYB',
    category: 'pumps',
    condition: 'rebuilt',
    vehicle: 'GMC Acadia / Silverado / Ford F-Series',
    years: '2007 - 2022',
    image: '/images/service-hydraulics.jpg',
    spec: 'Bomba Power + Hidrobooster',
    es: {
      name: 'Bombas de Power e Hidroboosters',
      detail: 'Reconstrucción y venta de bombas hidráulicas, cajas sinfín y unidades hidrobooster probadas.',
      badge: 'Reconstruido',
    },
    en: {
      name: 'Power Steering Pumps & Hydroboost',
      detail: 'Rebuilt and replacement hydraulic pumps, worm-gear boxes, and bench-tested hydroboost units.',
      badge: 'Rebuilt',
    },
  },
  {
    id: 'kit-rp2732',
    sku: 'RP2732 / RP2419',
    category: 'seals',
    condition: 'new',
    vehicle: 'Chevrolet Aveo (Barra 22mm / 23mm)',
    years: '2010 - 2017',
    image: '/images/service-hydraulics.jpg',
    spec: 'Menudeo y Mayoreo',
    es: {
      name: 'Kits de Retenes y Sellos de Cremallera',
      detail: 'Kits completos de caja, bomba de power, bujes y bandas EPS con envío a toda la República.',
      badge: 'Nuevo',
    },
    en: {
      name: 'Steering Rack Seal Kits & EPS Belts',
      detail: 'Complete rack and pump seal kits, bushings, and EPS drive belts. Retail and wholesale shipping.',
      badge: 'New',
    },
  },
  {
    id: 'kit-rp2733',
    sku: 'RP2733',
    category: 'seals',
    condition: 'new',
    vehicle: 'Nissan NP300',
    years: '2016 - 2025',
    image: '/images/service-hydraulics.jpg',
    spec: 'Kit Retenes NP300',
    es: {
      name: 'Kit de Sellos Cremallera NP300',
      detail: 'Juego de retenes de alta resistencia térmica, cubrepolvos y bujes para flotillas y talleres.',
      badge: 'Mayoreo',
    },
    en: {
      name: 'Nissan NP300 Rack Seal Kit',
      detail: 'High-temp pressure seals, steering boots, and bushings stocked for fleets and repair shops.',
      badge: 'Wholesale',
    },
  },
];

export interface ReviewItem {
  author: string;
  rating: number;
  es: {
    context: string;
    quote: string;
  };
  en: {
    context: string;
    quote: string;
  };
}

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    author: 'Israel M.',
    rating: 5,
    es: {
      context: 'Suspensión y dirección · Google Maps',
      quote:
        '“Excelente taller, súper honestos y precios justos. Realizaron un diagnóstico exhaustivo y encontraron la falla después de pasar por varios talleres.”',
    },
    en: {
      context: 'Suspension & Steering · Google Maps',
      quote:
        '“Outstanding shop, completely honest and fair pricing. Their thorough diagnostic found the exact fault after other shops only wasted my money.”',
    },
  },
  {
    author: 'Paola R.',
    rating: 5,
    es: {
      context: 'Ford Escape 2009 · Sensor de Torque EPS',
      quote:
        '“Unos genios. Llevé mi Ford Escape a las 8 AM por el sensor de torque del power steering y salió lista a las 12 PM con la pieza incluida y precio justo.”',
    },
    en: {
      context: '2009 Ford Escape · EPS Torque Sensor',
      quote:
        '“True specialists. Dropped off my Ford Escape at 8 AM for the power steering torque sensor and drove out at noon with the part included at a fair price.”',
    },
  },
  {
    author: 'Samuel G.',
    rating: 5,
    es: {
      context: 'Reconstrucción de dirección · Google Maps',
      quote:
        '“Excelente servicio y comunicación constante, te mandan videos y fotos de todo lo que van reconstruyendo. Precios justos.”',
    },
    en: {
      context: 'Steering Rebuild · Google Maps',
      quote:
        '“Great service and constant communication. They send you photos and videos of everything they rebuild step by step. Very fair pricing.”',
    },
  },
  {
    author: 'Alberto V.',
    rating: 5,
    es: {
      context: 'Diagnóstico y reparación · Google Maps',
      quote:
        '“En otros lugares me dijeron que había que bajar la transmisión. En SteelParts encontraron la falla real sin gastos innecesarios y terminaron el mismo día.”',
    },
    en: {
      context: 'Diagnostic & Repair · Google Maps',
      quote:
        '“Other shops told me I had to drop the whole transmission. SteelParts found the real issue without unnecessary work and stayed late to finish it right.”',
    },
  },
  {
    author: 'Carmen L.',
    rating: 5,
    es: {
      context: 'Cliente verificada · Google Maps',
      quote:
        '“Me recomendaron este lugar y no se equivocaron. Mi carro quedó al 100%, muy profesionales en cada detalle. Gracias a todo el equipo.”',
    },
    en: {
      context: 'Verified Customer · Google Maps',
      quote:
        '“Someone recommended this shop and they were right. My car drives like new again, truly professional work from start to finish.”',
    },
  },
  {
    author: 'Liz H.',
    rating: 5,
    es: {
      context: 'WhatsApp y taller · Google Maps',
      quote:
        '“100% recomendados desde la atención por WhatsApp hasta la entrega puntual. Honestos, responsables y con precios muy accesibles.”',
    },
    en: {
      context: 'WhatsApp & Shop Visit · Google Maps',
      quote:
        '“100% recommended from the first WhatsApp quote to on-time pickup. Honest, dependable, and very accessible pricing.”',
    },
  },
];

export const COPY = {
  es: {
    promo: {
      tag: '30% OFF INSTALACIÓN',
      text: 'Mencionando este sitio · Todo trabajo lleva Garantía por Escrito',
      cta: 'Cotizar por WhatsApp',
    },
    nav: {
      services: 'Servicios',
      catalog: 'Catálogo',
      process: 'Taller',
      reviews: 'Reseñas',
      location: 'Ubicación',
      cta: 'Cotizar ahora',
    },
    hero: {
      headlineTop: 'CREMALLERAS, FLECHAS',
      headlineBottom: 'Y SUSPENSIÓN.',
      subtext:
        'Reconstructora y taller especializado en Zona Centro, Tijuana. Diagnóstico honesto, evidencia en video por WhatsApp y garantía por escrito.',
      primaryCta: 'Cotizar ahora',
      secondaryCta: 'Ver catálogo',
      finderTitle: 'Encuentra la solución para tu auto',
      finderMake: 'Marca',
      finderModel: 'Modelo',
      finderYear: 'Año',
      finderBtn: 'Cotizar esta unidad',
      stats: [
        { value: '4.5 ★', label: 'Google Maps (31 reseñas)' },
        { value: '30% OFF', label: 'En instalación directa' },
        { value: 'Garantía', label: 'Por escrito en cada trabajo' },
      ],
    },
    services: {
      headline: 'Especialistas en tren delantero y dirección.',
      subtext:
        'Taller con elevadores y laboratorio propio para reconstruir, calibrar e instalar cremalleras, flechas y suspensión el mismo día.',
      cards: [
        {
          id: 'eps',
          title: 'Cremalleras Electrónicas, Hidráulicas y Manuales',
          description:
            'Reconstrucción en banco, unidades remanufacturadas y programación de dirección electroasistida (EPS) con sensores de torque.',
          highlights: ['Calibración EPS y sensores de ángulo', 'Cambio de bandas internas y baleros', 'Prueba hidráulica libre de fugas'],
          image: '/images/hero-eps-rack.jpg',
        },
        {
          id: 'cv',
          title: 'Flechas Homocinéticas',
          description:
            'Reparación, reconstrucción y venta de flechas nuevas con juntas balanceadas, cubrepolvos de neopreno y grasa molibdeno.',
          highlights: ['Elimina tronidos al girar', 'Juntas y soportes de cardán'],
          image: '/images/service-cv-axle.jpg',
        },
        {
          id: 'hydraulics',
          title: 'Bombas de Power e Hidroboosters',
          description:
            'Restauración de presión hidráulica en bombas, hidroboosters y cajas de dirección sinfín para autos, pick-ups y flotillas.',
          highlights: ['Kits de sellos originales', 'Cajas sinfín heavy-duty'],
          image: '/images/service-hydraulics.jpg',
        },
        {
          id: 'suspension',
          title: 'Suspensión General y Horquillas',
          description:
            'Diagnóstico real de horquillas, rótulas, bujes y baleros sin cambiar piezas que todavía sirven.',
          highlights: ['Diagnóstico honesto', 'Refacciones de línea'],
        },
        {
          id: 'b2b',
          title: 'Kits de Retenes, Flotillas y Envíos',
          description:
            'Sellos por medida, cubrepolvos y bandas EPS con precio preferencial a talleres, taxis y Ubers. Envíos a toda la República.',
          highlights: ['Precio especial a talleres y Ubers', 'Envíos a todo México'],
        },
      ],
    },
    catalog: {
      headline: 'Catálogo de piezas y reconstrucciones.',
      subtext:
        'Venta de menudeo y mayoreo en Tijuana y envíos a toda la República. Filtra por sistema o busca por modelo o código SKU.',
      searchLabel: 'Buscar vehículo o SKU',
      searchPlaceholder: 'Ej. CR-V, NP300, Aveo, RP2732...',
      allLabel: 'Todas',
      categories: {
        eps: 'Cremalleras EPS',
        hydraulic: 'Hidráulicas',
        'cv-axle': 'Flechas Homocinéticas',
        pumps: 'Bombas & Hidroboost',
        seals: 'Kits de Retenes',
      },
      inquireBtn: 'Cotizar pieza',
      emptyTitle: 'No está en la vista rápida, pero sí lo trabajamos',
      emptyBody: 'Manejamos cientos de modelos más en stock y reconstrucción inmediata.',
      emptyCta: 'Preguntar por WhatsApp',
      fleetNote: 'Precio preferencial a talleres mecánicos, taxis y flotillas Uber.',
    },
    process: {
      headline: 'Cómo trabajamos en SteelParts.',
      subtext:
        'Lo que más valoran nuestros clientes es la honestidad: te mostramos la falla real en fotos y video antes y durante la reconstrucción.',
      steps: [
        {
          num: '01',
          title: 'Diagnóstico preciso y honesto',
          body: 'Revisamos cremallera, sensores EPS, flechas y suspensión para encontrar la raíz real de la falla sin gastos innecesarios.',
        },
        {
          num: '02',
          title: 'Fotos y video por WhatsApp',
          body: 'Te enviamos evidencia visual de las piezas desmontadas y del proceso de reconstrucción en tiempo real.',
        },
        {
          num: '03',
          title: 'Banco de pruebas y calibración',
          body: 'Cada unidad se prueba bajo presión hidráulica o escáner electrónico de torque antes de montarse en tu vehículo.',
        },
        {
          num: '04',
          title: 'Entrega ágil con Garantía por Escrito',
          body: 'Sala de espera cómoda, pagos con Visa y Mastercard, y respaldo por escrito en cada trabajo.',
        },
      ],
    },
    quote: {
      headline: 'Cotizador por vehículo.',
      subtext:
        'Elige tu auto en los combos guardados o selecciona un modelo frecuente. Tu mensaje queda armado al instante para WhatsApp.',
      presetsLabel: 'Accesos rápidos frecuentes:',
      makeLabel: 'Marca',
      modelLabel: 'Modelo',
      customModelLabel: 'Escribe tu modelo',
      customModelPlaceholder: 'Ej. Lancer 2014, Civic Si...',
      otherModelOption: 'Otro modelo (escribir)...',
      yearLabel: 'Año',
      serviceLabel: 'Servicio o falla detectada',
      customerTypeLabel: 'Modalidad de atención',
      notesLabel: 'Nota adicional (opcional)',
      notesPlaceholder: 'Ej. Testigo de volante encendido, fuga de aceite o tronido al dar vuelta',
      services: [
        'Cremallera electrónica (EPS) / Sensor de torque',
        'Cremallera hidráulica o fuga de aceite',
        'Flechas homocinéticas / Tronido al girar',
        'Bomba de power / Hidrobooster / Sinfín',
        'Suspensión general / Diagnóstico',
        'Compra de refacción o Kit de retenes (Mostrador / Envío)',
      ],
      customerTypes: [
        'Instalación en taller (Particular)',
        'Taller mecánico / Mayoreo',
        'Taxi / Uber (Precio especial)',
        'Envío foráneo a la República',
      ],
      saveVehicleBtn: 'Guardar este auto',
      savedVehiclesTitle: 'Tus vehículos guardados',
      submitCta: 'Cotizar ahora',
      previewTitle: 'Mensaje listo para WhatsApp',
      promoReminder: 'Incluir promoción de 30% OFF en instalación',
      errorRequired: 'Selecciona o escribe el modelo de tu vehículo para cotizar.',
    },
    reviews: {
      headline: 'Reseñas verificadas en Google Maps.',
      subtext: '4.5 estrellas basadas en 31 opiniones reales de conductores en Tijuana y San Diego.',
      googleBtn: 'Ver en Google Maps',
    },
    location: {
      headline: 'Calle 8va #2433, Zona Centro.',
      subtext:
        'A minutos de Zona Río y garita de San Ysidro. Estacionamiento exclusivo para clientes, acceso inclusivo y sala de espera.',
      statusOpen: 'Abierto ahora',
      statusClosed: 'Cerrado ahora',
      hoursTitle: 'Horarios',
      hoursWeek: 'Lunes a Viernes',
      hoursWeekTime: '8:00 a.m. - 6:00 p.m.',
      hoursSat: 'Sábado',
      hoursSatTime: '8:00 a.m. - 3:00 p.m.',
      hoursSun: 'Domingo',
      hoursSunTime: 'Cerrado',
      addressTitle: 'Dirección',
      contactTitle: 'Contacto',
      paymentsTitle: 'Pagos aceptados',
      paymentsBody: 'Efectivo, transferencias y tarjetas de crédito/débito Visa y Mastercard.',
      directionsBtn: 'Cómo llegar',
      callBtn: 'Oficina',
    },
    footer: {
      tagline: 'SOLUCIONES DE DIRECCIÓN Y SUSPENSIÓN',
      rights: 'Todos los derechos reservados.',
      bilingualNote: 'Atención bilingüe para Tijuana y San Diego.',
    },
  },
  en: {
    promo: {
      tag: '30% OFF INSTALLATION',
      text: 'Mention this website · Every repair includes a Written Warranty',
      cta: 'WhatsApp Quote',
    },
    nav: {
      services: 'Services',
      catalog: 'Catalog',
      process: 'Workshop',
      reviews: 'Reviews',
      location: 'Location',
      cta: 'Get a Quote',
    },
    hero: {
      headlineTop: 'STEERING RACKS, AXLES',
      headlineBottom: '& SUSPENSION.',
      subtext:
        'Specialized rebuilder & shop in Downtown Tijuana, minutes from San Ysidro. Honest diagnostics, WhatsApp video updates, and written warranty.',
      primaryCta: 'Get a Quote',
      secondaryCta: 'Browse catalog',
      finderTitle: 'Find the right service for your vehicle',
      finderMake: 'Make',
      finderModel: 'Model',
      finderYear: 'Year',
      finderBtn: 'Quote this vehicle',
      stats: [
        { value: '4.5 ★', label: 'Google Maps (31 reviews)' },
        { value: '30% OFF', label: 'On direct installation' },
        { value: 'Warranty', label: 'Written on every repair' },
      ],
    },
    services: {
      headline: 'Specialists in steering and front-end systems.',
      subtext:
        'Equipped service bays and an in-house rebuilding bench to diagnose, calibrate, and install steering racks, CV axles, and suspension fast.',
      cards: [
        {
          id: 'eps',
          title: 'Electronic (EPS), Hydraulic & Manual Steering Racks',
          description:
            'Bench-tested rebuilding, remanufactured rack sales, and electronic power steering calibration including torque sensors.',
          highlights: ['EPS programming & torque sensors', 'Internal EPS belt & bearing replacement', 'Leak-free hydraulic bench testing'],
          image: '/images/hero-eps-rack.jpg',
        },
        {
          id: 'cv',
          title: 'CV Axle Half-Shafts',
          description:
            'Rebuilt and new CV axle assemblies featuring balanced joints, heavy-duty neoprene boots, and high-temp moly grease.',
          highlights: ['Eliminates turn clicking', 'CV joints & center bearings'],
          image: '/images/service-cv-axle.jpg',
        },
        {
          id: 'hydraulics',
          title: 'Power Steering Pumps & Hydroboost',
          description:
            'Restoring full hydraulic pressure across power steering pumps, hydroboost brake units, and worm-gear steering boxes.',
          highlights: ['OEM-grade seal kits', 'Heavy-duty steering gears'],
          image: '/images/service-hydraulics.jpg',
        },
        {
          id: 'suspension',
          title: 'General Suspension & Control Arms',
          description:
            'Root-cause inspection of control arms, ball joints, bushings, and wheel bearings without selling unneeded parts.',
          highlights: ['Honest inspection', 'Quality replacement parts'],
        },
        {
          id: 'b2b',
          title: 'Seal Kits, Fleets & Nationwide Shipping',
          description:
            'Rack seal kits, boots, and EPS belts stocked for drivers, auto shops, taxis, and Uber fleets with shipping across Mexico.',
          highlights: ['Special shop & Uber rates', 'Shipping across Mexico'],
        },
      ],
    },
    catalog: {
      headline: 'Parts & remanufactured units catalog.',
      subtext:
        'Retail and wholesale in Tijuana plus shipping nationwide. Filter by category or search by vehicle model or SKU.',
      searchLabel: 'Search vehicle or SKU',
      searchPlaceholder: 'e.g. CR-V, NP300, Escape, RP2732...',
      allLabel: 'All Parts',
      categories: {
        eps: 'EPS Racks',
        hydraulic: 'Hydraulic Racks',
        'cv-axle': 'CV Axles',
        pumps: 'Pumps & Hydroboost',
        seals: 'Seal Kits & Belts',
      },
      inquireBtn: 'Request part',
      emptyTitle: 'Not in quick view, but we can source or rebuild it',
      emptyBody: 'We stock hundreds of additional models and offer fast in-house rebuilding.',
      emptyCta: 'Ask on WhatsApp',
      fleetNote: 'Preferential pricing for mechanic shops, taxis, and Uber fleets.',
    },
    process: {
      headline: 'How we work at SteelParts.',
      subtext:
        'Local and cross-border drivers choose us for transparency: we send photos and videos of your repair every step of the way.',
      steps: [
        {
          num: '01',
          title: 'Honest root-cause diagnostic',
          body: 'We inspect your rack, EPS sensors, axles, and suspension thoroughly so you never pay for unnecessary replacements.',
        },
        {
          num: '02',
          title: 'WhatsApp photo & video updates',
          body: 'We send clear photos and videos of worn parts and the rebuilding process straight to your phone.',
        },
        {
          num: '03',
          title: 'Bench testing & calibration',
          body: 'Every unit passes hydraulic pressure testing or electronic torque calibration before installation.',
        },
        {
          num: '04',
          title: 'Same-day turnaround & Written Warranty',
          body: 'Indoor waiting lounge, Visa & Mastercard accepted, and every job backed by a written warranty.',
        },
      ],
    },
    quote: {
      headline: 'Vehicle quote builder.',
      subtext:
        'Select your vehicle from the saved dropdown combos or pick a popular model below. Your WhatsApp message builds live.',
      presetsLabel: 'Popular vehicles:',
      makeLabel: 'Make',
      modelLabel: 'Model',
      customModelLabel: 'Enter your model',
      customModelPlaceholder: 'e.g. Civic Si, Lancer...',
      otherModelOption: 'Other model (type)...',
      yearLabel: 'Year',
      serviceLabel: 'Service or symptom',
      customerTypeLabel: 'Service type',
      notesLabel: 'Additional notes (optional)',
      notesPlaceholder: 'e.g. EPS warning light on, fluid leak, or clicking when turning',
      services: [
        'Electronic Steering Rack (EPS) / Torque Sensor',
        'Hydraulic Steering Rack / Fluid Leak',
        'CV Axles / Clicking Noise on Turns',
        'Power Steering Pump / Hydroboost / Gearbox',
        'Suspension Repair / Diagnostic',
        'Buy Parts or Seal Kit (Counter / Shipping)',
      ],
      customerTypes: [
        'In-Shop Installation (Personal Vehicle)',
        'Auto Shop / Wholesale Order',
        'Taxi / Uber Fleet (Special Rate)',
        'Nationwide Shipping Order',
      ],
      saveVehicleBtn: 'Save this vehicle',
      savedVehiclesTitle: 'Your saved vehicles',
      submitCta: 'Get a Quote',
      previewTitle: 'Ready for WhatsApp',
      promoReminder: 'Include 30% OFF installation promo',
      errorRequired: 'Please select or enter your vehicle model to continue.',
    },
    reviews: {
      headline: 'Verified Google Maps reviews.',
      subtext: '4.5-star rating across 31 real reviews from Tijuana and San Diego drivers.',
      googleBtn: 'Open Google Maps',
    },
    location: {
      headline: 'Calle 8va #2433, Downtown Tijuana.',
      subtext:
        'Minutes from the San Ysidro border crossing and Zona Río. Dedicated customer parking, wheelchair accessible, and indoor waiting area.',
      statusOpen: 'Open now',
      statusClosed: 'Closed now',
      hoursTitle: 'Shop Hours',
      hoursWeek: 'Monday - Friday',
      hoursWeekTime: '8:00 AM - 6:00 PM',
      hoursSat: 'Saturday',
      hoursSatTime: '8:00 AM - 3:00 PM',
      hoursSun: 'Sunday',
      hoursSunTime: 'Closed',
      addressTitle: 'Address',
      contactTitle: 'Contact',
      paymentsTitle: 'Payment Methods',
      paymentsBody: 'Cash, bank transfers, and Visa / Mastercard credit & debit cards accepted.',
      directionsBtn: 'Get directions',
      callBtn: 'Office',
    },
    footer: {
      tagline: 'STEERING & SUSPENSION SOLUTIONS',
      rights: 'All rights reserved.',
      bilingualNote: 'Bilingual service for Tijuana & San Diego drivers.',
    },
  },
} as const;
