import test from 'node:test';
import assert from 'node:assert/strict';
import { ClickType, RepeatMode, type ClickerConfig } from '../types/clicker';
import { generateWindowsAhkScript, generateWindowsPs1Script } from './windowsScripts';

const sampleConfig: ClickerConfig = {
  interval: { hours: 0, minutes: 0, seconds: 0, milliseconds: 75 },
  clickType: ClickType.Double,
  repeatMode: RepeatMode.Finite,
  repeatCount: 30,
  humanizer: {
    enabled: true,
    jitterPercent: 18,
    offsetPx: 5,
  },
  stopHotkey: 'F6',
};

test('generateWindowsAhkScript embeds interval, double click, humanizer, and F6 hotkey', () => {
  const script = generateWindowsAhkScript(sampleConfig);
  assert.equal(script.includes('BaseInterval := 75'), true);
  assert.equal(script.includes('JitterPercent := 18'), true);
  assert.equal(script.includes('OffsetPx := 5'), true);
  assert.equal(script.includes('MaxClicks := 30'), true);
  assert.equal(script.includes('Click, 2'), true);
  assert.equal(script.includes('F6::'), true);
  assert.equal(script.includes('Esc::'), true);
});

test('generateWindowsPs1Script embeds interval, right-click, and F8 hotkey', () => {
  const rightCfg: ClickerConfig = {
    ...sampleConfig,
    clickType: ClickType.Right,
    repeatMode: RepeatMode.Infinite,
    humanizer: { enabled: false, jitterPercent: 15, offsetPx: 4 },
    stopHotkey: 'F8',
  };
  const ps1 = generateWindowsPs1Script(rightCfg);
  assert.equal(ps1.includes('$BaseIntervalMs = 75'), true);
  assert.equal(ps1.includes('$JitterPercent = 0'), true);
  assert.equal(ps1.includes('$MaxClicks = 0'), true);
  assert.equal(ps1.includes('$ClickType = "right"'), true);
  assert.equal(ps1.includes('$ToggleVK = 0x77'), true);
});
