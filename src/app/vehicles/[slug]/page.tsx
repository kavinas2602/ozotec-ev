import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getVehicleBySlug, getVehicles } from '@/lib/vehicles';
import VehicleDetailClient from './VehicleDetailClient';

async function VehicleDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [vehicle, allVehicles] = await Promise.all([
    getVehicleBySlug(slug),
    getVehicles(),
  ]);

  if (!vehicle) {
    notFound();
  }

  const otherVehicles = allVehicles
    .filter((v) => v.slug !== vehicle.slug)
    .slice(0, 3);

  return (
    <VehicleDetailClient vehicle={vehicle} otherVehicles={otherVehicles} />
  );
}

export default function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="h-[460px] w-full rounded-2xl bg-[#EFF3EC] animate-pulse" />
        </div>
      }
    >
      <VehicleDetailContent params={params} />
    </Suspense>
  );
}