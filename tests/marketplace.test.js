import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const fixture = JSON.parse(
  await readFile(new URL("../fixtures/sample-marketplace.json", import.meta.url), "utf8")
);

test("fixture is explicitly fictional", () => {
  assert.match(fixture.notice, /Fictional demonstration data only/);
});

test("product identifiers are unique", () => {
  const ids = fixture.products.map((product) => product.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("product prices are positive finite numbers", () => {
  for (const product of fixture.products) {
    assert.equal(typeof product.price, "number");
    assert.ok(Number.isFinite(product.price));
    assert.ok(product.price > 0);
  }
});

test("stock values are non-negative integers", () => {
  for (const product of fixture.products) {
    assert.ok(Number.isInteger(product.stock));
    assert.ok(product.stock >= 0);
  }
});

test("archived products are excluded from the orderable list", () => {
  const orderable = fixture.products.filter((product) => !product.archived);
  assert.equal(orderable.some((product) => product.id === "demo-product-003"), false);
});

test("a zero-stock product cannot satisfy a positive quantity", () => {
  const product = fixture.products.find((item) => item.id === "demo-product-002");
  assert.ok(product);
  assert.equal(product.stock >= 1, false);
});

test("sample orders reference existing products and valid quantities", () => {
  for (const order of fixture.orders) {
    assert.ok(fixture.products.some((product) => product.id === order.productId));
    assert.ok(Number.isInteger(order.quantity));
    assert.ok(order.quantity > 0);
  }
});
