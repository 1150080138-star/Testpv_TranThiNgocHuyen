"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcInvoice = calcInvoice;
function calcInvoice(input) {
    const { courseType, basePrice, months, promoCode, canceledClasses, refundPerClass } = input;
    // ── Validate ────────────────────────────────────────────────────────────────
    if (!['MONTHLY', 'FULL_COURSE'].includes(courseType)) {
        throw new Error('courseType must be "MONTHLY" or "FULL_COURSE".');
    }
    if (typeof basePrice !== 'number' || basePrice < 0) {
        throw new Error('basePrice must be a number >= 0.');
    }
    if (typeof canceledClasses !== 'number' || !Number.isInteger(canceledClasses) || canceledClasses < 0) {
        throw new Error('canceledClasses must be an integer >= 0.');
    }
    if (typeof refundPerClass !== 'number' || refundPerClass < 0) {
        throw new Error('refundPerClass must be a number >= 0.');
    }
    if (promoCode !== null && !['SAVE10', 'FLAT50K'].includes(promoCode)) {
        throw new Error('promoCode must be "SAVE10", "FLAT50K", or null.');
    }
    if (courseType === 'MONTHLY') {
        if (months === undefined || months === null) {
            throw new Error('months is required for MONTHLY course type.');
        }
        if (!Number.isInteger(months) || months < 1 || months > 3) {
            throw new Error('months must be an integer between 1 and 3 for MONTHLY.');
        }
    }
    // ── Calculate ────────────────────────────────────────────────────────────────
    // 1. subtotal
    const subtotal = courseType === 'MONTHLY' ? basePrice * months : basePrice;
    // 2. discount (clamped to subtotal)
    let discount;
    if (promoCode === 'SAVE10') {
        discount = Math.floor(0.1 * subtotal);
    }
    else if (promoCode === 'FLAT50K') {
        discount = 50000;
    }
    else {
        discount = 0;
    }
    discount = Math.min(discount, subtotal);
    // 3. refund
    const refund = canceledClasses * refundPerClass;
    // 4. total (clamped to 0)
    const total = Math.max(0, subtotal - discount - refund);
    return { subtotal, discount, refund, total };
}
