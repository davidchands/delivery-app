import { vendors } from '@/data/vendors';

export const BASE_DELIVERY_FEE = 1000;
export const BLOCK_KM = 2;
export const BLOCK_FEE = 1000;
export const PARTIAL_BLOCK_FEE = 500;

/** Great-circle distance in kilometers between two [lat, lon] points */
export function distanceKm(from, to) {
  const [lat1, lon1] = from;
  const [lat2, lon2] = to;
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/** Sum of km from each cart vendor to the customer delivery point */
export function getTotalDeliveryDistanceKm(cart, customerPosition) {
  if (!customerPosition || cart.length === 0) return 0;

  const vendorIds = [...new Set(cart.map((item) => item.vendorId))];

  return vendorIds.reduce((total, vendorId) => {
    const vendor = vendors.find((v) => v.id === vendorId);
    if (!vendor?.coordinates) return total;
    return total + distanceKm(vendor.coordinates, customerPosition);
  }, 0);
}

/**
 * Stepped pricing:
 * - 0–2 km: 1,000 TZS
 * - Each additional full 2 km block: +1,000 TZS
 * - Distance between full 2 km blocks: +500 TZS
 */
export function feeFromDistanceKm(distanceKm) {
  if (distanceKm <= BLOCK_KM) return BASE_DELIVERY_FEE;

  let fee = BASE_DELIVERY_FEE;
  const remaining = distanceKm - BLOCK_KM;
  const fullBlocks = Math.floor(remaining / BLOCK_KM);
  const partialKm = remaining % BLOCK_KM;

  fee += fullBlocks * BLOCK_FEE;
  if (partialKm > 0) {
    fee += PARTIAL_BLOCK_FEE;
  }

  return fee;
}

export function calculateDeliveryFee(cart, customerPosition) {
  if (cart.length === 0) {
    return { deliveryFee: 0, distanceKm: 0 };
  }

  const distanceKm = customerPosition
    ? Math.round(getTotalDeliveryDistanceKm(cart, customerPosition) * 10) / 10
    : 0;

  const deliveryFee = customerPosition ? feeFromDistanceKm(distanceKm) : 0;

  return { deliveryFee, distanceKm };
}
