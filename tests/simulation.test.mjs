import test from 'node:test';
import assert from 'node:assert/strict';
import { simulate } from '../lib/simulation.js';
import { validateBackup } from '../lib/importers.js';

const base = {
  price: 50, cost: 20, shipping: 5, ads: 120, orders: 10,
  feePercent: 3, feeFixed: 0.5, refundRate: 6,
};
const run = changes => simulate({ ...base, ...changes });

test('projected margin includes refunds, per-order fees, shipping and total ad spend', () => {
  assert.deepEqual(run({}), {
    unit: 20, revenue: 500, profit: 80, margin: 16, breakEven: 6, breakEvenPrice: 41.21,
  });
  assert.equal(run({ orders: 6 }).profit, 0);
  assert.equal(run({ orders: 5 }).profit, -20);
});

test('zero orders leave spend at risk and no margin or break-even selling price', () => {
  assert.deepEqual(run({ orders: 0 }), {
    unit: 20, revenue: 0, profit: -120, margin: null, breakEven: 6, breakEvenPrice: null,
  });
});

test('no positive contribution cannot recover a positive ad budget', () => {
  assert.equal(run({ cost: 40 }).breakEven, null);
  assert.equal(run({ cost: 41 }).breakEven, null);
  assert.equal(run({ cost: 41, ads: 0 }).breakEven, 0);
  assert.equal(run({ refundRate: 97 }).breakEvenPrice, null);
  assert.equal(run({ refundRate: 100 }).breakEvenPrice, null);
  assert.equal(run({ cost: 0, shipping: 0, feeFixed: 0, ads: 0, refundRate: 97 }).breakEvenPrice, 0.01);
});

test('binary rounding never adds a cent or order at an exact threshold', () => {
  const exact = { price: 0.3, cost: 0.2, shipping: 0, ads: 0.3, orders: 3, feePercent: 0, feeFixed: 0, refundRate: 0 };
  assert.deepEqual(run(exact), {
    unit: 0.1, revenue: 0.9, profit: 0, margin: 0, breakEven: 3, breakEvenPrice: 0.3,
  });
  assert.equal(run({ ...exact, cost: 0.3, ads: 0 }).unit, 0);
});

test('break-even thresholds are sufficient and minimal across sales volumes', () => {
  for (const orders of [1, 7, 17, 47, 100]) {
    const input = { price: 69.99, cost: 38.25, shipping: 5.9, feeFixed: 0.3, feePercent: 2.9, refundRate: 4, ads: 179, orders };
    const { breakEven, breakEvenPrice } = run(input);
    assert.equal(breakEven, 9);
    assert.ok(run({ ...input, orders: breakEven }).profit >= 0);
    assert.ok(run({ ...input, orders: breakEven - 1 }).profit < 0);
    assert.ok(run({ ...input, price: breakEvenPrice }).profit >= 0);
    assert.ok(run({ ...input, price: breakEvenPrice - 0.01 }).profit < 0);
  }
});

test('nonphysical or incomplete inputs do not produce estimates', () => {
  for (const invalid of [{ orders: 0.5 }, { ads: -1 }, { cost: -3 }, { feePercent: 101 }, { price: 0 }, { shipping: NaN }]) {
    assert.throws(() => run(invalid), RangeError);
  }
});

test('JSON backup keeps scenario inputs and ignores malformed projections', () => {
  const campaign = { orders: 24, ads: 350 };
  const data = { version: 1, experiments: [], criteria: {}, products: [
    { id:'sim-a', name:'Headphones', sellingPrice:69.99, unitCost:34, shippingCost:5, feeFixed:0.30, feePercent:2.9, refundRate:4, campaign },
    { id:'sim-b', name:'Invalid', campaign:{ orders:1.5, ads:-100 } },
  ]};
  const [p,bad] = validateBackup(JSON.parse(JSON.stringify(data))).products;
  assert.deepEqual(p.campaign,campaign);
  assert.equal(bad.campaign,undefined);
  const projection=simulate({...p.campaign,price:p.sellingPrice,cost:p.unitCost,shipping:p.shippingCost,feeFixed:p.feeFixed,feePercent:p.feePercent,refundRate:p.refundRate});
  assert.equal(projection.profit.toFixed(2),'270.66');
  assert.equal(projection.breakEven,14);
});
