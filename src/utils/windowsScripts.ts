import { BRAND_NAME } from '../config/brand';
import { ClickType, RepeatMode, type ClickerConfig } from '../types/clicker';
import { calculateTotalIntervalMs } from './clickerEngine';

function mapHotkeyToAhk(stopHotkey: string): string {
  if (stopHotkey === 'F8') return 'F8';
  return 'F6';
}

function mapHotkeyToVKey(stopHotkey: string): { label: string; vkHex: string } {
  if (stopHotkey === 'F8') return { label: 'F8', vkHex: '0x77' };
  return { label: 'F6', vkHex: '0x75' };
}

/**
 * Generates an AutoHotkey (.ahk) script configured with the user's interval,
 * click type, repeat count, humanizer jitter, and toggle/emergency hotkeys.
 */
export function generateWindowsAhkScript(config: ClickerConfig): string {
  const intervalMs = calculateTotalIntervalMs(config.interval);
  const toggleKey = mapHotkeyToAhk(config.stopHotkey);
  const jitterPct = config.humanizer.enabled ? config.humanizer.jitterPercent : 0;
  const offsetPx = config.humanizer.enabled ? config.humanizer.offsetPx : 0;
  const maxClicks = config.repeatMode === RepeatMode.Finite ? config.repeatCount : 0;

  const clickCommand =
    config.clickType === ClickType.Right
      ? 'Click, Right'
      : config.clickType === ClickType.Double
        ? 'Click, 2'
        : 'Click';

  return `; ${BRAND_NAME} Windows Auto Clicker Script (AutoHotkey v1.1+)
; Interval: ${intervalMs} ms | Click Type: ${config.clickType} | Humanizer: ${
    config.humanizer.enabled ? `+/-${jitterPct}% / +/-${offsetPx}px` : 'Off'
  }
; Toggle Hotkey: ${toggleKey} | Emergency Stop: Esc

#NoEnv
#SingleInstance Force
SendMode Input
SetBatchLines, -1

Toggle := false
ClickCount := 0
BaseInterval := ${intervalMs}
JitterPercent := ${jitterPct}
OffsetPx := ${offsetPx}
MaxClicks := ${maxClicks}

${toggleKey}::
  Toggle := !Toggle
  if (Toggle) {
    ClickCount := 0
    SetTimer, PulseClickTick, -10
  } else {
    SetTimer, PulseClickTick, Off
  }
return

Esc::
  Toggle := false
  SetTimer, PulseClickTick, Off
return

PulseClickTick:
  if (!Toggle)
    return
  if (MaxClicks > 0 && ClickCount >= MaxClicks) {
    Toggle := false
    return
  }
  if (OffsetPx > 0) {
    Random, dx, -%OffsetPx%, %OffsetPx%
    Random, dy, -%OffsetPx%, %OffsetPx%
    MouseMove, %dx%, %dy%, 0, R
  }
  ${clickCommand}
  ClickCount += 1
  if (MaxClicks > 0 && ClickCount >= MaxClicks) {
    Toggle := false
    return
  }
  NextDelay := BaseInterval
  if (JitterPercent > 0) {
    MinDelay := Max(10, Round(BaseInterval * (1 - JitterPercent / 100)))
    MaxDelay := Max(10, Round(BaseInterval * (1 + JitterPercent / 100)))
    Random, NextDelay, %MinDelay%, %MaxDelay%
  }
  SetTimer, PulseClickTick, -%NextDelay%
return
`;
}

/**
 * Generates a standalone zero-dependency PowerShell (.ps1) Windows auto-clicker script
 * using standard Win32 user32.dll mouse_event and GetAsyncKeyState calls.
 */
export function generateWindowsPs1Script(config: ClickerConfig): string {
  const intervalMs = calculateTotalIntervalMs(config.interval);
  const { label: hotkeyLabel, vkHex } = mapHotkeyToVKey(config.stopHotkey);
  const jitterPct = config.humanizer.enabled ? config.humanizer.jitterPercent : 0;
  const offsetPx = config.humanizer.enabled ? config.humanizer.offsetPx : 0;
  const maxClicks = config.repeatMode === RepeatMode.Finite ? config.repeatCount : 0;

  return `# ${BRAND_NAME} Windows Auto Clicker Script (PowerShell 5.1+ / 7+)
# Interval: ${intervalMs} ms | Click Type: ${config.clickType} | Humanizer: ${
    config.humanizer.enabled ? `+/-${jitterPct}% / +/-${offsetPx}px` : 'Off'
  }
# Press ${hotkeyLabel} to Start/Pause, or Esc to Exit immediately.

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;

public static class PulseWin32 {
  [DllImport("user32.dll")]
  public static extern void mouse_event(uint dwFlags, int dx, int dy, uint dwData, UIntPtr dwExtraInfo);

  [DllImport("user32.dll")]
  public static extern short GetAsyncKeyState(int vKey);

  [DllImport("user32.dll")]
  public static extern bool GetCursorPos(out POINT lpPoint);

  [DllImport("user32.dll")]
  public static extern bool SetCursorPos(int X, int Y);

  public struct POINT { public int X; public int Y; }
}
"@

$BaseIntervalMs = ${intervalMs}
$JitterPercent = ${jitterPct}
$OffsetPx = ${offsetPx}
$MaxClicks = ${maxClicks}
$ClickType = "${config.clickType}"
$ToggleVK = ${vkHex}
$EscVK = 0x1B

$Running = $false
$PrevToggleDown = $false
$Clicks = 0
$Rng = New-Object System.Random

Write-Host "${BRAND_NAME} ready. Press ${hotkeyLabel} to toggle clicking, or Esc to quit."

while ($true) {
  if (([PulseWin32]::GetAsyncKeyState($EscVK) -band 0x8000) -ne 0) {
    Write-Host "Emergency Stop (Esc) triggered."
    break
  }

  $ToggleDown = (([PulseWin32]::GetAsyncKeyState($ToggleVK) -band 0x8000) -ne 0)
  if ($ToggleDown -and -not $PrevToggleDown) {
    $Running = -not $Running
    if ($Running) { $Clicks = 0 }
    Write-Host ($(if ($Running) { "Started" } else { "Paused" }))
  }
  $PrevToggleDown = $ToggleDown

  if ($Running) {
    if ($MaxClicks -gt 0 -and $Clicks -ge $MaxClicks) {
      $Running = $false
      Write-Host "Completed $MaxClicks clicks."
      continue
    }

    if ($OffsetPx -gt 0) {
      $pt = New-Object PulseWin32+POINT
      [void][PulseWin32]::GetCursorPos([ref]$pt)
      $dx = $Rng.Next(-$OffsetPx, $OffsetPx + 1)
      $dy = $Rng.Next(-$OffsetPx, $OffsetPx + 1)
      [void][PulseWin32]::SetCursorPos($pt.X + $dx, $pt.Y + $dy)
    }

    if ($ClickType -eq "right") {
      [PulseWin32]::mouse_event(0x0008, 0, 0, 0, [UIntPtr]::Zero)
      [PulseWin32]::mouse_event(0x0010, 0, 0, 0, [UIntPtr]::Zero)
    } elseif ($ClickType -eq "double") {
      [PulseWin32]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero)
      [PulseWin32]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
      Start-Sleep -Milliseconds 30
      [PulseWin32]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero)
      [PulseWin32]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
    } else {
      [PulseWin32]::mouse_event(0x0002, 0, 0, 0, [UIntPtr]::Zero)
      [PulseWin32]::mouse_event(0x0004, 0, 0, 0, [UIntPtr]::Zero)
    }

    $Clicks++
    $Delay = $BaseIntervalMs
    if ($JitterPercent -gt 0) {
      $Factor = ($Rng.NextDouble() * 2.0 - 1.0) * ($JitterPercent / 100.0)
      $Delay = [Math]::Max(10, [int][Math]::Round($BaseIntervalMs * (1.0 + $Factor)))
    }
    Start-Sleep -Milliseconds $Delay
  } else {
    Start-Sleep -Milliseconds 25
  }
}
`;
}
