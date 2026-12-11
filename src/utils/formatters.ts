import { ListingPurpose } from '../types/property';

/**
 * Formats a BDT price into Bangladeshi Lakh / Crore notation for purchases,
 * or standard South Asian comma-grouped BDT per month for rentals.
 */
export function formatBdtPrice(amountBdt: number, purpose: ListingPurpose): string {
  if (purpose === ListingPurpose.Rent) {
    return `৳ ${amountBdt.toLocaleString('en-IN')} / mo`;
  }

  if (amountBdt >= 10_000_000) {
    const crore = amountBdt / 10_000_000;
    const formatted = Number.isInteger(crore) ? crore.toString() : crore.toFixed(2).replace(/\.?0+$/, '');
    return `৳ ${formatted} Crore`;
  }

  if (amountBdt >= 100_000) {
    const lakh = amountBdt / 100_000;
    const formatted = Number.isInteger(lakh) ? lakh.toString() : lakh.toFixed(1).replace(/\.0$/, '');
    return `৳ ${formatted} Lakh`;
  }

  return `৳ ${amountBdt.toLocaleString('en-IN')}`;
}

export function formatAreaSqFt(areaSqFt: number): string {
  return `${areaSqFt.toLocaleString('en-US')} sq ft`;
}

export function formatLandSize(landKatha?: number, areaSqFt?: number): string {
  if (landKatha) {
    return `${landKatha} Katha`;
  }
  if (areaSqFt) {
    return formatAreaSqFt(areaSqFt);
  }
  return '—';
}
