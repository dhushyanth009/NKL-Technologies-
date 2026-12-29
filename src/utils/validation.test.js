import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateCardTilt,
  formatUtcTimestamp,
  validateEnquiryForm
} from "./validation";
test("validateEnquiryForm accepts a complete valid enquiry payload and trims whitespace", () => {
  const result = validateEnquiryForm({
    fullName: "  Priya Nair  ",
    email: " priya.nair@meridianlogistics.com ",
    phone: "+61 412 889 204",
    company: " Meridian Logistics Pty Ltd ",
    message: "We need a custom fleet dispatch portal built with React and .NET APIs.",
    serviceInterest: "Custom Web Application Development"
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.fullName, "Priya Nair");
  assert.equal(result.sanitized.email, "priya.nair@meridianlogistics.com");
  assert.equal(result.sanitized.company, "Meridian Logistics Pty Ltd");
  assert.equal(result.sanitized.serviceInterest, "Custom Web Application Development");
});
test("validateEnquiryForm flags missing fields, malformed email, and short phone/message", () => {
  const result = validateEnquiryForm({
    fullName: "A",
    email: "not-an-email",
    phone: "123",
    company: "",
    message: "Too short"
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.equal(result.errors.company, void 0);
  assert.ok(result.errors.message);
});
test("validateEnquiryForm allows optional company field to be empty", () => {
  const result = validateEnquiryForm({
    fullName: "David Chen",
    email: "david@example.org",
    phone: "(03) 9012 4481",
    company: "",
    message: "Looking for an iOS and Android field inspection mobile app."
  });
  assert.equal(result.valid, true);
  assert.equal(result.sanitized.company, "");
});
test("calculateCardTilt clamps normalized pointer ratios within maxDegrees", () => {
  assert.deepEqual(calculateCardTilt(0, 0, 5), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(calculateCardTilt(2.5, -3, 4), { rotateX: 4, rotateY: 4 });
  assert.deepEqual(calculateCardTilt(-0.5, 0.5, 6), { rotateX: -3, rotateY: -3 });
});
test("formatUtcTimestamp formats ISO dates in deterministic UTC string", () => {
  assert.equal(formatUtcTimestamp("2026-11-24T14:05:33.000Z"), "2026-11-24 14:05 UTC");
  assert.equal(formatUtcTimestamp("invalid-date"), "UTC timestamp unavailable");
});
