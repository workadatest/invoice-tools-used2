// Invoice math used by the demo page and by other tools.
// All money is handled in integer cents to avoid floating-point drift.

export function toCents(amount) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    throw new TypeError("amount must be a finite number");
  }
  return Math.round(amount * 100);
}

export function lineTotal({ unitPrice, quantity }) {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError("quantity must be a non-negative integer");
  }
  return toCents(unitPrice) * quantity;
}

export function subtotal(lines) {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

export function applyDiscount(cents, percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError("discount must be between 0 and 100");
  }
  return Math.round(cents * (1 - percent / 100));
}

export function addTax(cents, ratePercent) {
  if (ratePercent < 0) {
    throw new RangeError("tax rate cannot be negative");
  }
  return Math.round(cents * (1 + ratePercent / 100));
}

export function invoiceTotal(lines, { discountPercent = 0, taxPercent = 0 } = {}) {
  const afterDiscount = applyDiscount(subtotal(lines), discountPercent);
  return addTax(afterDiscount, taxPercent);
}

export function formatCents(cents, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}
