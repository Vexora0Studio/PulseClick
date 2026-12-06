import JSZip from 'jszip';
import { BRAND_NAME, MIN_INTERVAL_MS } from '../config/brand';
import { ClickType, type ExtensionConfig } from '../types/clicker';

function escapeJsString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

function buildHotkeyMatcherSource(hotkey: ExtensionConfig['hotkey']): string {
  switch (hotkey) {
    case 'Ctrl+Shift+X':
      return `(e.ctrlKey && e.shiftKey && (e.key === 'X' || e.key === 'x'))`;
    case 'Alt+C':
      return `(e.altKey && (e.key === 'C' || e.key === 'c'))`;
    case 'F8':
      return `(e.key === 'F8')`;
    case 'F6':
    default:
      return `(e.key === 'F6')`;
  }
}

/**
 * Compiles a self-contained, dependency-free Bookmarklet URI that creates a floating
 * White Liquid Glass control pill on any web page and executes automated DOM clicks.
 */
export function generateBookmarkletCode(config: ExtensionConfig): string {
  const intervalMs = Math.max(MIN_INTERVAL_MS, Math.round(config.intervalMs || 100));
  const jitter = Math.max(0, Math.min(50, Math.round(config.jitterPercent || 0)));
  const maxClicks = Math.max(0, Math.round(config.maxClicks || 0));
  const selector = escapeJsString(config.cssSelector.trim() || 'button, a, [role="button"]');
  const hotkeyCheck = buildHotkeyMatcherSource(config.hotkey);
  const brand = escapeJsString(BRAND_NAME);

  const scriptBody = `(function(){
  var ID='__pulseclick_bm_hud__';
  var existing=document.getElementById(ID);
  if(existing){existing.remove();if(window.__pulseClickStop){window.__pulseClickStop();}return;}
  var running=false,timer=null,count=0,mx=${Math.round(config.coordX || 320)},my=${Math.round(config.coordY || 240)};
  var mode='${config.targetMode}',sel='${selector}',cType='${config.clickType}',base=${intervalMs},jit=${jitter},cap=${maxClicks};
  document.addEventListener('mousemove',function(ev){if(mode==='cursor'){mx=ev.clientX;my=ev.clientY;}},{passive:true});
  function pickTarget(){
    if(mode==='selector'){return document.querySelector(sel);}
    return document.elementFromPoint(mx,my);
  }
  function dispatchClick(el){
    if(!el)return;
    var rect=el.getBoundingClientRect();
    var cx=mode==='selector'?(rect.left+rect.width/2):mx;
    var cy=mode==='selector'?(rect.top+rect.height/2):my;
    var opts={bubbles:true,cancelable:true,view:window,clientX:cx,clientY:cy,button:cType==='right'?2:0};
    if(cType==='right'){el.dispatchEvent(new MouseEvent('contextmenu',opts));}
    else{
      el.dispatchEvent(new MouseEvent('mousedown',opts));
      el.dispatchEvent(new MouseEvent('mouseup',opts));
      el.dispatchEvent(new MouseEvent('click',opts));
      if(cType==='double'){el.dispatchEvent(new MouseEvent('dblclick',opts));}
    }
  }
  function nextDelay(){
    if(!jit)return base;
    var r=(Math.random()*2-1)*(jit/100);
    return Math.max(10,Math.round(base*(1+r)));
  }
  function tick(){
    if(!running)return;
    if(cap>0&&count>=cap){stop();return;}
    var el=pickTarget();
    if(el&&!hud.contains(el)){dispatchClick(el);count++;stat.textContent=count+' clicks';}
    timer=setTimeout(tick,nextDelay());
  }
  function start(){if(running)return;running=true;btn.textContent='Stop (${config.hotkey})';btn.style.background='#0F172A';btn.style.color='#FFF';tick();}
  function stop(){running=false;if(timer){clearTimeout(timer);timer=null;}btn.textContent='Start (${config.hotkey})';btn.style.background='#FFF';btn.style.color='#0F172A';}
  window.__pulseClickStop=stop;
  var hud=document.createElement('div');
  hud.id=ID;
  hud.style.cssText='position:fixed;bottom:20px;right:20px;z-index:2147483647;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,0.88);backdrop-filter:blur(18px);border:1px solid rgba(15,23,42,0.12);box-shadow:0 16px 40px rgba(15,23,42,0.14);font-family:system-ui,sans-serif;font-size:13px;color:#0F172A;';
  var title=document.createElement('strong');title.textContent='${brand}';
  var stat=document.createElement('span');stat.textContent='0 clicks';stat.style.cssText='font-variant-numeric:tabular-nums;color:#475569;';
  var btn=document.createElement('button');btn.textContent='Start (${config.hotkey})';
  btn.style.cssText='padding:6px 12px;border-radius:8px;border:1px solid rgba(15,23,42,0.15);background:#FFF;color:#0F172A;font-weight:600;cursor:pointer;';
  btn.onclick=function(){running?stop():start();};
  var close=document.createElement('button');close.textContent='×';
  close.style.cssText='border:none;background:transparent;font-size:16px;cursor:pointer;color:#64748B;padding:0 4px;';
  close.onclick=function(){stop();hud.remove();};
  hud.append(title,stat,btn,close);
  document.body.appendChild(hud);
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){stop();}
    else if(${hotkeyCheck}){e.preventDefault();running?stop():start();}
  });
})();`;

  return `javascript:${scriptBody.replace(/\n\s*/g, '')}`;
}

/**
 * Produces all files required for a valid Manifest V3 Chrome Extension package.
 */
export function buildExtensionFiles(config: ExtensionConfig): Record<string, string> {
  const intervalMs = Math.max(MIN_INTERVAL_MS, Math.round(config.intervalMs || 100));
  const jitter = Math.max(0, Math.min(50, Math.round(config.jitterPercent || 0)));
  const maxClicks = Math.max(0, Math.round(config.maxClicks || 0));
  const hotkeyCheck = buildHotkeyMatcherSource(config.hotkey);

  const manifest = {
    manifest_version: 3,
    name: `${BRAND_NAME} Web Auto Clicker`,
    version: '1.0.0',
    description: `100% local browser auto-clicker exported from ${BRAND_NAME} Suite (${intervalMs}ms, ${config.hotkey} toggle).`,
    permissions: ['activeTab', 'storage'],
    action: {
      default_popup: 'popup.html',
      default_title: `${BRAND_NAME} Controller`,
    },
    background: {
      service_worker: 'background.js',
    },
    content_scripts: [
      {
        matches: ['<all_urls>'],
        js: ['content.js'],
        run_at: 'document_idle',
      },
    ],
  };

  const defaultSettings = {
    intervalMs,
    jitterPercent: jitter,
    clickType: config.clickType,
    hotkey: config.hotkey,
    targetMode: config.targetMode,
    cssSelector: config.cssSelector.trim() || 'button, a, [role="button"]',
    coordX: Math.round(config.coordX || 320),
    coordY: Math.round(config.coordY || 240),
    maxClicks,
  };

  const backgroundJs = `chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ pulseClickConfig: ${JSON.stringify(defaultSettings)} });
});
`;

  const contentJs = `(() => {
  let config = ${JSON.stringify(defaultSettings)};
  let running = false;
  let timerId = null;
  let clicks = 0;
  let mouseX = config.coordX;
  let mouseY = config.coordY;

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(['pulseClickConfig'], (res) => {
      if (res && res.pulseClickConfig) {
        config = { ...config, ...res.pulseClickConfig };
      }
    });
    chrome.storage.onChanged.addListener((changes) => {
      if (changes.pulseClickConfig && changes.pulseClickConfig.newValue) {
        config = { ...config, ...changes.pulseClickConfig.newValue };
      }
    });
  }

  document.addEventListener('mousemove', (ev) => {
    if (config.targetMode === 'cursor') {
      mouseX = ev.clientX;
      mouseY = ev.clientY;
    }
  }, { passive: true });

  function getTargetElement() {
    if (config.targetMode === 'selector') {
      return document.querySelector(config.cssSelector);
    }
    const x = config.targetMode === 'coordinates' ? config.coordX : mouseX;
    const y = config.targetMode === 'coordinates' ? config.coordY : mouseY;
    return document.elementFromPoint(x, y);
  }

  function triggerClick(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = config.targetMode === 'selector'
      ? rect.left + rect.width / 2
      : (config.targetMode === 'coordinates' ? config.coordX : mouseX);
    const cy = config.targetMode === 'selector'
      ? rect.top + rect.height / 2
      : (config.targetMode === 'coordinates' ? config.coordY : mouseY);
    const opts = {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: cx,
      clientY: cy,
      button: config.clickType === 'right' ? 2 : 0
    };
    if (config.clickType === 'right') {
      el.dispatchEvent(new MouseEvent('contextmenu', opts));
      return;
    }
    el.dispatchEvent(new MouseEvent('mousedown', opts));
    el.dispatchEvent(new MouseEvent('mouseup', opts));
    el.dispatchEvent(new MouseEvent('click', opts));
    if (config.clickType === 'double') {
      el.dispatchEvent(new MouseEvent('dblclick', opts));
    }
  }

  function getNextDelay() {
    const base = Math.max(10, Number(config.intervalMs) || 100);
    const jit = Math.max(0, Math.min(50, Number(config.jitterPercent) || 0));
    if (!jit) return base;
    const ratio = (Math.random() * 2 - 1) * (jit / 100);
    return Math.max(10, Math.round(base * (1 + ratio)));
  }

  function loop() {
    if (!running) return;
    if (config.maxClicks > 0 && clicks >= config.maxClicks) {
      stopClicker();
      return;
    }
    const target = getTargetElement();
    if (target) {
      triggerClick(target);
      clicks += 1;
    }
    timerId = setTimeout(loop, getNextDelay());
  }

  function startClicker() {
    if (running) return;
    running = true;
    clicks = 0;
    loop();
  }

  function stopClicker() {
    running = false;
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      stopClicker();
    } else if (${hotkeyCheck}) {
      e.preventDefault();
      if (running) stopClicker();
      else startClicker();
    }
  });

  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg && msg.type === 'TOGGLE') {
        if (running) stopClicker();
        else startClicker();
        sendResponse({ running, clicks });
      } else if (msg && msg.type === 'STATUS') {
        sendResponse({ running, clicks });
      }
    });
  }
})();
`;

  const popupHtml = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${BRAND_NAME}</title>
    <style>
      body { font-family: system-ui, sans-serif; width: 260px; margin: 0; padding: 16px; background: #f8fafc; color: #0f172a; }
      h1 { font-size: 16px; margin: 0 0 8px; }
      p { font-size: 12px; color: #475569; margin: 0 0 12px; }
      label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; }
      input, select { width: 100%; box-sizing: border-box; padding: 6px 8px; border-radius: 8px; border: 1px solid #cbd5e1; margin-bottom: 10px; font-size: 13px; }
      button { width: 100%; padding: 10px; border-radius: 10px; border: none; background: #0f172a; color: #ffffff; font-weight: 600; cursor: pointer; }
      .meta { margin-top: 10px; font-size: 12px; color: #475569; }
    </style>
  </head>
  <body>
    <h1>${BRAND_NAME}</h1>
    <p>Hotkey: ${config.hotkey} · Emergency Stop: Esc</p>
    <label for="interval">Interval (ms)</label>
    <input id="interval" type="number" min="10" value="${intervalMs}" />
    <label for="clickType">Click Type</label>
    <select id="clickType">
      <option value="single"${config.clickType === ClickType.Single ? ' selected' : ''}>Single</option>
      <option value="double"${config.clickType === ClickType.Double ? ' selected' : ''}>Double</option>
      <option value="right"${config.clickType === ClickType.Right ? ' selected' : ''}>Right-Click</option>
    </select>
    <button id="toggleBtn">Toggle Auto Clicker</button>
    <div id="status" class="meta">Idle</div>
    <script src="popup.js"></script>
  </body>
</html>
`;

  const popupJs = `const intervalInput = document.getElementById('interval');
const clickTypeSelect = document.getElementById('clickType');
const toggleBtn = document.getElementById('toggleBtn');
const statusEl = document.getElementById('status');

chrome.storage.local.get(['pulseClickConfig'], (res) => {
  if (res && res.pulseClickConfig) {
    intervalInput.value = String(res.pulseClickConfig.intervalMs || ${intervalMs});
    clickTypeSelect.value = res.pulseClickConfig.clickType || '${config.clickType}';
  }
});

function saveSettings() {
  chrome.storage.local.get(['pulseClickConfig'], (res) => {
    const next = {
      ...(res.pulseClickConfig || {}),
      intervalMs: Math.max(10, Number(intervalInput.value) || 100),
      clickType: clickTypeSelect.value
    };
    chrome.storage.local.set({ pulseClickConfig: next });
  });
}

intervalInput.addEventListener('change', saveSettings);
clickTypeSelect.addEventListener('change', saveSettings);

toggleBtn.addEventListener('click', () => {
  saveSettings();
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) return;
    chrome.tabs.sendMessage(tabs[0].id, { type: 'TOGGLE' }, (resp) => {
      if (resp) {
        statusEl.textContent = resp.running ? 'Running · ' + resp.clicks + ' clicks' : 'Stopped · ' + resp.clicks + ' clicks';
      }
    });
  });
});
`;

  return {
    'manifest.json': JSON.stringify(manifest, null, 2),
    'background.js': backgroundJs,
    'content.js': contentJs,
    'popup.html': popupHtml,
    'popup.js': popupJs,
  };
}

/**
 * Packages the Manifest V3 Chrome Extension into a client-side Blob (.zip) via JSZip.
 */
export async function generateChromeExtensionZip(config: ExtensionConfig): Promise<Blob> {
  const zip = new JSZip();
  const files = buildExtensionFiles(config);
  for (const [filename, content] of Object.entries(files)) {
    zip.file(filename, content);
  }
  return zip.generateAsync({ type: 'blob' });
}
