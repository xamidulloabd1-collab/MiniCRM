/**
 * Server va brauzer uchun bir xil natija beradigan valyuta formatlash.
 * Intl.NumberFormat o'rniga qo'lda formatlaymiz — hydration mismatch bo'lmaydi.
 */
export function formatCurrency(amount: number, currency = 'UZS'): string {
  const rounded = Math.round(amount);
  const withSeparators = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const symbols: Record<string, string> = {
    UZS: 'soʻm',
    USD: '$',
    EUR: '€',
    RUB: '₽',
  };
  const symbol = symbols[currency] ?? currency;
  return `${withSeparators} ${symbol}`;
}

export function formatNumber(value: number): string {
  return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
