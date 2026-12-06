export type Locale = 'en' | 'ar' | 'pt-BR' | 'fr';

export enum ClickType {
  Single = 'single',
  Double = 'double',
  Right = 'right',
}

export enum RepeatMode {
  Infinite = 'infinite',
  Finite = 'finite',
}

export enum WorkspaceTab {
  Clicker = 'clicker',
  Macro = 'macro',
  Generator = 'generator',
}

export interface IntervalConfig {
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
}

export interface HumanizerConfig {
  enabled: boolean;
  jitterPercent: number; // e.g., 15 for +/- 15%
  offsetPx: number; // e.g., 4 for +/- 4px micro-offset
}

export interface ClickerConfig {
  interval: IntervalConfig;
  clickType: ClickType;
  repeatMode: RepeatMode;
  repeatCount: number;
  humanizer: HumanizerConfig;
  stopHotkey: string;
}

export interface ClickRipple {
  id: number;
  x: number;
  y: number;
  source: 'manual' | 'auto';
  clickType: ClickType;
}

export interface MacroStep {
  id: string;
  order: number;
  xPercent: number; // 0..100 inside sandbox canvas
  yPercent: number; // 0..100 inside sandbox canvas
  clickType: ClickType;
  waitAfterMs: number;
  label: string;
}

export interface MacroPreset {
  id: string;
  name: string;
  steps: MacroStep[];
  loopCount: number; // 0 = infinite, >0 = finite
  updatedAt: number;
}

export interface ExtensionConfig {
  intervalMs: number;
  jitterPercent: number;
  clickType: ClickType;
  hotkey: 'F6' | 'Ctrl+Shift+X' | 'Alt+C' | 'F8';
  targetMode: 'selector' | 'coordinates' | 'cursor';
  cssSelector: string;
  coordX: number;
  coordY: number;
  maxClicks: number; // 0 = infinite
}

export interface SponsorSlotsConfig {
  topLeaderboard: boolean;
  sidebarBox: boolean;
  bottomBanner: boolean;
}
