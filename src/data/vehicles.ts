export interface VehicleMakeData {
  make: string;
  models: string[];
}

export const VEHICLE_DATABASE: VehicleMakeData[] = [
  {
    make: 'Honda',
    models: ['CR-V', 'Civic', 'Accord', 'HR-V', 'Pilot', 'Odyssey', 'Fit', 'Ridgeline'],
  },
  {
    make: 'Ford',
    models: [
      'Escape',
      'F-150',
      'Explorer',
      'Focus',
      'Fusion',
      'Ranger',
      'Edge',
      'Fiesta',
      'Mustang',
      'Expedition',
      'Bronco Sport',
    ],
  },
  {
    make: 'Chevrolet',
    models: [
      'Silverado 1500',
      'Aveo',
      'Spark',
      'Beat',
      'Sonic',
      'Trax',
      'Equinox',
      'Tahoe',
      'Suburban',
      'Malibu',
      'Cruze',
      'Colorado',
      'Traverse',
    ],
  },
  {
    make: 'Nissan',
    models: [
      'NP300 / Frontier',
      'Versa',
      'March',
      'Sentra',
      'Altima',
      'X-Trail',
      'Rogue',
      'Kicks',
      'Pathfinder',
      'Tiida',
      'Urvan',
    ],
  },
  {
    make: 'Toyota',
    models: [
      'Hilux',
      'Tacoma',
      'Corolla',
      'Camry',
      'RAV4',
      'Sienna',
      'Tundra',
      '4Runner',
      'Highlander',
      'Yaris',
      'Prius',
    ],
  },
  {
    make: 'Jeep',
    models: [
      'Grand Cherokee',
      'Cherokee',
      'Wrangler',
      'Compass',
      'Patriot',
      'Renegade',
      'Gladiator',
    ],
  },
  {
    make: 'GMC',
    models: ['Sierra 1500', 'Acadia', 'Terrain', 'Yukon', 'Canyon'],
  },
  {
    make: 'Dodge / RAM',
    models: ['RAM 1500', 'RAM 2500', 'Journey', 'Charger', 'Durango', 'Grand Caravan', 'Attitude'],
  },
  {
    make: 'Mazda',
    models: ['Mazda 3', 'CX-5', 'CX-30', 'CX-9', 'Mazda 2', 'Mazda 6'],
  },
  {
    make: 'Volkswagen',
    models: ['Jetta', 'Vento', 'Virtus', 'Tiguan', 'Golf', 'Polo', 'Passat', 'Amarok'],
  },
  {
    make: 'Kia',
    models: ['Rio', 'Forte', 'Sportage', 'Seltos', 'Sorento', 'Soul'],
  },
  {
    make: 'Hyundai',
    models: ['Elantra', 'Accent', 'Tucson', 'Santa Fe', 'Creta', 'Sonata'],
  },
  {
    make: 'Mitsubishi',
    models: ['L200', 'Outlander', 'Mirage', 'Lancer', 'Eclipse Cross'],
  },
  {
    make: 'BMW',
    models: ['Serie 3', 'X3', 'X5', 'X1', 'Serie 5'],
  },
];

export const VEHICLE_YEARS: string[] = Array.from({ length: 29 }, (_, idx) =>
  String(2026 - idx)
);

export interface QuickPreset {
  id: string;
  make: string;
  model: string;
  year: string;
  serviceIndex: number;
  esLabel: string;
  enLabel: string;
}

export const POPULAR_PRESETS: QuickPreset[] = [
  {
    id: 'escape-eps',
    make: 'Ford',
    model: 'Escape',
    year: '2010',
    serviceIndex: 0,
    esLabel: 'Ford Escape · Sensor Torque EPS',
    enLabel: 'Ford Escape · EPS Torque Sensor',
  },
  {
    id: 'crv-eps',
    make: 'Honda',
    model: 'CR-V',
    year: '2019',
    serviceIndex: 0,
    esLabel: 'Honda CR-V 17-20 · Cremallera EPS',
    enLabel: 'Honda CR-V 17-20 · EPS Rack',
  },
  {
    id: 'silverado-eps',
    make: 'Chevrolet',
    model: 'Silverado 1500',
    year: '2015',
    serviceIndex: 0,
    esLabel: 'Silverado 13-16 · Cremallera EPS',
    enLabel: 'Silverado 13-16 · EPS Rack',
  },
  {
    id: 'np300-kit',
    make: 'Nissan',
    model: 'NP300 / Frontier',
    year: '2021',
    serviceIndex: 5,
    esLabel: 'Nissan NP300 · Retenes / Flechas',
    enLabel: 'Nissan NP300 · Seals / CV Axles',
  },
];

export function getModelsForMake(make: string): string[] {
  const found = VEHICLE_DATABASE.find((item) => item.make === make);
  return found ? found.models : [];
}
