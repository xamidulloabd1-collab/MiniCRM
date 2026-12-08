export interface OrderLineItem {
  unitPrice: number;
  quantity: number;
  description?: string;
}

export interface OrderCalculationInput {
  items: OrderLineItem[];
  discountPercent?: number;
  discountAmount?: number;
  taxPercent?: number;
  additionalCharges?: number;
}

export interface OrderCalculationResult {
  lineTotals: number[];
  subtotal: number;
  discountApplied: number;
  discountedSubtotal: number;
  taxAmount: number;
  grandTotal: number;
}

export function calculateOrder(input: OrderCalculationInput): OrderCalculationResult {
  const {
    items,
    discountPercent = 0,
    discountAmount = 0,
    taxPercent = 0,
    additionalCharges = 0,
  } = input;

  for (const item of items) {
    if (item.unitPrice < 0) throw new Error('Narx manfiy bo\'lishi mumkin emas');
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new Error('Miqdor musbat butun son bo\'lishi kerak');
    }
  }

  const lineTotals = items.map((item) => item.unitPrice * item.quantity);
  const subtotal = lineTotals.reduce((sum, t) => sum + t, 0);

  let discountApplied = 0;
  if (discountPercent > 0) {
    discountApplied = Math.round((subtotal * discountPercent) / 100);
  }
  if (discountAmount > 0) {
    discountApplied = Math.max(discountApplied, discountAmount);
  }
  if (discountApplied > subtotal) {
    throw new Error('Chegirma subtotaldan oshmasligi kerak');
  }

  const discountedSubtotal = subtotal - discountApplied;
  const taxAmount = taxPercent > 0
    ? Math.round((discountedSubtotal * taxPercent) / 100)
    : 0;
  const grandTotal = discountedSubtotal + taxAmount + additionalCharges;

  if (grandTotal < 0) {
    throw new Error('Yakuniy summa manfiy bo\'lishi mumkin emas');
  }

  return {
    lineTotals,
    subtotal,
    discountApplied,
    discountedSubtotal,
    taxAmount,
    grandTotal,
  };
}

export function calculatePaymentStatus(
  grandTotal: number,
  payments: { amount: number; recordType: 'payment' | 'refund' }[]
): {
  netPaid: number;
  outstanding: number;
  status: 'unpaid' | 'partially_paid' | 'paid' | 'refunded' | 'partially_refunded';
} {
  const totalPayments = payments
    .filter((p) => p.recordType === 'payment')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalRefunds = payments
    .filter((p) => p.recordType === 'refund')
    .reduce((sum, p) => sum + p.amount, 0);

  const netPaid = totalPayments - totalRefunds;
  const outstanding = grandTotal - netPaid;

  let status: 'unpaid' | 'partially_paid' | 'paid' | 'refunded' | 'partially_refunded';

  if (netPaid === 0 && totalRefunds === 0) {
    status = 'unpaid';
  } else if (outstanding <= 0 && totalRefunds === 0) {
    status = 'paid';
  } else if (outstanding > 0 && netPaid > 0) {
    status = 'partially_paid';
  } else if (netPaid < 0) {
    status = 'refunded';
  } else {
    status = 'partially_refunded';
  }

  return { netPaid, outstanding, status };
}
