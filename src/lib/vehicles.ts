export interface VehicleCardItem {
  slug: string;
  name: string;
  watermark: string;
  category: 'everyday' | 'utility';
  badge: string;
  tagline: string;
  range: string;
  topSpeed: string;
  image: string;
}

// Temporary preview data — only used while NEXT_PUBLIC_API_URL is empty
const DEV_PREVIEW_VEHICLES: VehicleCardItem[] = [
  {
    slug: 'flio-max',
    name: 'Flio Max',
    watermark: 'FLIO',
    category: 'everyday',
    badge: 'EVERYDAY ELECTRIC',
    tagline: 'More room for everyday life.',
    range: '50–300 km',
    topSpeed: 'Up to 55 km/h',
    image: '/images/vehicles/flio-max/shades/white.png',
  },
  {
    slug: 'flio-pro',
    name: 'Flio Pro',
    watermark: 'FLIO',
    category: 'everyday',
    badge: 'EVERYDAY ELECTRIC',
    tagline: 'Your everyday, electrified.',
    range: '70–150 km',
    topSpeed: 'Up to 55 km/h',
    image: '/images/vehicles/flio-pro/flioprosilver.png',
  },
  {
    slug: 'flio-neo',
    name: 'Flio Neo',
    watermark: 'NEO',
    category: 'everyday',
    badge: 'EVERYDAY ELECTRIC',
    tagline: 'A fresh take on the familiar.',
    range: '40–120 km',
    topSpeed: 'Up to 45 km/h',
    image: '/images/vehicles/flio-neo/shades/powder-blue.png',
  },
  {
    slug: 'bheem',
    name: 'Bheem',
    watermark: 'BHEEM',
    category: 'utility',
    badge: 'HEAVY UTILITY',
    tagline: 'Built to carry your daily hustle.',
    range: '60–120 km',
    topSpeed: 'Up to 45 km/h',
    image: '/images/vehicles/bheem/ozo-bheem.png',
  },
];

export async function getVehicles(): Promise<VehicleCardItem[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) return DEV_PREVIEW_VEHICLES;

  const res = await fetch(`${baseUrl}/vehicles`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}