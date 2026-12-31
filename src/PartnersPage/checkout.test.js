// Run with: bun run test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_AMOUNT,
  SOURCE,
  checkoutParams,
  cleanText,
  parseDonation,
  toWallEntry,
} from "./checkout.js";

test("takes a $10,000 gift", () => {
  const d = parseDonation({ amount: 10000 });
  assert.equal(d.error, undefined);
  assert.equal(d.amount, 10000);
});

test("rejects bad amounts", () => {
  for (const amount of [0, -5, 12.5, "abc", MAX_AMOUNT + 1, undefined]) {
    assert.ok(parseDonation({ amount }).error, `expected error for ${amount}`);
  }
});

test("anonymous drops the name", () => {
  const d = parseDonation({
    amount: 25,
    wall: { name: "Sam", anonymous: true, message: "go team" },
  });
  assert.equal(d.wall.name, "");
  assert.equal(d.wall.anonymous, true);
  assert.equal(d.wall.message, "go team");
});

test("cleans and trims wall text", () => {
  assert.equal(cleanText("  hi\n\tthere\u0000 ", 60), "hi there");
  assert.equal(cleanText("x".repeat(500), 200).length, 200);
  assert.equal(cleanText(42, 60), "");
});

test("one-off checkout puts wall details on the payment, pending", () => {
  const d = parseDonation({
    amount: 50,
    wall: { name: "Aroha", message: "kia kaha", showAmount: false },
  });
  const p = checkoutParams(d, "https://kiwihacks.org");
  assert.equal(p.get("mode"), "payment");
  assert.equal(p.get("line_items[0][price_data][unit_amount]"), "5000");
  assert.equal(p.get("success_url"), "https://kiwihacks.org/partners?thanks=1");
  assert.equal(p.get("payment_intent_data[metadata][source]"), SOURCE);
  assert.equal(p.get("payment_intent_data[metadata][wall_name]"), "Aroha");
  assert.equal(p.get("payment_intent_data[metadata][wall_status]"), "pending");
  assert.equal(
    p.get("payment_intent_data[metadata][wall_show_amount]"),
    "false",
  );
  assert.equal(p.get("subscription_data[metadata][source]"), null);
});

test("monthly checkout puts wall details on the subscription", () => {
  const p = checkoutParams(
    parseDonation({ amount: 20, monthly: true }),
    "https://x.nz",
  );
  assert.equal(p.get("mode"), "subscription");
  assert.equal(
    p.get("line_items[0][price_data][recurring][interval]"),
    "month",
  );
  assert.equal(p.get("subscription_data[metadata][wall_status]"), "pending");
  assert.equal(p.get("submit_type"), null);
});

test("wall entries respect anonymous and hidden amounts", () => {
  const paid = toWallEntry(
    {
      amount_received: 2500,
      created: 1,
      metadata: {
        wall_name: "Ana",
        wall_anonymous: "true",
        wall_message: "yay",
        wall_show_amount: "false",
      },
    },
    false,
  );
  assert.deepEqual(paid, {
    name: "Anonymous",
    message: "yay",
    amount: null,
    monthly: false,
    created: 1,
  });

  const sub = toWallEntry(
    {
      created: 2,
      items: { data: [{ price: { unit_amount: 1500 } }] },
      metadata: { wall_name: "Kai", wall_show_amount: "true" },
    },
    true,
  );
  assert.equal(sub.name, "Kai");
  assert.equal(sub.amount, 15);
  assert.equal(sub.monthly, true);
});
