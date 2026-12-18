import type { VehicleCardItem } from '@/app/vehicles/VehiclesClient';

export interface SpecEntry {
  value: string;
  note?: string;
}

export interface VehicleColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface VehicleVariant {
  name: string;
  price?: string;
  range: string;
  topSpeed: string;
  battery?: string;
  chargingTime?: string;
}

export interface VehicleHighlight {
  title: string;
  description: string;
  image?: string;
}

export interface VehicleDetail extends VehicleCardItem {
  description: string;
  gallery: string[];
  colors: VehicleColorOption[];
  variants: VehicleVariant[];
  specs: Record<string, SpecEntry>;
  highlights: VehicleHighlight[];
  brochureUrl?: string;
}

// Temporary preview data — only used while NEXT_PUBLIC_API_URL is empty
const DEV_PREVIEW_VEHICLES: VehicleDetail[] = [
  {
    slug: 'flio-max',
    name: 'Flio Max',
    watermark: 'FLIO',
    category: 'everyday',
    badge: 'EVERYDAY ELECTRIC',
    tagline: 'More room for everyday life.',
    description:
      'Make space for your daily plans with Flio Max. A familiar scooter layout, under-seat storage and a choice of battery configurations let you explore an electric ride around your routine.',
    range: '50–300 km',
    topSpeed: 'Up to 55 km/h',
    image: '/images/vehicles/flio-max.png',
    gallery: [
      '/images/vehicles/flio-max.png',
      '/images/vehicles/flio-max-side.png',
      '/images/vehicles/flio-max-rear.png',
    ],
    colors: [
      {
        name: 'Metallic Lavender',
        hex: '#9E82A8',
        bgHex: '#C5B0CD',
        image: '/images/vehicles/flio-max.png',
      },
      {
        name: 'Glacier White',
        hex: '#F4F5F4',
        bgHex: '#EEF1F2',
        image: '/images/vehicles/flio-max.png',
      },
      {
        name: 'Midnight Blue',
        hex: '#1E3557',
        bgHex: '#465D7E',
        image: '/images/vehicles/flio-max.png',
      },
      {
        name: 'Forest Green',
        hex: '#1F4532',
        bgHex: '#4D735F',
        image: '/images/vehicles/flio-max.png',
      },
    ],
    variants: [
      {
        id: 'standard',
        name: 'Standard',
        price: '₹89,999',
        range: '85 km',
        topSpeed: '45 km/h',
        battery: '2.0 kWh Lithium',
        chargingTime: '4–5 hours',
        specs: {
          'IDC range': {
            value: '85 km',
            note: 'Standard single-battery configuration.',
          },
          Battery: {
            value: '2.0 kWh',
            note: 'Removable lithium-ion battery pack.',
          },
          'Top speed': {
            value: '45 km/h',
            note: 'City-tuned everyday mode.',
          },
          'Standard charging': {
            value: '4–5 hours',
            note: '0–100% using standard home charger.',
          },
        },
      },
      {
        id: 'pro',
        name: 'Long Range',
        price: '₹1,14,999',
        range: '150 km',
        topSpeed: '55 km/h',
        battery: '3.5 kWh Lithium',
        chargingTime: '5–6 hours',
        specs: {
          'IDC range': {
            value: '150 km',
            note: 'Extended dual-battery capable setup.',
          },
          Battery: {
            value: '3.5 kWh',
            note: 'High-density lithium-ion pack.',
          },
          'Top speed': {
            value: '55 km/h',
            note: 'Registered high-speed configuration.',
          },
          'Standard charging': {
            value: '5–6 hours',
            note: '0–100% using standard home charger.',
          },
        },
      },
    ],
    highlights: [
      { title: '34 L brochure storage capacity', description: '' },
      { title: 'Battery configuration choices', description: '' },
      { title: 'Tubeless tyres', description: '' },
    ],
    specs: {
      'IDC range': {
        value: '50–300 km',
        note: 'Manufacturer figures across battery configurations; not the range of every variant.',
      },
      Battery: {
        value: '1–5 kWh',
        note: 'Battery and dual-battery options vary by configuration; confirm current availability.',
      },
      'Top speed': {
        value: 'Up to 55 km/h',
        note: 'Registered configuration; speed and registration requirements vary by variant.',
      },
      'Standard charging': {
        value: '4–8 hours',
        note: 'Brochure: 4–6 hours for lithium; 8 hours for graphene lead-acid. Charger and battery dependent.',
      },
      'Under-seat storage': {
        value: '34 L',
        note: 'Manufacturer brochure figure; confirm space with the selected battery configuration.',
      },
      Brakes: {
        value: 'Disc / disc',
        note: 'Front and rear, as specified in the brochure.',
      },
    },
  },
];

export async function getVehicles(): Promise<VehicleCardItem[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) return DEV_PREVIEW_VEHICLES;

  const res = await fetch(`${baseUrl}/vehicles`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getVehicleBySlug(
  slug: string
): Promise<VehicleDetail | null> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    return DEV_PREVIEW_VEHICLES.find((v) => v.slug === slug) ?? null;
  }

  const res = await fetch(`${baseUrl}/vehicles/${encodeURIComponent(slug)}`, {
    cache: 'no-store',
  });
  if (!res.ok) return null;
  return res.json();
}
export interface SpecEntry {
  value: string;
  note?: string;
}

export interface VehicleColorOption {
  name: string;
  hex: string;
  bgHex?: string; // Optional soft card backdrop color
  image?: string;
}

export interface VehicleVariant {
  id: string;
  name: string;
  price?: string;
  range: string;
  topSpeed: string;
  battery?: string;
  chargingTime?: string;
  specs?: Record<string, SpecEntry>;
}