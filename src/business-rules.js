// Generic demonstration rules only; not connected to C&A&K systems.
export function validateOrder(product, quantity) {
  if (!product || product.archived) return { ok: false, reason: "PRODUCT_UNAVAILABLE" };
  if (!Number.isInteger(quantity) || quantity <= 0) return { ok: false, reason: "INVALID_QUANTITY" };
  if (!Number.isInteger(product.stock) || product.stock < quantity) {
    return { ok: false, reason: "INSUFFICIENT_STOCK" };
  }
  return { ok: true };
}

export function remainingStock(currentStock, quantity) {
  if (!Number.isInteger(currentStock) || currentStock < 0) throw new TypeError("Invalid stock");
  if (!Number.isInteger(quantity) || quantity <= 0) throw new TypeError("Invalid quantity");
  if (quantity > currentStock) throw new RangeError("Insufficient stock");
  return currentStock - quantity;
}

export function validatePayment(payment, orderTotal) {
  if (!Number.isFinite(orderTotal) || orderTotal <= 0) return false;
  if (!payment || !Number.isFinite(payment.amount) || payment.amount <= 0) return false;
  return payment.amount === orderTotal && payment.status === "confirmed";
}

export function canModifyConfirmedPayment(payment) {
  return payment?.status !== "confirmed";
}
