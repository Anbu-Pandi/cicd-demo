// Unit tests using Node's built-in test runner (no npm packages needed).
// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcTip, splitBill } from '../src/calc.js';

test('calcTip: 15% of 100 is 15', () => {
  assert.equal(calcTip(100, 15), 15);
});

test('calcTip: rounds to 2 decimals', () => {
  assert.equal(calcTip(33.33, 18), 6);   // 5.9994 -> 6.00
  assert.equal(calcTip(10.1, 15), 1.52); // 1.515 -> 1.52
});

test('calcTip: 0% tip is 0', () => {
  assert.equal(calcTip(50, 0), 0);
});

test('calcTip: negative bill is rejected', () => {
  assert.throws(() => calcTip(-5, 10), RangeError);
});

test('calcTip: non-number input is rejected', () => {
  assert.throws(() => calcTip('abc', 10), TypeError);
  assert.throws(() => calcTip(NaN, 10), TypeError);
});

test('splitBill: 120 between 4 people is 30', () => {
  assert.equal(splitBill(120, 4), 30);
});

test('splitBill: rounds to cents', () => {
  assert.equal(splitBill(100, 3), 33.33);
});

test('splitBill: zero people is rejected', () => {
  assert.throws(() => splitBill(100, 0), RangeError);
});

test('splitBill: fractional people is rejected', () => {
  assert.throws(() => splitBill(100, 2.5), /whole number/);
});
