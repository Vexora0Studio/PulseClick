import test from 'node:test';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { ClickType, type ExtensionConfig } from '../types/clicker';
import {
  buildExtensionFiles,
  generateBookmarkletCode,
  generateChromeExtensionZip,
} from './codeGenerators';

const sampleConfig: ExtensionConfig = {
  intervalMs: 85,
  jitterPercent: 15,
  clickType: ClickType.Double,
  hotkey: 'Ctrl+Shift+X',
  targetMode: 'selector',
  cssSelector: '#submit-btn',
  coordX: 400,
  coordY: 300,
  maxClicks: 50,
};

test('generateBookmarkletCode compiles valid javascript: URI with configured values', () => {
  const code = generateBookmarkletCode(sampleConfig);
  assert.equal(code.startsWith('javascript:(function(){'), true);
  assert.equal(code.includes('#submit-btn'), true);
  assert.equal(code.includes('base=85'), true);
  assert.equal(code.includes('jit=15'), true);
  assert.equal(code.includes('cap=50'), true);
  assert.equal(code.includes("e.ctrlKey && e.shiftKey"), true);
});

test('buildExtensionFiles & generateChromeExtensionZip produce valid Manifest V3 archive', async () => {
  const files = buildExtensionFiles(sampleConfig);
  const manifest = JSON.parse(files['manifest.json']);
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.background.service_worker, 'background.js');
  assert.equal(manifest.action.default_popup, 'popup.html');

  const blob = await generateChromeExtensionZip(sampleConfig);
  assert.equal(blob.size > 500, true);

  const buffer = await blob.arrayBuffer();
  const unzipped = await JSZip.loadAsync(buffer);
  assert.ok(unzipped.file('manifest.json'));
  assert.ok(unzipped.file('content.js'));
  assert.ok(unzipped.file('popup.html'));
  assert.ok(unzipped.file('popup.js'));
  assert.ok(unzipped.file('background.js'));
});
