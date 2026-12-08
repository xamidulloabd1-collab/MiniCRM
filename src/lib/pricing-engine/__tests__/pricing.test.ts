import { describe, it, expect } from 'vitest';
import { calculateOrder, calculatePaymentStatus } from '../index';

describe('Pricing Engine', () => {
  it('TEST 1: Asosiy buyurtma', () => {
    const result = calculateOrder({
      items: [
        { unitPrice: 150000, quantity: 2 },
        { unitPrice: 500000, quantity: 1 },
      ],
    });
    expect(result.subtotal).toBe(800000);
    expect(result.grandTotal).toBe(800000);
  });

  it('TEST 2: Foizli chegirma', () => {
    const result = calculateOrder({
      items: [
        { unitPrice: 150000, quantity: 2 },
        { unitPrice: 500000, quantity: 1 },
      ],
      discountPercent: 10,
    });
    expect(result.discountApplied).toBe(80000);
    expect(result.grandTotal).toBe(720000);
  });

  it('TEST 3: Qismiy to\'lov', () => {
    const { outstanding, status } = calculatePaymentStatus(720000, [
      { amount: 300000, recordType: 'payment' },
    ]);
    expect(outstanding).toBe(420000);
    expect(status).toBe('partially_paid');
  });

  it('TEST 4: To\'liq to\'lov', () => {
    const { outstanding, status } = calculatePaymentStatus(720000, [
      { amount: 720000, recordType: 'payment' },
    ]);
    expect(outstanding).toBe(0);
    expect(status).toBe('paid');
  });

  it('TEST 5: Refund', () => {
    const { netPaid, outstanding } = calculatePaymentStatus(720000, [
      { amount: 720000, recordType: 'payment' },
      { amount: 100000, recordType: 'refund' },
    ]);
    expect(netPaid).toBe(620000);
    expect(outstanding).toBe(100000);
  });

  it('Manfiy narx rad etiladi', () => {
    expect(() =>
      calculateOrder({ items: [{ unitPrice: -100, quantity: 1 }] })
    ).toThrow();
  });

  it('Kasrli miqdor rad etiladi', () => {
    expect(() =>
      calculateOrder({ items: [{ unitPrice: 100, quantity: 1.5 }] })
    ).toThrow();
  });
});
