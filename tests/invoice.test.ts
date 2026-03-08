import { describe, it, expect } from 'vitest';
import { calcInvoice } from '../src/services/invoice.service';

describe('calcInvoice', () => {
  it('calculates MONTHLY invoice with SAVE10 promo and 1 canceled class', () => {
    const result = calcInvoice({
      courseType: 'MONTHLY',
      basePrice: 1_500_000,
      months: 2,
      promoCode: 'SAVE10',
      canceledClasses: 1,
      refundPerClass: 40_000,
    });

    expect(result.subtotal).toBe(3_000_000);
    expect(result.discount).toBe(300_000);
    expect(result.refund).toBe(40_000);
    expect(result.total).toBe(2_660_000);
  });

  it('calculates FULL_COURSE invoice with FLAT50K promo', () => {
    const result = calcInvoice({
      courseType: 'FULL_COURSE',
      basePrice: 5_000_000,
      promoCode: 'FLAT50K',
      canceledClasses: 0,
      refundPerClass: 0,
    });

    expect(result.subtotal).toBe(5_000_000);
    expect(result.discount).toBe(50_000);
    expect(result.refund).toBe(0);
    expect(result.total).toBe(4_950_000);
  });

  it('calculates invoice with no promo code', () => {
    const result = calcInvoice({
      courseType: 'MONTHLY',
      basePrice: 1_000_000,
      months: 1,
      promoCode: null,
      canceledClasses: 0,
      refundPerClass: 0,
    });

    expect(result.subtotal).toBe(1_000_000);
    expect(result.discount).toBe(0);
    expect(result.refund).toBe(0);
    expect(result.total).toBe(1_000_000);
  });

  it('applies Math.floor to SAVE10 discount', () => {
    const result = calcInvoice({
      courseType: 'MONTHLY',
      basePrice: 333_333,
      months: 1,
      promoCode: 'SAVE10',
      canceledClasses: 0,
      refundPerClass: 0,
    });

    expect(result.discount).toBe(33_333);
    expect(result.total).toBe(333_333 - 33_333);
  });

  it('clamps FLAT50K discount to subtotal when subtotal is small', () => {
    const result = calcInvoice({
      courseType: 'MONTHLY',
      basePrice: 20_000,
      months: 1,
      promoCode: 'FLAT50K',
      canceledClasses: 0,
      refundPerClass: 0,
    });

    expect(result.discount).toBe(20_000);
    expect(result.total).toBe(0);
  });

  it('clamps total to 0 when refund exceeds remaining amount', () => {
    const result = calcInvoice({
      courseType: 'MONTHLY',
      basePrice: 100_000,
      months: 1,
      promoCode: null,
      canceledClasses: 5,
      refundPerClass: 50_000,
    });

    expect(result.refund).toBe(250_000);
    expect(result.total).toBe(0);
  });

  it('ignores months for FULL_COURSE and uses basePrice directly as subtotal', () => {
    const result = calcInvoice({
      courseType: 'FULL_COURSE',
      basePrice: 2_000_000,
      months: 99,
      promoCode: null,
      canceledClasses: 0,
      refundPerClass: 0,
    });

    expect(result.subtotal).toBe(2_000_000);
    expect(result.total).toBe(2_000_000);
  });

  it('multiplies basePrice × months for MONTHLY subtotal (3 months)', () => {
    const result = calcInvoice({
      courseType: 'MONTHLY',
      basePrice: 1_200_000,
      months: 3,
      promoCode: null,
      canceledClasses: 0,
      refundPerClass: 0,
    });

    expect(result.subtotal).toBe(3_600_000);
    expect(result.total).toBe(3_600_000);
  });

  it('throws when courseType is MONTHLY and months is not provided', () => {
    expect(() =>
      calcInvoice({
        courseType: 'MONTHLY',
        basePrice: 500_000,
        promoCode: null,
        canceledClasses: 0,
        refundPerClass: 0,
      }),
    ).toThrow();
  });

  it('throws when months is 4 for MONTHLY', () => {
    expect(() =>
      calcInvoice({
        courseType: 'MONTHLY',
        basePrice: 500_000,
        months: 4,
        promoCode: null,
        canceledClasses: 0,
        refundPerClass: 0,
      }),
    ).toThrow();
  });

  it('throws when basePrice is negative', () => {
    expect(() =>
      calcInvoice({
        courseType: 'FULL_COURSE',
        basePrice: -1,
        promoCode: null,
        canceledClasses: 0,
        refundPerClass: 0,
      }),
    ).toThrow();
  });

  it('throws for an unrecognised promoCode', () => {
    expect(() =>
      calcInvoice({
        courseType: 'FULL_COURSE',
        basePrice: 1_000_000,
        promoCode: 'INVALID50' as any,
        canceledClasses: 0,
        refundPerClass: 0,
      }),
    ).toThrow();
  });
});
