import { ClickType, type MacroPreset, type MacroStep } from '../types/clicker';

export const MACRO_STORAGE_KEY = 'pulseclick_macro_presets_v1';

export const DEFAULT_MACRO_PRESETS: MacroPreset[] = [
  {
    id: 'preset-precision-triad',
    name: 'Form & Confirm Sequence',
    loopCount: 2,
    updatedAt: 1765000000000,
    steps: [
      {
        id: 'step-1',
        order: 1,
        xPercent: 26,
        yPercent: 36,
        clickType: ClickType.Single,
        waitAfterMs: 250,
        label: 'Focus Input',
      },
      {
        id: 'step-2',
        order: 2,
        xPercent: 54,
        yPercent: 52,
        clickType: ClickType.Double,
        waitAfterMs: 320,
        label: 'Select Field',
      },
      {
        id: 'step-3',
        order: 3,
        xPercent: 78,
        yPercent: 72,
        clickType: ClickType.Single,
        waitAfterMs: 400,
        label: 'Submit Action',
      },
    ],
  },
];

export function normalizeMacroSteps(steps: MacroStep[]): MacroStep[] {
  return steps.map((step, index) => ({
    ...step,
    order: index + 1,
    xPercent: Math.max(4, Math.min(96, Number(step.xPercent) || 50)),
    yPercent: Math.max(6, Math.min(94, Number(step.yPercent) || 50)),
    waitAfterMs: Math.max(10, Math.min(60000, Math.round(Number(step.waitAfterMs) || 200))),
  }));
}

export function validateMacroPresetJson(
  raw: string
): { ok: true; preset: MacroPreset } | { ok: false; errorKey: 'invalidJson' | 'invalidSchema' } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, errorKey: 'invalidJson' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, errorKey: 'invalidSchema' };
  }

  const candidate = parsed as Partial<MacroPreset>;
  if (
    typeof candidate.name !== 'string' ||
    !candidate.name.trim() ||
    !Array.isArray(candidate.steps) ||
    candidate.steps.length === 0
  ) {
    return { ok: false, errorKey: 'invalidSchema' };
  }

  const validClickTypes = new Set<string>([ClickType.Single, ClickType.Double, ClickType.Right]);
  const sanitizedSteps: MacroStep[] = [];

  for (let i = 0; i < candidate.steps.length; i += 1) {
    const item = candidate.steps[i] as Partial<MacroStep>;
    if (
      typeof item.xPercent !== 'number' ||
      typeof item.yPercent !== 'number' ||
      !Number.isFinite(item.xPercent) ||
      !Number.isFinite(item.yPercent)
    ) {
      return { ok: false, errorKey: 'invalidSchema' };
    }

    const clickType = validClickTypes.has(String(item.clickType))
      ? (item.clickType as ClickType)
      : ClickType.Single;

    sanitizedSteps.push({
      id: typeof item.id === 'string' && item.id ? item.id : `imported-step-${i + 1}`,
      order: i + 1,
      xPercent: item.xPercent,
      yPercent: item.yPercent,
      clickType,
      waitAfterMs: typeof item.waitAfterMs === 'number' ? item.waitAfterMs : 250,
      label: typeof item.label === 'string' && item.label.trim() ? item.label.trim() : `Target ${i + 1}`,
    });
  }

  return {
    ok: true,
    preset: {
      id: `preset-${Date.now()}`,
      name: candidate.name.trim().slice(0, 60),
      loopCount:
        typeof candidate.loopCount === 'number' && candidate.loopCount >= 0
          ? Math.floor(candidate.loopCount)
          : 1,
      updatedAt: Date.now(),
      steps: normalizeMacroSteps(sanitizedSteps),
    },
  };
}

export function loadSavedMacros(): MacroPreset[] {
  if (typeof window === 'undefined') return DEFAULT_MACRO_PRESETS;
  try {
    const raw = window.localStorage.getItem(MACRO_STORAGE_KEY);
    if (!raw) return DEFAULT_MACRO_PRESETS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_MACRO_PRESETS;
    return parsed.map((p) => ({
      ...p,
      steps: normalizeMacroSteps(Array.isArray(p.steps) ? p.steps : []),
    }));
  } catch {
    return DEFAULT_MACRO_PRESETS;
  }
}

export function saveMacroPresets(presets: MacroPreset[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MACRO_STORAGE_KEY, JSON.stringify(presets));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function exportMacroPresetJson(preset: MacroPreset): string {
  return JSON.stringify(
    {
      name: preset.name,
      loopCount: preset.loopCount,
      steps: preset.steps,
    },
    null,
    2
  );
}
