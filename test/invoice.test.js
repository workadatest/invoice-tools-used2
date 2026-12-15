import { test } from "node:test";
import assert from "node:assert/strict";
import {
  toCents,
  lineTotal,
  subtotal,
  applyDiscount,
  addTax,
  invoiceTotal,
  formatCents,
} from "../src/invoice.js";

const lines = [
  { unitPrice: 19.99, quantity: 3 },
  { unitPrice: 4.5, quantity: 10 },
  { unitPrice: 120, quantity: 1 },
];

test("toCents rounds to whole cents", () => {
  assert.equal(toCents(19.99), 1999);
  assert.equal(toCents(0.1 + 0.2), 30);
});

test("toCents rejects non-numbers", () => {
  assert.throws(() => toCents("12"), TypeError);
});

test("lineTotal multiplies price by quantity", () => {
  assert.equal(lineTotal({ unitPrice: 19.99, quantity: 3 }), 5997);
});

test("lineTotal rejects fractional quantities", () => {
  assert.throws(() => lineTotal({ unitPrice: 5, quantity: 1.5 }), RangeError);
});

test("subtotal sums every line", () => {
  assert.equal(subtotal(lines), 22497);
});

test("applyDiscount takes a percentage off", () => {
  assert.equal(applyDiscount(10000, 15), 8500);
  assert.throws(() => applyDiscount(10000, 120), RangeError);
});

test("addTax adds a percentage on top", () => {
  assert.equal(addTax(10000, 8.25), 10825);
});

test("invoiceTotal applies discount before tax", () => {
  assert.equal(invoiceTotal(lines, { discountPercent: 10, taxPercent: 8.25 }), 21917);
});

test("formatCents renders US dollars", () => {
  assert.equal(formatCents(21917), "$219.17");
});
