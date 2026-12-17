// calc.js - the "business logic" of the app.
// Pure functions (same input -> same output, no page access) are very easy to unit test.

// Throws an error if `value` is not a finite number >= min.
function assertNumber(value, name, min) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`${name} must be a number`);
  }
  if (value < min) {
    throw new RangeError(`${name} must be at least ${min}`);
  }
}

// Round to 2 decimals (cents).
function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

// How much tip for a bill? calcTip(100, 15) -> 15
export function calcTip(bill, percent) {
  assertNumber(bill, 'bill', 0);
  assertNumber(percent, 'percent', 0);
  return round2((bill * percent) / 100);
}

// How much does each person pay? splitBill(120, 4) -> 30
export function splitBill(total, people) {
  assertNumber(total, 'total', 0);
  assertNumber(people, 'people', 1);
  if (!Number.isInteger(people)) {
    throw new RangeError('people must be a whole number');
  }
  return round2(total / people);
}
