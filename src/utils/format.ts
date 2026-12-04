export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function clampQuantity(value: number, min = 1, max = 20): number {
  return Math.min(max, Math.max(min, value));
}
