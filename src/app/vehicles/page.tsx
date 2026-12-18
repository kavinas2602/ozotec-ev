import VehiclesClient from './VehiclesClient';
import { getVehicles } from '@/lib/vehicles';

export default async function VehiclesPage() {
  const vehicles = await getVehicles();

  return <VehiclesClient vehicles={vehicles} />;
}