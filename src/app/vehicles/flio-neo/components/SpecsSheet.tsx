'use client';

interface SpecRow {
  label: string;
  value: string;
}

interface SpecSection {
  title: string;
  rows: SpecRow[];
}

const SPEC_SECTIONS: SpecSection[] = [
  {
    title: 'Overview',
    rows: [
      { label: 'Range (As Per IDC)', value: '50–300 km/c' },
      { label: 'Max Speed (Non-Reg | Reg)', value: '25 km/h | 55 km/h' },
      { label: 'Battery Capacity', value: '2 kWh – 5 kWh' },
      { label: 'Battery Options', value: 'Li-ion / LFP' },
      { label: 'Dual Battery Capacity', value: 'Yes' },
      { label: 'Charger Options', value: '3A / 4A / 5A / 10A' },
      { label: 'STD Charging', value: '4–6 Hours' },
      { label: 'Gradeability', value: '7 Degree' },
      { label: 'Reverse Speed', value: '5 km/h' },
      { label: 'Acceleration (0–40 km/h)', value: '5 Seconds' },
      { label: 'Cluster Types', value: 'STD, SMART' },
      { label: 'Remote Key', value: 'Optional' },
      { label: 'USB Charging Port', value: 'Yes' },
      { label: 'Side Stand Sensor', value: 'Yes' },
    ],
  },
  {
    title: 'Power & Performance',
    rows: [
      { label: 'Motor Type', value: 'BLDC' },
      { label: 'Motor Peak Power', value: '250W / 2.5 kW' },
      { label: 'Speed', value: '25 km/h / 55 km/h' },
      { label: 'Drive Modes', value: 'Eco / Standard / Sport / Reverse' },
      { label: 'Hill Hold Assist', value: 'Yes' },
      { label: 'Cruise Control', value: 'Yes' },
      { label: 'Power Start', value: '—' },
    ],
  },
  {
    title: 'Dimensions',
    rows: [
      { label: 'Length', value: '1905 mm' },
      { label: 'Width', value: '740 mm' },
      { label: 'Height', value: '1150 mm' },
      { label: 'Ground Clearance', value: '140 mm' },
      { label: 'Seat Length', value: '700 mm' },
      { label: 'Seat Height', value: '810 mm' },
    ],
  },
  {
    title: 'Brakes, Wheels & Suspensions',
    rows: [
      { label: 'Front Wheel', value: '12" Alloy' },
      { label: 'Rear Wheel', value: '12" Steel' },
      { label: 'Front Tyre', value: '90/90-12 Tubeless' },
      { label: 'Rear Tyre', value: '90/90-12 Tubeless' },
      { label: 'Front Suspension', value: 'Telescopic' },
      { label: 'Rear Suspension', value: 'Dual Shock Absorber' },
      { label: 'Front Brake', value: 'Disc' },
      { label: 'Rear Brake', value: 'Disc' },
    ],
  },
  {
    title: 'Battery',
    rows: [
      { label: 'Water & Dust Resistance', value: 'IP54 | IP67 Rated' },
      { label: 'Home Charging', value: 'Yes' },
    ],
  },
  {
    title: 'Cluster',
    rows: [
      { label: 'Screen Size & Type', value: '3.5 Inch Dot-Matrix Display' },
      { label: 'GSM Connectivity', value: 'Optional' },
      { label: 'Distance to Empty', value: 'Yes – On Smart' },
    ],
  },
  {
    title: 'Smart Cluster Connectivity',
    rows: [
      { label: 'Connectivity Type', value: 'Optional' },
      { label: 'Vehicle Service Reminder', value: 'Optional' },
      { label: 'Finance Due Reminder', value: 'Optional' },
    ],
  },
  {
    title: 'Lighting',
    rows: [
      { label: 'Headlamp', value: 'LED' },
      { label: 'Rear Combination Lamp & Indicators', value: 'LED' },
    ],
  },
  {
    title: 'Mobile App Features (Optional)',
    rows: [
      { label: 'Discover & Use Public Charging', value: 'Yes' },
      { label: 'Battery SOC Indicator', value: 'Yes' },
      { label: 'Vehicle Charging Status', value: 'Yes' },
      { label: 'Live Location Tracking', value: 'Optional' },
      { label: 'Navigate to Scooter', value: 'Yes' },
    ],
  },
  {
    title: 'Build Quality Info',
    rows: [
      { label: 'Boot Space', value: '22L' },
      { label: 'Chassis', value: 'Steel Tubular Frame' },
      { label: 'Lithium Battery / Charger Warranty', value: 'Up to 5 years | Up to 1 year' },
      { label: 'Graphene Battery Warranty', value: 'Up to 1 year' },
    ],
  },
];

export default function FlioNeoSpecs({
  onBookTestRide,
}: {
  onBookTestRide?: () => void;
}) {
  return (
    <section
      id="specs"
      className="w-full bg-white text-black border-t border-black/15 px-4 py-16 sm:px-10 sm:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b-2 border-black">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-black/60">
              Technical Specifications
            </p>
            <h2 className="mt-2 font-oswald text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em]">
              Flio Neo
            </h2>
          </div>

          {onBookTestRide && (
            <button
              type="button"
              onClick={onBookTestRide}
              className="h-10 px-6 rounded-full bg-black text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-black/80 transition-colors cursor-pointer self-start sm:self-auto"
            >
              Book Test Ride
            </button>
          )}
        </div>

        {/* Sectioned Spec Tables */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {SPEC_SECTIONS.map((section) => (
            <div key={section.title} className="break-inside-avoid">
              <h3 className="bg-black px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white">
                {section.title}
              </h3>

              <div className="border-x border-b border-black/20">
                {section.rows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`flex items-baseline justify-between gap-4 px-3 py-2.5 text-sm ${
                      idx !== section.rows.length - 1
                        ? 'border-b border-black/10'
                        : ''
                    }`}
                  >
                    <span className="text-black/70">{row.label}</span>
                    <span className="font-medium text-right text-black shrink-0 max-w-[55%]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-black/50">
          *Indicative figures. Confirm final specifications and availability with
          your nearest Ozotec dealer.
        </p>
      </div>
    </section>
  );
}