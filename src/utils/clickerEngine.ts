import { MIN_INTERVAL_MS } from '../config/brand';
import type { IntervalConfig } from '../types/clicker';

/**
 * Converts hours/minutes/seconds/milliseconds into a clamped total interval in ms (>= 10ms).
 */
export function calculateTotalIntervalMs(interval: IntervalConfig): number {
  const h = Math.max(0, Math.floor(Number(interval.hours) || 0));
  const m = Math.max(0, Math.floor(Number(interval.minutes) || 0));
  const s = Math.max(0, Math.floor(Number(interval.seconds) || 0));
  const ms = Math.max(0, Math.floor(Number(interval.milliseconds) || 0));

  const total = h * 3_600_000 + m * 60_000 + s * 1_000 + ms;
  return Math.max(MIN_INTERVAL_MS, total);
}

/**
 * Applies symmetric randomized jitter (+/- jitterPercent%) while enforcing MIN_INTERVAL_MS.
 */
export function applyHumanizerDelay(
  baseMs: number,
  jitterPercent: number,
  rng: () => number = Math.random
): number {
  const safeBase = Math.max(MIN_INTERVAL_MS, baseMs);
  const clampedJitter = Math.max(0, Math.min(50, jitterPercent));
  if (clampedJitter === 0) return Math.round(safeBase);

  const ratio = (rng() * 2 - 1) * (clampedJitter / 100);
  return Math.max(MIN_INTERVAL_MS, Math.round(safeBase * (1 + ratio)));
}

/**
 * Applies micro-coordinate offset within [-offsetPx, +offsetPx] clamped to optional bounds.
 */
export function applyHumanizerOffset(
  x: number,
  y: number,
  offsetPx: number,
  bounds?: { width: number; height: number },
  rng: () => number = Math.random
): { x: number; y: number } {
  const safeOffset = Math.max(0, Math.min(25, offsetPx));
  const dx = safeOffset === 0 ? 0 : (rng() * 2 - 1) * safeOffset;
  const dy = safeOffset === 0 ? 0 : (rng() * 2 - 1) * safeOffset;

  let nextX = x + dx;
  let nextY = y + dy;

  if (bounds) {
    nextX = Math.max(8, Math.min(bounds.width - 8, nextX));
    nextY = Math.max(8, Math.min(bounds.height - 8, nextY));
  }

  return {
    x: Math.round(nextX * 10) / 10,
    y: Math.round(nextY * 10) / 10,
  };
}

/**
 * Computes rolling CPS (last 1000ms), consistency percentage (inverse CV), and 12-bar sparkline buckets.
 */
export function computeCpsStats(
  timestamps: number[],
  now: number,
  windowMs = 1000
): { currentCps: number; consistencyPercent: number; buckets: number[] } {
  const recent = timestamps.filter((t) => now - t <= windowMs && t <= now);
  const currentCps = recent.length / (windowMs / 1000);

  // Build 12 historical 250ms buckets over the last 3000ms for the sparkline
  const bucketCount = 12;
  const bucketSizeMs = 250;
  const buckets = new Array<number>(bucketCount).fill(0);
  const horizonMs = bucketCount * bucketSizeMs;

  for (const t of timestamps) {
    const age = now - t;
    if (age >= 0 && age < horizonMs) {
      const idx = bucketCount - 1 - Math.floor(age / bucketSizeMs);
      if (idx >= 0 && idx < bucketCount) {
        buckets[idx] += 1;
      }
    }
  }

  // Consistency calculation from inter-click intervals in recent window (up to last 20 clicks)
  const sample = timestamps.slice(-20);
  let consistencyPercent = 100;
  if (sample.length >= 3) {
    const gaps: number[] = [];
    for (let i = 1; i < sample.length; i += 1) {
      gaps.push(Math.max(1, sample[i] - sample[i - 1]));
    }
    const mean = gaps.reduce((acc, v) => acc + v, 0) / gaps.length;
    const variance =
      gaps.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / gaps.length;
    const stdDev = Math.sqrt(variance);
    const cv = mean > 0 ? stdDev / mean : 0;
    consistencyPercent = Math.max(0, Math.min(100, Math.round((1 - Math.min(1, cv)) * 100)));
  } else if (sample.length === 0) {
    consistencyPercent = 0;
  }

  return {
    currentCps: Math.round(currentCps * 10) / 10,
    consistencyPercent,
    buckets,
  };
}

/**
 * Formats elapsed milliseconds as MM:SS.d for crisp tabular display.
 */
export function formatDurationMs(ms: number): string {
  const safeMs = Math.max(0, Math.floor(ms));
  const totalSeconds = Math.floor(safeMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const tenths = Math.floor((safeMs % 1000) / 100);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}

/**
 * Generates an inline Web Worker Blob URL for unthrottled tick scheduling.
 */
export function createTimerWorkerScript(): string {
  return `
    let timerId = null;
    self.onmessage = function(e) {
      const { type, delayMs } = e.data || {};
      if (type === 'schedule') {
        if (timerId !== null) clearTimeout(timerId);
        timerId = setTimeout(() => {
          timerId = null;
          self.postMessage({ type: 'tick', timestamp: Date.now() });
        }, Math.max(10, Number(delayMs) || 100));
      } else if (type === 'cancel') {
        if (timerId !== null) {
          clearTimeout(timerId);
          timerId = null;
        }
      }
    };
  `;
}
