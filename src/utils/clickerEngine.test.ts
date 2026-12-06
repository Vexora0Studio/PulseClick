import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyHumanizerDelay,
  applyHumanizerOffset,
  calculateTotalIntervalMs,
  computeCpsStats,
  formatDurationMs,
} from './clickerEngine';

test('calculateTotalIntervalMs converts h/m/s/ms and clamps to >= 10ms', () => {
  assert.equal(
    calculateTotalIntervalMs({ hours: 0, minutes: 0, seconds: 0, milliseconds: 0 }),
    10
  );
  assert.equal(
    calculateTotalIntervalMs({ hours: 0, minutes: 0, seconds: 0, milliseconds: 5 }),
    10
  );
  assert.equal(
    calculateTotalIntervalMs({ hours: 0, minutes: 1, seconds: 2, milliseconds: 250 }),
    62250
  );
  assert.equal(
    calculateTotalIntervalMs({ hours: 1, minutes: 0, seconds: 0, milliseconds: 0 }),
    3_600_000
  );
});

test('applyHumanizerDelay respects jitter bounds and minimum 10ms floor', () => {
  assert.equal(applyHumanizerDelay(100, 0, () => 0.5), 100);
  // rng = 0 => -20% => 80ms
  assert.equal(applyHumanizerDelay(100, 20, () => 0), 80);
  // rng = 1 => +20% => 120ms
  assert.equal(applyHumanizerDelay(100, 20, () => 1), 120);
  // Clamped at 10ms floor
  assert.equal(applyHumanizerDelay(12, 50, () => 0), 10);
});

test('applyHumanizerOffset stays within configured radius and bounds', () => {
  const zeroed = applyHumanizerOffset(50, 50, 0, { width: 200, height: 200 }, () => 0.9);
  assert.deepEqual(zeroed, { x: 50, y: 50 });

  const clamped = applyHumanizerOffset(2, 199, 10, { width: 200, height: 200 }, () => 1);
  assert.equal(clamped.x >= 8 && clamped.x <= 192, true);
  assert.equal(clamped.y >= 8 && clamped.y <= 192, true);
});

test('computeCpsStats computes rolling CPS, 12 buckets, and consistency score', () => {
  const now = 10_000;
  // 5 clicks evenly spaced every 200ms in the last 1000ms
  const timestamps = [9100, 9300, 9500, 9700, 9900];
  const stats = computeCpsStats(timestamps, now);
  assert.equal(stats.currentCps, 5);
  assert.equal(stats.consistencyPercent, 100);
  assert.equal(stats.buckets.length, 12);
  assert.equal(
    stats.buckets.reduce((a, b) => a + b, 0),
    5
  );
});

test('formatDurationMs formats MM:SS.d cleanly', () => {
  assert.equal(formatDurationMs(0), '00:00.0');
  assert.equal(formatDurationMs(65432), '01:05.4');
});
