export interface CurrencyBreakdown {
  sovereigns: number;
  silvers: number;
  remainderCoppers: number;
}

export function splitCurrency(totalCoppers: number): CurrencyBreakdown {
  const safe = Math.max(0, Math.floor(totalCoppers));
  const sovereigns = Math.floor(safe / 10000);
  const afterSovereigns = safe % 10000;
  const silvers = Math.floor(afterSovereigns / 100);
  const remainderCoppers = afterSovereigns % 100;
  return { sovereigns, silvers, remainderCoppers };
}

export function formatCurrency(totalCoppers: number): string {
  const { sovereigns, silvers, remainderCoppers } = splitCurrency(totalCoppers);
  const parts: string[] = [];
  if (sovereigns > 0) parts.push(`${sovereigns}g`);
  if (silvers > 0 || sovereigns > 0) parts.push(`${silvers}s`);
  parts.push(`${remainderCoppers}c`);
  return parts.join(' ');
}
