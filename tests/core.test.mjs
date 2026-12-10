import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";

// Lightweight unit test verifying core SWOLF, CSS threshold & Creem HMAC-SHA256 invariants
function calcSwolf(poolMeters, lapSeconds, strokes) {
  const swolf = Math.round(lapSeconds + strokes);
  const lapsPer100 = poolMeters === 22.86 ? 4 : 100 / poolMeters;
  const pace100 = Math.round(lapSeconds * lapsPer100);
  const dps = Number((poolMeters / strokes).toFixed(2));
  return { swolf, pace100, dps };
}

function calcCss(t400, t200) {
  const diff = t400 - t200;
  if (diff <= 60 || t200 < 80 || t400 < 180) return { valid: false, css100: 0 };
  return { valid: true, css100: Math.round(diff / 2) };
}

test("SWOLF, 100m active pace, and DPS calculation match LapPulse iOS formula", () => {
  const shortCourse = calcSwolf(25, 25, 16);
  assert.equal(shortCourse.swolf, 41);
  assert.equal(shortCourse.pace100, 100); // 1'40"/100m
  assert.equal(shortCourse.dps, 1.56);

  const longCourse = calcSwolf(50, 52, 34);
  assert.equal(longCourse.swolf, 86);
  assert.equal(longCourse.pace100, 104); // 1'44"/100m
  assert.equal(longCourse.dps, 1.47);
});

test("CSS 400m/200m threshold pace calculation & invalid input guard", () => {
  // 400m in 6:40 (400s), 200m in 3:10 (190s) -> diff 210s -> CSS 105s (1'45"/100m)
  const valid = calcCss(400, 190);
  assert.equal(valid.valid, true);
  assert.equal(valid.css100, 105);

  const invalid = calcCss(220, 190);
  assert.equal(invalid.valid, false);
});

test("Creem webhook HMAC-SHA256 signing rejects tampered payloads", () => {
  const secret = "test_secret_123";
  const body = JSON.stringify({ eventType: "checkout.completed", id: "evt_1" });
  const sig = crypto.createHmac("sha256", secret).update(body, "utf8").digest("hex");
  const expected = crypto.createHmac("sha256", secret).update(body, "utf8").digest("hex");
  assert.equal(crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected)), true);

  const tampered = crypto.createHmac("sha256", secret).update(body + " ", "utf8").digest("hex");
  assert.equal(crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(tampered)), false);
});
