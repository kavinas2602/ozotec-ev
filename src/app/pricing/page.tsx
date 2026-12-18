import type { Metadata } from 'next';
import PricingClient from './PricingClient';

export const metadata: Metadata = {
  title: 'Pricing | Ozotec EV',
  description:
    'Starting ex-showroom prices and estimated monthly payments across Ozotec Flio and Bheem electric vehicles.',
};

export default function PricingPage() {
  return <PricingClient />;
}