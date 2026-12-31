export interface FlioProColor {
  id: string;
  name: string;
  swatchHex: string;
  glowRgba: string;
  image: string;
}

export interface SpecGroup {
  id: string;
  title: string;
  items: { label: string; value: string }[];
}

export const FLIO_PRO_COLORS: FlioProColor[] = [
  {
    id: "teal",
    name: "Electric Teal",
    swatchHex: "#008891",
    glowRgba: "rgba(0, 136, 145, 0.16)",
    image: "/images/vehicles/flio-pro/flio-pro-teal.png",
  },
  {
    id: "white",
    name: "Arctic White",
    swatchHex: "#F1F3F5",
    glowRgba: "rgba(17, 17, 17, 0.08)",
    image: "/images/vehicles/flio-pro/flio-pro-white.png",
  },
  {
    id: "silver",
    name: "Liquid Silver",
    swatchHex: "#B8BDC2",
    glowRgba: "rgba(148, 163, 184, 0.18)",
    image: "/images/vehicles/flio-pro/flio-pro-silver.png",
  },
  {
    id: "grey",
    name: "Graphite Grey",
    swatchHex: "#3C4043",
    glowRgba: "rgba(60, 64, 67, 0.16)",
    image: "/images/vehicles/flio-pro/flio-pro-grey.png",
  },
  {
    id: "red",
    name: "Crimson Red",
    swatchHex: "#C62828",
    glowRgba: "rgba(198, 40, 40, 0.14)",
    image: "/images/vehicles/flio-pro/flio-pro-red.png",
  },
  {
    id: "green",
    name: "Peacock Green",
    swatchHex: "#0F6B5C",
    glowRgba: "rgba(15, 107, 92, 0.16)",
    image: "/images/vehicles/flio-pro/flio-pro-green.png",
  },
  {
    id: "sage-green",
    name: "Sage Green", // or "Eucalyptus Green" / "Lime Green"
    swatchHex: "#5D916B",
    glowRgba: "rgba(93, 145, 107, 0.16)",
    image: "/images/vehicles/flio-pro/flio-pro-lime.png",
  },
];

export const FLIO_PRO_STARTING_PRICE = 109999; // Swap with actual price (INR)

export const FLIO_PRO_QUICK_SPECS = [
  { label: "IDC Range", value: "125 km" },
  { label: "Top Speed", value: "75 km/h" },
  { label: "Fast Charge", value: "0–80% in 2.5 hrs" },
];

export const FLIO_PRO_SPEC_GROUPS: SpecGroup[] = [
  {
    id: "performance",
    title: "Performance & Motor",
    items: [
      { label: "Peak Power", value: "4.2 kW" },
      { label: "Motor Type", value: "BLDC Hub / Mid-Drive" },
      { label: "0–40 km/h", value: "3.9 seconds" },
      { label: "Top Speed", value: "75 km/h" },
      { label: "Ride Modes", value: "Eco, Ride, Sport" },
    ],
  },
  {
    id: "battery",
    title: "Battery & Charging",
    items: [
      { label: "Battery Capacity", value: "3.2 kWh Lithium-ion" },
      { label: "Certified Range (IDC)", value: "125 km" },
      { label: "Home Charge (0–80%)", value: "3 hrs 45 mins" },
      { label: "Fast Charge (0–80%)", value: "2 hrs 30 mins" },
      { label: "IP Rating", value: "IP67 Water & Dust Resistant" },
    ],
  },
  {
    id: "dimensions",
    title: "Dimensions & Brakes",
    items: [
      { label: "Braking System", value: "Front Disc / Rear Drum (CBS)" },
      { label: "Front Suspension", value: "Telescopic Fork" },
      { label: "Wheel Type", value: "12-inch Alloy Wheels" },
      { label: "Ground Clearance", value: "165 mm" },
      { label: "Under-seat Storage", value: "28 Litres" },
    ],
  },
  {
    id: "warranty",
    title: "Warranty",
    items: [
      { label: "Vehicle Warranty", value: "3 Years / 36,000 km" },
      { label: "Battery Warranty", value: "5 Years / 60,000 km" },
      { label: "Charger Warranty", value: "3 Years" },
      { label: "Roadside Assistance", value: "1 Year Complimentary" },
    ],
  },
];