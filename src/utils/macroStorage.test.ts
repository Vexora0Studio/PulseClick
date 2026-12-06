import test from 'node:test';
import assert from 'node:assert/strict';
import { ClickType } from '../types/clicker';
import {
  DEFAULT_MACRO_PRESETS,
  exportMacroPresetJson,
  normalizeMacroSteps,
  validateMacroPresetJson,
} from './macroStorage';

test('normalizeMacroSteps renumbers order sequentially and clamps percentages/delays', () => {
  const normalized = normalizeMacroSteps([
    {
      id: 'a',
      order: 99,
      xPercent: -10,
      yPercent: 120,
      clickType: ClickType.Single,
      waitAfterMs: 2,
      label: 'First',
    },
    {
      id: 'b',
      order: 42,
      xPercent: 50,
      yPercent: 50,
      clickType: ClickType.Double,
      waitAfterMs: 300,
      label: 'Second',
    },
  ]);

  assert.equal(normalized[0].order, 1);
  assert.equal(normalized[0].xPercent, 4);
  assert.equal(normalized[0].yPercent, 94);
  assert.equal(normalized[0].waitAfterMs, 10);
  assert.equal(normalized[1].order, 2);
});

test('validateMacroPresetJson validates exported preset and rejects bad payloads', () => {
  const raw = exportMacroPresetJson(DEFAULT_MACRO_PRESETS[0]);
  const validResult = validateMacroPresetJson(raw);
  assert.equal(validResult.ok, true);
  if (validResult.ok) {
    assert.equal(validResult.preset.name, DEFAULT_MACRO_PRESETS[0].name);
    assert.equal(validResult.preset.steps.length, 3);
  }

  const badJson = validateMacroPresetJson('{not valid json');
  assert.deepEqual(badJson, { ok: false, errorKey: 'invalidJson' });

  const badSchema = validateMacroPresetJson(JSON.stringify({ name: 'Empty', steps: [] }));
  assert.deepEqual(badSchema, { ok: false, errorKey: 'invalidSchema' });
});
