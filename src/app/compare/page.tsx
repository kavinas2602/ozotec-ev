import type { Metadata } from 'next';
import CompareClient from './CompareClient';

export const metadata: Metadata = {
  title: 'Compare Vehicles | Ozotec EV',
  description:
    'Compare up to three Ozotec electric vehicles side by side on range, battery, speed, charging, and load capacity.',
};

export default function ComparePage() {
  return <CompareClient />;
}