import { describe, expect, test } from "bun:test";
import { formatDollars, toCents, validateDonation } from "./donation.js";

const valid = {
  frequency: "once",
  amount: "50",
  name: "Aroha Smith",
  email: "Aroha@Example.com",
  message: "Go team",
  showName: true,
};

describe("toCents", () => {
  test("converts whole and decimal dollars", () => {
    expect(toCents(20)).toBe(2000);
    expect(toCents("12.5")).toBe(1250);
    expect(toCents("$1,000.99")).toBe(100099);
  });

  test("rejects junk", () => {
    expect(toCents("")).toBeNull();
    expect(toCents("-5")).toBeNull();
    expect(toCents("1.234")).toBeNull();
    expect(toCents("abc")).toBeNull();
    expect(toCents("1e3")).toBeNull();
  });
});

describe("formatDollars", () => {
  test("drops cents on whole amounts", () => {
    expect(formatDollars(5000)).toBe("$50");
    expect(formatDollars(1250)).toBe("$12.50");
    expect(formatDollars(1000000)).toBe("$10,000");
  });
});

describe("validateDonation", () => {
  test("accepts a normal one-off gift and normalises it", () => {
    const result = validateDonation(valid);
    expect(result.ok).toBe(true);
    expect(result.donation).toEqual({
      frequency: "once",
      cents: 5000,
      name: "Aroha Smith",
      email: "aroha@example.com",
      message: "Go team",
      showName: true,
    });
  });

  test("accepts monthly", () => {
    expect(validateDonation({ ...valid, frequency: "monthly" }).ok).toBe(true);
  });

  test("rejects an unknown frequency", () => {
    expect(validateDonation({ ...valid, frequency: "weekly" }).ok).toBe(false);
  });

  test("enforces the minimum and maximum", () => {
    expect(validateDonation({ ...valid, amount: "4.99" }).ok).toBe(false);
    expect(validateDonation({ ...valid, amount: "5" }).ok).toBe(true);
    expect(validateDonation({ ...valid, amount: "1000" }).ok).toBe(true);
    expect(validateDonation({ ...valid, amount: "1000.01" }).ok).toBe(false);
  });

  test("needs a name and a real-looking email", () => {
    expect(validateDonation({ ...valid, name: "   " }).ok).toBe(false);
    expect(validateDonation({ ...valid, email: "nope" }).ok).toBe(false);
  });

  test("trips the honeypot", () => {
    expect(validateDonation({ ...valid, website: "http://spam" }).ok).toBe(false);
  });

  test("caps and cleans free text", () => {
    const { donation } = validateDonation({
      ...valid,
      name: "A".repeat(200),
      message: "line one\nline two\u0000" + "x".repeat(400),
    });
    expect(donation.name.length).toBe(80);
    expect(donation.message.startsWith("line one line two")).toBe(true);
    expect(donation.message.length).toBe(280);
  });

  test("only a real true shows the name", () => {
    expect(validateDonation({ ...valid, showName: "yes" }).donation.showName).toBe(false);
    expect(validateDonation({ ...valid, showName: undefined }).donation.showName).toBe(false);
  });
});
