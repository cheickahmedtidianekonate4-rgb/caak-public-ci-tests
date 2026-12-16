import test from "node:test";
import assert from "node:assert/strict";
import {
  validateOrder,
  remainingStock,
  validatePayment,
  canModifyConfirmedPayment
} from "../src/business-rules.js";

const available = { id: "fictional-001", stock: 5, archived: false };

test("accepts an order when stock is sufficient", () => {
  assert.deepEqual(validateOrder(available, 3), { ok: true });
});

test("rejects an order that would make stock negative", () => {
  assert.equal(validateOrder(available, 6).reason, "INSUFFICIENT_STOCK");
});

test("rejects zero, negative, and fractional quantities", () => {
  for (const quantity of [0, -1, 1.5]) {
    assert.equal(validateOrder(available, quantity).reason, "INVALID_QUANTITY");
  }
});

test("rejects archived products", () => {
  assert.equal(
    validateOrder({ ...available, archived: true }, 1).reason,
    "PRODUCT_UNAVAILABLE"
  );
});

test("rejects missing products", () => {
  assert.equal(validateOrder(null, 1).reason, "PRODUCT_UNAVAILABLE");
});

test("computes remaining stock without allowing negative inventory", () => {
  assert.equal(remainingStock(5, 3), 2);
  assert.throws(() => remainingStock(2, 3), RangeError);
});

test("rejects invalid stock values", () => {
  assert.throws(() => remainingStock(-1, 1), TypeError);
});

test("accepts only a confirmed payment matching the order total", () => {
  assert.equal(validatePayment({ amount: 250, status: "confirmed" }, 250), true);
  assert.equal(validatePayment({ amount: 249, status: "confirmed" }, 250), false);
  assert.equal(validatePayment({ amount: 250, status: "pending" }, 250), false);
});

test("prevents modification of a confirmed payment", () => {
  assert.equal(canModifyConfirmedPayment({ status: "confirmed" }), false);
  assert.equal(canModifyConfirmedPayment({ status: "pending" }), true);
});
