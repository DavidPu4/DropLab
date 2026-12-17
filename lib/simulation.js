import { calculateEconomics } from './domain.js';

// Keep fractional-cent fees until the end. Strip binary floating-point noise
// before comparisons so exact break-even never costs an extra cent or order.
const clean = value => Number(value.toFixed(10)) || 0;

export function simulate({ price, cost, shipping, ads, orders, feePercent, feeFixed, refundRate }) {
  const { netPerOrder } = calculateEconomics({
    sellingPrice: price, unitCost: cost, shippingCost: shipping, feePercent, feeFixed, refundRate,
  });
  if (netPerOrder == null || !Number.isFinite(ads) || ads < 0 || !Number.isSafeInteger(orders) || orders < 0) {
    throw new RangeError('Enter a positive selling price, valid costs, nonnegative ad spend and whole orders.');
  }
  const unit = clean(netPerOrder);
  const profit = clean(orders * unit - ads);
  const revenue = clean(price * orders);
  const margin = revenue > 0 ? profit / revenue * 100 : null;
  const breakEven = ads === 0 ? 0 : unit > 0 ? Math.max(1, Math.ceil(clean(ads / unit))) : null;

  // Solve for a selling price at the current order count, rounding up to
  // the next cent only if the previous cent would leave a loss.
  const retained = clean((100 - feePercent - refundRate) / 100);
  let breakEvenPrice = null;
  if (orders > 0) {
    const expenses = cost + shipping + feeFixed + ads / orders;
    if (retained > 0) breakEvenPrice = Math.max(1, Math.ceil(clean(100 * expenses / retained))) / 100;
    else if (retained === 0 && expenses === 0) breakEvenPrice = 0.01;
  }

  return { unit, profit, revenue, margin, breakEven, breakEvenPrice };
}
