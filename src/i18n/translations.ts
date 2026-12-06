import type { Locale } from '../types/clicker';

export interface TranslationDictionary {
  dir: 'ltr' | 'rtl';
  langName: string;
  nav: {
    workspace: string;
    howItWorks: string;
    safety: string;
    faq: string;
  };
  hero: {
    headline: string;
    subtitle: string;
  };
  tabs: {
    clicker: string;
    macro: string;
    generator: string;
  };
  telemetry: {
    statusRunning: string;
    statusIdle: string;
    elapsed: string;
    totalClicks: string;
    peakCps: string;
    consistency: string;
    emergencyStopHint: string;
    stopNow: string;
    resetSession: string;
    workerActive: string;
  };
  clicker: {
    arenaTitle: string;
    arenaHint: string;
    tapHere: string;
    liveCps: string;
    consistencyChartTitle: string;
    manualSource: string;
    autoSource: string;
    intervalTitle: string;
    hours: string;
    minutes: string;
    seconds: string;
    milliseconds: string;
    effectiveRate: string;
    minIntervalNote: string;
    clickBehaviorTitle: string;
    clickType: string;
    singleClick: string;
    doubleClick: string;
    rightClick: string;
    repeatTitle: string;
    infiniteLoop: string;
    finiteCount: string;
    repeatPlaceholder: string;
    humanizerTitle: string;
    humanizerDesc: string;
    jitterLabel: string;
    offsetLabel: string;
    startAutoClicker: string;
    stopAutoClicker: string;
    stopHotkeyLabel: string;
    lastRightClickNotice: string;
  };
  macro: {
    canvasTitle: string;
    canvasHint: string;
    emptyCanvasTitle: string;
    emptyCanvasDesc: string;
    addStepHint: string;
    playMacro: string;
    stopMacro: string;
    clearCanvas: string;
    loopCountLabel: string;
    infiniteZeroHint: string;
    sequenceTitle: string;
    waitMsLabel: string;
    stepLabelPlaceholder: string;
    removeStep: string;
    presetsTitle: string;
    presetNamePlaceholder: string;
    savePreset: string;
    loadPreset: string;
    deletePreset: string;
    exportJson: string;
    importJson: string;
    importErrorInvalidJson: string;
    importErrorInvalidSchema: string;
    importSuccess: string;
    savedToast: string;
    activeStepLabel: string;
  };
  generator: {
    title: string;
    subtitle: string;
    configTitle: string;
    intervalMs: string;
    jitterPercent: string;
    hotkeyLabel: string;
    targetModeLabel: string;
    modeSelector: string;
    modeCoordinates: string;
    modeCursor: string;
    selectorLabel: string;
    coordXLabel: string;
    coordYLabel: string;
    maxClicksLabel: string;
    syncFromClicker: string;
    bookmarkletTitle: string;
    bookmarkletDesc: string;
    dragButtonLabel: string;
    copyCode: string;
    copied: string;
    extensionTitle: string;
    extensionDesc: string;
    downloadZip: string;
    generatingZip: string;
    zipReadyNote: string;
    installStepsTitle: string;
    installSteps: string[];
  };
  sponsors: {
    toggleLabel: string;
    topSlotLabel: string;
    topSlotTitle: string;
    topSlotDesc: string;
    sidebarSlotLabel: string;
    sidebarSlotTitle: string;
    sidebarSlotDesc: string;
    bottomSlotLabel: string;
    bottomSlotTitle: string;
    bottomSlotDesc: string;
    hideSlot: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  safety: {
    title: string;
    subtitle: string;
    pillars: Array<{
      title: string;
      description: string;
    }>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  windowsDownload: {
    primaryCta: string;
    portableLink: string;
    trustPills: [string, string, string];
    verifyToggle: string;
    sha256Label: string;
    osLabel: string;
    copyChecksum: string;
    checksumCopied: string;
    guideTitle: string;
    guideClose: string;
    guideSteps: [string, string, string];
    placeholderNotice: string;
    downloadStarted: string;
  };
  simulator: {
    heading: string;
    subtext: string;
    exportWindowsScript: string;
    exportAhk: string;
    exportPs1: string;
  };
  changelog: {
    title: string;
    subtitle: string;
    entries: Array<{
      version: string;
      date: string;
      notes: string;
    }>;
  };
  footer: {
    privacyNote: string;
    localExecution: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    dir: 'ltr',
    langName: 'English',
    nav: {
      workspace: 'Workspace',
      howItWorks: 'How It Works',
      safety: 'Local & Safe',
      faq: 'FAQ',
    },
    hero: {
      headline: 'Precision Web Auto Clicker & Macro Studio',
      subtitle:
        'Test manual or automated click speed, choreograph multi-target macros, and compile a private Bookmarklet or Chrome Extension directly inside your browser.',
    },
    tabs: {
      clicker: 'Clicker & CPS Arena',
      macro: 'Macro Studio',
      generator: 'Any-Site Generator',
    },
    telemetry: {
      statusRunning: 'Running',
      statusIdle: 'Idle',
      elapsed: 'Elapsed',
      totalClicks: 'Total Clicks',
      peakCps: 'Peak CPS',
      consistency: 'Consistency',
      emergencyStopHint: 'Emergency Stop',
      stopNow: 'Stop',
      resetSession: 'Reset',
      workerActive: 'Web Worker Timer',
    },
    clicker: {
      arenaTitle: 'Interactive Clicker & CPS Pad',
      arenaHint: 'Click manually inside the pad or run the automated engine to measure speed and timing stability.',
      tapHere: 'Click or Run Engine Here',
      liveCps: 'Clicks / Sec',
      consistencyChartTitle: '3-Second Click Cadence',
      manualSource: 'Manual',
      autoSource: 'Automated',
      intervalTitle: 'Click Interval',
      hours: 'Hours',
      minutes: 'Min',
      seconds: 'Sec',
      milliseconds: 'Ms',
      effectiveRate: 'Effective interval',
      minIntervalNote: 'Minimum browser-safe interval is 10 ms.',
      clickBehaviorTitle: 'Click Type & Repeat',
      clickType: 'Click Action',
      singleClick: 'Single',
      doubleClick: 'Double',
      rightClick: 'Right-Click',
      repeatTitle: 'Repeat Strategy',
      infiniteLoop: 'Infinite Loop',
      finiteCount: 'Repeat Count',
      repeatPlaceholder: 'Clicks',
      humanizerTitle: 'Anti-Detection Humanizer',
      humanizerDesc: 'Adds natural variance to interval timing and subtle coordinate jitter.',
      jitterLabel: 'Timing Jitter',
      offsetLabel: 'Micro Offset',
      startAutoClicker: 'Start Auto Clicker',
      stopAutoClicker: 'Stop Auto Clicker',
      stopHotkeyLabel: 'Stop Hotkey',
      lastRightClickNotice: 'Right-click context menu simulated inside arena.',
    },
    macro: {
      canvasTitle: 'Visual Target Canvas',
      canvasHint: 'Click anywhere on the pad to drop numbered target pins, or drag pins to reposition them.',
      emptyCanvasTitle: 'No Macro Targets Yet',
      emptyCanvasDesc: 'Click anywhere inside this canvas to place Target 1 and start building your sequence.',
      addStepHint: 'Click canvas to add target',
      playMacro: 'Play Macro',
      stopMacro: 'Stop Macro',
      clearCanvas: 'Clear Pins',
      loopCountLabel: 'Loop Runs',
      infiniteZeroHint: '0 = infinite',
      sequenceTitle: 'Step Sequence',
      waitMsLabel: 'Wait (ms)',
      stepLabelPlaceholder: 'Target label',
      removeStep: 'Remove step',
      presetsTitle: 'Saved Presets (Local)',
      presetNamePlaceholder: 'Preset name',
      savePreset: 'Save Preset',
      loadPreset: 'Load',
      deletePreset: 'Delete',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      importErrorInvalidJson: 'Invalid JSON syntax. Please paste a valid macro preset JSON.',
      importErrorInvalidSchema: 'JSON is missing a valid macro name or target step coordinates.',
      importSuccess: 'Macro preset imported and saved locally.',
      savedToast: 'Preset saved to browser storage.',
      activeStepLabel: 'Executing step',
    },
    generator: {
      title: 'Instant Any-Site Compiler',
      subtitle:
        'Compile your clicker settings into a portable Bookmarklet or Manifest V3 Chrome Extension entirely inside your browser.',
      configTitle: 'Target & Hotkey Configuration',
      intervalMs: 'Interval (ms)',
      jitterPercent: 'Humanizer Jitter (%)',
      hotkeyLabel: 'Toggle Hotkey',
      targetModeLabel: 'Target Strategy',
      modeSelector: 'CSS Selector',
      modeCoordinates: 'Fixed X / Y',
      modeCursor: 'Follow Cursor',
      selectorLabel: 'CSS Selector',
      coordXLabel: 'X (px)',
      coordYLabel: 'Y (px)',
      maxClicksLabel: 'Max Clicks (0 = ∞)',
      syncFromClicker: 'Sync from Clicker Tab',
      bookmarkletTitle: 'One-Click Draggable Bookmarklet',
      bookmarkletDesc:
        'Drag the button below onto your bookmarks bar, then click it on any website to open the floating controller.',
      dragButtonLabel: 'PulseClick Tool',
      copyCode: 'Copy Code',
      copied: 'Copied',
      extensionTitle: 'Chrome Extension (Manifest V3 .zip)',
      extensionDesc:
        'Generates a clean, zero-telemetry extension archive in memory using JSZip. Nothing is uploaded to any server.',
      downloadZip: 'Download Extension (.zip)',
      generatingZip: 'Compiling Zip...',
      zipReadyNote: 'Package includes manifest.json, background.js, content.js, popup.html, and popup.js.',
      installStepsTitle: 'Load Unpacked in Chrome / Edge / Brave',
      installSteps: [
        'Extract the downloaded .zip file into a local folder.',
        'Open chrome://extensions and enable Developer Mode.',
        'Click "Load unpacked" and select the extracted folder.',
      ],
    },
    sponsors: {
      toggleLabel: 'Sponsor Slots',
      topSlotLabel: 'Sponsored Placement · 728×90 Leaderboard',
      topSlotTitle: 'Precision Ergonomic Peripherals',
      topSlotDesc: 'Configurable placement slot ready for AdSense or direct partner sponsorship.',
      sidebarSlotLabel: 'Sponsor Box · 300×250',
      sidebarSlotTitle: 'Low-Latency Input Hardware',
      sidebarSlotDesc: 'Non-intrusive glass container designed for clean daylight layouts.',
      bottomSlotLabel: 'Partner Banner · Bottom Slot',
      bottomSlotTitle: 'Browser Productivity Utilities',
      bottomSlotDesc: 'Toggle sponsor visibility anytime from the workspace bar.',
      hideSlot: 'Hide',
    },
    howItWorks: {
      title: 'How It Works in Three Steps',
      subtitle: 'Move from local speed calibration to cross-site browser automation in under a minute.',
      steps: [
        {
          number: '01',
          title: 'Calibrate & Test Locally',
          description:
            'Dial in exact millisecond intervals, repeat counts, and humanizer jitter inside the CPS Arena without affecting external windows.',
        },
        {
          number: '02',
          title: 'Choreograph Multi-Target Macros',
          description:
            'Place numbered pins on the Macro Studio canvas, customize per-step delays and click types, and store presets locally as JSON.',
        },
        {
          number: '03',
          title: 'Deploy to Any Tab Safely',
          description:
            'Drag the compiled Bookmarklet to your bookmarks bar or download the Manifest V3 Chrome Extension zip generated locally in your browser.',
        },
      ],
    },
    safety: {
      title: 'Why 100% Local & Safe?',
      subtitle: 'Built strictly with standard browser APIs — zero native binaries, zero background trackers, zero servers.',
      pillars: [
        {
          title: 'Zero Executable Downloads',
          description:
            'Traditional desktop clickers require .exe or .dmg installers that can bundle adware. Every feature here runs as pure client-side JavaScript.',
        },
        {
          title: 'Zero Server Uploads',
          description:
            'Your macro presets, intervals, and generated Chrome Extension .zip files are computed inside browser memory and saved only to localStorage.',
        },
        {
          title: 'Instant Emergency Kill-Switch',
          description:
            'Press Esc at any moment to halt automated loops immediately, backed by an isolated Web Worker timer that cleans up on exit.',
        },
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Understanding browser sandboxing, accuracy, and external tab automation.',
      items: [
        {
          question: 'Why cannot a normal web page click outside its own browser tab?',
          answer:
            'For user security, every modern browser enforces a strict sandbox that blocks websites from moving your operating system cursor or clicking other applications. The Arena and Macro Studio operate inside this page, while the generated Bookmarklet and Chrome Extension run natively on external tabs you choose.',
        },
        {
          question: 'What is the difference between the Bookmarklet and the Chrome Extension?',
          answer:
            'A Bookmarklet runs immediately when clicked from your bookmarks bar on the active tab without installing anything. The Manifest V3 Chrome Extension persists across page reloads and adds keyboard shortcut toggles like F6 or Ctrl+Shift+X.',
        },
        {
          question: 'How does the Anti-Detection Humanizer work?',
          answer:
            'Instead of firing clicks at a rigid robotic cadence, the Humanizer applies randomized percentage variance to each interval (for example ±15%) and small pixel offsets within your configured radius.',
        },
        {
          question: 'Why does the timer use a Web Worker?',
          answer:
            'Browsers aggressively throttle standard setTimeout timers when a tab loses focus. Offloading tick scheduling to an inline Web Worker keeps timing steady while remaining gentle on CPU resources.',
        },
        {
          question: 'Why might Windows SmartScreen show a prompt when opening a new .exe?',
          answer:
            'Windows Defender SmartScreen flags newly compiled utilities until they build reputation or carry an EV code-signing certificate. Always verify the SHA-256 checksum on this page matches your downloaded file before clicking "More info" -> "Run anyway".',
        },
        {
          question: 'What is the difference between the Installer (.exe) and Portable (.zip)?',
          answer:
            'The Installer (.exe) sets up Start Menu shortcuts and optional startup registration cleanly. The Portable (.zip) contains a standalone binary that runs directly from any folder or USB drive without modifying the Windows Registry.',
        },
      ],
    },
    windowsDownload: {
      primaryCta: 'Download for Windows (.exe)',
      portableLink: 'Download Portable (.zip)',
      trustPills: ['100% Clean', 'No Adware', 'Windows 10/11'],
      verifyToggle: 'Verify SHA-256 & System Requirements',
      sha256Label: 'SHA-256 Checksum',
      osLabel: 'Supported OS',
      copyChecksum: 'Copy Checksum',
      checksumCopied: 'Copied',
      guideTitle: 'How to Run',
      guideClose: 'Close',
      guideSteps: [
        'Download AutoClicker-Setup.exe (or the Portable .zip archive).',
        'Run AutoClicker-Setup.exe (or extract and launch the portable binary).',
        'Press Hotkey F6 anytime to start or stop clicking.',
      ],
      placeholderNotice:
        'Default placeholder build URL detected. Host your compiled binary at /downloads/ or update DOWNLOAD_CONFIG in src/config/appConfig.ts.',
      downloadStarted: 'Your download has started.',
    },
    simulator: {
      heading: 'Try Simulator Before Downloading',
      subtext:
        'Live browser preview — test manual or automated CPS, tune humanizer variance, or export your settings as a Windows script.',
      exportWindowsScript: 'Save & Export Settings as Windows Script (.ahk / .ps1)',
      exportAhk: 'Export .ahk',
      exportPs1: 'Export .ps1',
    },
    changelog: {
      title: 'Version Changelog',
      subtitle: 'Desktop release history and browser simulator updates.',
      entries: [
        {
          version: 'v2.4.0',
          date: '2026-12',
          notes:
            'Added Windows 11/10 native 64-bit installer & portable archive, SHA-256 verification panel, and .ahk / .ps1 script export.',
        },
        {
          version: 'v2.3.0',
          date: '2026-10',
          notes:
            'Introduced Anti-Detection Humanizer jitter variance, micro-coordinate offset, and inline Web Worker timing.',
        },
        {
          version: 'v2.2.0',
          date: '2026-08',
          notes:
            'Launched Visual Multi-Target Macro Studio with JSON preset storage and Manifest V3 Chrome Extension export.',
        },
      ],
    },
    footer: {
      privacyNote: '100% Client-Side Execution · Zero Telemetry · Preferences saved in localStorage',
      localExecution: 'Static Browser Suite',
    },
  },
  ar: {
    dir: 'rtl',
    langName: 'العربية',
    nav: {
      workspace: 'مساحة العمل',
      howItWorks: 'كيف يعمل',
      safety: 'الأمان والخصوصية',
      faq: 'الأسئلة الشائعة',
    },
    hero: {
      headline: 'منصة النقر التلقائي واستوديو الماكرو في المتصفح',
      subtitle:
        'اختبر سرعة النقر اليدوي أو التلقائي، صمّم تسلسلات ماكرو متعددة الأهداف، وأنشئ أداة Bookmarklet أو إضافة كروم تعمل محلياً بالكامل دون خوادم.',
    },
    tabs: {
      clicker: 'ساحة النقر وقياس CPS',
      macro: 'استوديو الماكرو المرئي',
      generator: 'مولّد المواقع والإضافات',
    },
    telemetry: {
      statusRunning: 'قيد التشغيل',
      statusIdle: 'جاهز',
      elapsed: 'الوقت المنقضي',
      totalClicks: 'إجمالي النقرات',
      peakCps: 'أعلى سرعة CPS',
      consistency: 'نسبة الثبات',
      emergencyStopHint: 'إيقاف طارئ',
      stopNow: 'إيقاف',
      resetSession: 'إعادة ضبط',
      workerActive: 'مؤقت Web Worker',
    },
    clicker: {
      arenaTitle: 'لوحة النقر التفاعلية وقياس السرعة',
      arenaHint: 'انقر يدوياً داخل اللوحة أو شغّل المحرك التلقائي لقياس السرعة وثبات التوقيت.',
      tapHere: 'انقر هنا أو شغّل المحرك',
      liveCps: 'نقرة / ثانية',
      consistencyChartTitle: 'إيقاع النقر خلال 3 ثوانٍ',
      manualSource: 'يدوي',
      autoSource: 'تلقائي',
      intervalTitle: 'الفاصل الزمني للنقر',
      hours: 'ساعات',
      minutes: 'دقائق',
      seconds: 'ثوانٍ',
      milliseconds: 'مللي ثانية',
      effectiveRate: 'الفاصل الفعلي',
      minIntervalNote: 'الحد الأدنى الآمن في المتصفح هو 10 مللي ثانية.',
      clickBehaviorTitle: 'نوع النقر والتكرار',
      clickType: 'نوع النقرة',
      singleClick: 'نقرة واحدة',
      doubleClick: 'نقرة مزدوجة',
      rightClick: 'زر أيمن',
      repeatTitle: 'نمط التكرار',
      infiniteLoop: 'تكرار لا نهائي',
      finiteCount: 'عدد محدد',
      repeatPlaceholder: 'العدد',
      humanizerTitle: 'محاكي السلوك البشري',
      humanizerDesc: 'يضيف تبايناً عشوائياً طبيعياً للتوقيت وإزاحة دقيقة للإحداثيات.',
      jitterLabel: 'نسبة التشتت الزمني',
      offsetLabel: 'الإزاحة الدقيقة',
      startAutoClicker: 'بدء النقر التلقائي',
      stopAutoClicker: 'إيقاف النقر التلقائي',
      stopHotkeyLabel: 'مفتاح الإيقاف',
      lastRightClickNotice: 'تمت محاكاة النقر بالزر الأيمن داخل اللوحة.',
    },
    macro: {
      canvasTitle: 'لوحة الأهداف المرئية',
      canvasHint: 'انقر في أي مكان داخل اللوحة لوضع نقاط مرقّمة، أو اسحبها لإعادة التموضع.',
      emptyCanvasTitle: 'لا توجد أهداف بعد',
      emptyCanvasDesc: 'انقر داخل هذه اللوحة لوضع الهدف رقم 1 والبدء ببناء تسلسل الماكرو.',
      addStepHint: 'انقر على اللوحة لإضافة هدف',
      playMacro: 'تشغيل الماكرو',
      stopMacro: 'إيقاف الماكرو',
      clearCanvas: 'مسح النقاط',
      loopCountLabel: 'عدد الدورات',
      infiniteZeroHint: '0 = لا نهائي',
      sequenceTitle: 'تسلسل الخطوات',
      waitMsLabel: 'انتظار (مللي ثانية)',
      stepLabelPlaceholder: 'وصف الهدف',
      removeStep: 'حذف الخطوة',
      presetsTitle: 'القوالب المحفوظة محلياً',
      presetNamePlaceholder: 'اسم القالب',
      savePreset: 'حفظ القالب',
      loadPreset: 'تحميل',
      deletePreset: 'حذف',
      exportJson: 'تصدير JSON',
      importJson: 'استيراد JSON',
      importErrorInvalidJson: 'صيغة JSON غير صالحة. يرجى التأكد من صحة النص.',
      importErrorInvalidSchema: 'الملف يفتقد اسم القالب أو إحداثيات الخطوات الصحيحة.',
      importSuccess: 'تم استيراد الماكرو وحفظه محلياً.',
      savedToast: 'تم حفظ القالب في ذاكرة المتصفح.',
      activeStepLabel: 'تنفيذ الخطوة',
    },
    generator: {
      title: 'مُجمّع الأدوات الفوري لأي موقع',
      subtitle:
        'حوّل إعداداتك إلى أداة Bookmarklet محمولة أو حزمة إضافة كروم Manifest V3 بالكامل داخل متصفحك.',
      configTitle: 'إعدادات الهدف ومفتاح الاختصار',
      intervalMs: 'الفاصل (مللي ثانية)',
      jitterPercent: 'التشتت البشري (%)',
      hotkeyLabel: 'مفتاح التشغيل/الإيقاف',
      targetModeLabel: 'استراتيجية الهدف',
      modeSelector: 'مُحدّد CSS',
      modeCoordinates: 'إحداثيات X / Y ثابتة',
      modeCursor: 'تتبّع المؤشر',
      selectorLabel: 'مُحدّد CSS المستهدف',
      coordXLabel: 'X (بكسل)',
      coordYLabel: 'Y (بكسل)',
      maxClicksLabel: 'أقصى نقرات (0 = لا نهائي)',
      syncFromClicker: 'مزامنة من تبويب النقر',
      bookmarkletTitle: 'أداة Bookmarklet بالسحب الفوري',
      bookmarkletDesc:
        'اسحب الزر أدناه إلى شريط الإشارات المرجعية، ثم اضغط عليه داخل أي موقع لفتح وحدة التحكم العائمة.',
      dragButtonLabel: 'أداة PulseClick',
      copyCode: 'نسخ الكود',
      copied: 'تم النسخ',
      extensionTitle: 'إضافة كروم (Manifest V3 .zip)',
      extensionDesc:
        'توليد ملف مضغوط نظيف وخالٍ من أي تتبع داخل ذاكرة المتصفح عبر JSZip دون أي رفع لخادم خارجي.',
      downloadZip: 'تنزيل الإضافة (.zip)',
      generatingZip: 'جارٍ التجميع...',
      zipReadyNote: 'تتضمن الحزمة ملفات manifest.json و background.js و content.js و popup.html و popup.js.',
      installStepsTitle: 'خطوات التثبيت في Chrome / Edge / Brave',
      installSteps: [
        'فك ضغط ملف .zip في مجلد محلي على جهازك.',
        'افتح صفحة chrome://extensions وفعّل وضع المطور (Developer Mode).',
        'اضغط على "Load unpacked" واختر المجلد المستخرج.',
      ],
    },
    sponsors: {
      toggleLabel: 'مساحات الرعاة',
      topSlotLabel: 'إعلان راعي · شريط علوي 728×90',
      topSlotTitle: 'ملحقات تحكم عالية الدقة',
      topSlotDesc: 'مساحة قابلة للتخصيص متوافقة مع AdSense أو الرعاة المباشرين.',
      sidebarSlotLabel: 'صندوق جانبي · 300×250',
      sidebarSlotTitle: 'أجهزة إدخال منخفضة التأخير',
      sidebarSlotDesc: 'حاوية زجاجية غير مزعجة متناغمة مع التصميم النهاري.',
      bottomSlotLabel: 'شريط الشركاء السفلي',
      bottomSlotTitle: 'أدوات إنتاجية المتصفح',
      bottomSlotDesc: 'يمكنك إظهار أو إخفاء مساحات الرعاة في أي وقت.',
      hideSlot: 'إخفاء',
    },
    howItWorks: {
      title: 'كيف يعمل في ثلاث خطوات',
      subtitle: 'انتقل من معايرة السرعة محلياً إلى أتمتة التبويبات الخارجية خلال ثوانٍ.',
      steps: [
        {
          number: '01',
          title: 'عاير السرعة محلياً',
          description:
            'اضبط الفواصل الزمنية بدقة المللي ثانية وعدد التكرارات ونسبة المحاكاة البشرية داخل ساحة الاختبار.',
        },
        {
          number: '02',
          title: 'صمّم تسلسل الماكرو',
          description:
            'ضع نقاطاً مرقّمة على اللوحة التفاعلية وحدد نوع كل نقرة وزمن الانتظار واحفظ القوالب بصيغة JSON.',
        },
        {
          number: '03',
          title: 'انشر الأداة على أي موقع',
          description:
            'اسحب الـ Bookmarklet إلى شريط المفضلة أو نزّل إضافة كروم بصيغة .zip مولّدة محلياً بالكامل.',
        },
      ],
    },
    safety: {
      title: 'لماذا يعمل بأمان تام 100% محلياً؟',
      subtitle: 'مصمم كلياً بواجهات المتصفح القياسية دون أي ملفات تنفيذية أو خوادم خلفية.',
      pillars: [
        {
          title: 'دون تنزيل برامج تنفيذية',
          description:
            'أدوات سطح المكتب التقليدية تتطلب ملفات تثبيت قد تحوي برمجيات غير مرغوبة؛ هنا كل شيء يعمل بلغة JavaScript داخل المتصفح.',
        },
        {
          title: 'دون رفع أي بيانات لخادم',
          description:
            'تُحفظ قوالب الماكرو وتُنشأ ملفات إضافة كروم مباشرة في ذاكرة متصفحك وفي localStorage فقط.',
        },
        {
          title: 'مفتاح إيقاف طارئ فوري',
          description:
            'اضغط مفتاح Esc في أي لحظة لإيقاف جميع الحلقات فوراً مع تنظيف كامل لمؤقت Web Worker.',
        },
      ],
    },
    faq: {
      title: 'الأسئلة الشائعة',
      subtitle: 'توضيح قيود حماية المتصفح وكيفية عمل الـ Bookmarklet والإضافة.',
      items: [
        {
          question: 'لماذا لا تستطيع صفحة ويب عادية النقر خارج حدود تبويبها؟',
          answer:
            'لأسباب أمنية، تفرض جميع المتصفحات الحديثة عزلاً صارماً (Sandbox) يمنع صفحات الويب من تحريك مؤشر النظام. تعمل ساحة الاختبار واستوديو الماكرو داخل الصفحة، بينما تتيح لك أداة Bookmarklet أو إضافة كروم التشغيل على التبويبات الخارجية التي تختارها.',
        },
        {
          question: 'ما الفرق بين أداة Bookmarklet وإضافة كروم؟',
          answer:
            'يعمل الـ Bookmarklet بضغطة واحدة من شريط الإشارات دون تثبيت أي إضافة، بينما تستمر إضافة كروم Manifest V3 عبر تحديثات الصفحات وتدعم اختصارات لوحة المفاتيح مثل F6 و Ctrl+Shift+X.',
        },
        {
          question: 'كيف يعمل وضع المحاكاة البشرية (Humanizer)؟',
          answer:
            'بدلاً من النقر بإيقاع آلي ثابت، يضيف النظام تبايناً عشوائياً للفاصل الزمني وإزاحة طفيفة في موضع النقر ضمن نطاق البكسل المحدد.',
        },
        {
          question: 'لماذا يستخدم التطبيق Web Worker للمؤقت؟',
          answer:
            'تقوم المتصفحات بإبطاء مؤقتات setTimeout التقليدية عند عدم التركيز على التبويب؛ استخدام Web Worker مدمج يحافظ على دقة التوقيت دون استهلاك مفرط للمعالج.',
        },
        {
          question: 'لماذا قد يظهر تنبيه Windows SmartScreen عند تشغيل ملف .exe جديد؟',
          answer:
            'يعرض نظام Windows SmartScreen تحذيراً احترازياً للأدوات الحديثة غير الموقّعة بشهادة EV حتى تكتسب سمعة رقمية. تحقّق دائماً من تطابق بصمة SHA-256 المعروضة هنا مع الملف قبل اختيار «معلومات إضافية» ثم «تشغيل على أي حال».',
        },
        {
          question: 'ما الفرق بين ملف التثبيت (.exe) والنسخة المحمولة (.zip)؟',
          answer:
            'ملف التثبيت (.exe) ينشئ اختصارات قائمة ابدأ بسهولة، بينما تعمل النسخة المحمولة (.zip) مباشرة من أي مجلد أو ذاكرة USB دون تعديل سجل النظام (Registry).',
        },
      ],
    },
    windowsDownload: {
      primaryCta: 'تنزيل لنظام ويندوز (.exe)',
      portableLink: 'تنزيل النسخة المحمولة (.zip)',
      trustPills: ['نظيف 100%', 'بدون إعلانات مدمجة', 'Windows 10/11'],
      verifyToggle: 'التحقق من SHA-256 ومتطلبات النظام',
      sha256Label: 'بصمة SHA-256',
      osLabel: 'أنظمة التشغيل المدعومة',
      copyChecksum: 'نسخ البصمة',
      checksumCopied: 'تم النسخ',
      guideTitle: 'طريقة التشغيل في 3 خطوات',
      guideClose: 'إغلاق',
      guideSteps: [
        'قم بتنزيل AutoClicker-Setup.exe (أو النسخة المحمولة .zip).',
        'شغّل ملف التثبيت .exe (أو فك ضغط النسخة المحمولة وشغّلها).',
        'اضغط مفتاح الاختصار F6 في أي وقت لبدء أو إيقاف النقر.',
      ],
      placeholderNotice:
        'الرابط الحالي هو رابط افتراضي تجريبي. ارفع ملف التنزيل الفعلي إلى مجلد /downloads/ أو حدّث DOWNLOAD_CONFIG في src/config/appConfig.ts.',
      downloadStarted: 'بدأ تنزيل الملف في متصفحك.',
    },
    simulator: {
      heading: 'جرّب المحاكي في المتصفح قبل التنزيل',
      subtext:
        'معاينة مباشرة في المتصفح — قِس السرعة واضبط المحاكاة البشرية أو صدّر إعداداتك كملف نصي لويندوز.',
      exportWindowsScript: 'حفظ وتصدير الإعدادات كسكريبت ويندوز (.ahk / .ps1)',
      exportAhk: 'تصدير .ahk',
      exportPs1: 'تصدير .ps1',
    },
    changelog: {
      title: 'سجل التحديثات والإصدارات',
      subtitle: 'أبرز تحسينات نسخة سطح المكتب ومحاكي المتصفح.',
      entries: [
        {
          version: 'v2.4.0',
          date: '2026-12',
          notes:
            'إضافة مركز تنزيل ويندوز (.exe) والنسخة المحمولة (.zip) مع لوحة فحص SHA-256 وتصدير سكريبتات .ahk و .ps1.',
        },
        {
          version: 'v2.3.0',
          date: '2026-10',
          notes:
            'إضافة محاكي السلوك البشري لتباين التوقيت والإزاحة الدقيقة مع مؤقت Web Worker.',
        },
        {
          version: 'v2.2.0',
          date: '2026-08',
          notes:
            'إطلاق استوديو الماكرو المرئي متعدد الأهداف وحفظ القوالب بصيغة JSON ومولّد إضافات كروم.',
        },
      ],
    },
    footer: {
      privacyNote: 'تنفيذ محلي 100% في المتصفح · دون أي تتبع · الحفظ عبر localStorage',
      localExecution: 'منظومة ويب ثابتة',
    },
  },
  'pt-BR': {
    dir: 'ltr',
    langName: 'Português (BR)',
    nav: {
      workspace: 'Estúdio',
      howItWorks: 'Como Funciona',
      safety: 'Segurança Local',
      faq: 'Perguntas',
    },
    hero: {
      headline: 'Auto Clicker Web de Precisão & Estúdio de Macros',
      subtitle:
        'Teste sua velocidade de clique manual ou automática, monte sequências visuais de macro e compile um Bookmarklet ou Extensão do Chrome 100% no navegador.',
    },
    tabs: {
      clicker: 'Arena CPS & Clicker',
      macro: 'Estúdio de Macro',
      generator: 'Gerador Universal',
    },
    telemetry: {
      statusRunning: 'Em Execução',
      statusIdle: 'Em Espera',
      elapsed: 'Decorrido',
      totalClicks: 'Total de Cliques',
      peakCps: 'Pico de CPS',
      consistency: 'Consistência',
      emergencyStopHint: 'Parada de Emergência',
      stopNow: 'Parar',
      resetSession: 'Zerar',
      workerActive: 'Timer Web Worker',
    },
    clicker: {
      arenaTitle: 'Pad Interativo de Clique & CPS',
      arenaHint: 'Clique manualmente no pad ou inicie o motor automático para medir CPS e estabilidade.',
      tapHere: 'Clique ou Execute Aqui',
      liveCps: 'Cliques / Seg',
      consistencyChartTitle: 'Cadência dos Últimos 3 Segundos',
      manualSource: 'Manual',
      autoSource: 'Automático',
      intervalTitle: 'Intervalo de Clique',
      hours: 'Horas',
      minutes: 'Min',
      seconds: 'Seg',
      milliseconds: 'Ms',
      effectiveRate: 'Intervalo efetivo',
      minIntervalNote: 'O intervalo mínimo seguro no navegador é 10 ms.',
      clickBehaviorTitle: 'Tipo de Clique & Repetição',
      clickType: 'Ação do Clique',
      singleClick: 'Simples',
      doubleClick: 'Duplo',
      rightClick: 'Botão Direito',
      repeatTitle: 'Estratégia de Repetição',
      infiniteLoop: 'Loop Infinito',
      finiteCount: 'Contagem Fixa',
      repeatPlaceholder: 'Cliques',
      humanizerTitle: 'Modo Humanizador',
      humanizerDesc: 'Aplica variação natural no intervalo e microdeslocamento nas coordenadas.',
      jitterLabel: 'Variação de Tempo',
      offsetLabel: 'Microdeslocamento',
      startAutoClicker: 'Iniciar Auto Clicker',
      stopAutoClicker: 'Parar Auto Clicker',
      stopHotkeyLabel: 'Tecla de Parada',
      lastRightClickNotice: 'Menu de contexto do botão direito simulado na arena.',
    },
    macro: {
      canvasTitle: 'Tela Visual de Alvos',
      canvasHint: 'Clique em qualquer ponto do quadro para posicionar pinos numerados ou arraste-os.',
      emptyCanvasTitle: 'Nenhum Alvo Definido',
      emptyCanvasDesc: 'Clique dentro desta área para adicionar o Alvo 1 e iniciar sua sequência.',
      addStepHint: 'Clique na área para adicionar alvo',
      playMacro: 'Executar Macro',
      stopMacro: 'Parar Macro',
      clearCanvas: 'Limpar Pinos',
      loopCountLabel: 'Repetições',
      infiniteZeroHint: '0 = infinito',
      sequenceTitle: 'Sequência de Passos',
      waitMsLabel: 'Espera (ms)',
      stepLabelPlaceholder: 'Nome do alvo',
      removeStep: 'Remover passo',
      presetsTitle: 'Predefinições Locais',
      presetNamePlaceholder: 'Nome da macro',
      savePreset: 'Salvar Macro',
      loadPreset: 'Carregar',
      deletePreset: 'Excluir',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      importErrorInvalidJson: 'JSON inválido. Verifique a sintaxe antes de importar.',
      importErrorInvalidSchema: 'O JSON precisa conter um nome válido e coordenadas de passos.',
      importSuccess: 'Macro importada e salva localmente.',
      savedToast: 'Macro salva no armazenamento local.',
      activeStepLabel: 'Executando passo',
    },
    generator: {
      title: 'Compilador Instantâneo para Qualquer Site',
      subtitle:
        'Transforme suas configurações em um Bookmarklet arrastável ou Extensão Chrome Manifest V3 gerada localmente.',
      configTitle: 'Alvo & Tecla de Atalho',
      intervalMs: 'Intervalo (ms)',
      jitterPercent: 'Humanizador (%)',
      hotkeyLabel: 'Tecla de Atalho',
      targetModeLabel: 'Estratégia de Alvo',
      modeSelector: 'Seletor CSS',
      modeCoordinates: 'Coordenadas X / Y',
      modeCursor: 'Seguir Cursor',
      selectorLabel: 'Seletor CSS',
      coordXLabel: 'X (px)',
      coordYLabel: 'Y (px)',
      maxClicksLabel: 'Máx. Cliques (0 = ∞)',
      syncFromClicker: 'Sincronizar da Aba Clicker',
      bookmarkletTitle: 'Bookmarklet Arrastável',
      bookmarkletDesc:
        'Arraste o botão abaixo para a barra de favoritos e clique nele em qualquer site para abrir o painel flutuante.',
      dragButtonLabel: 'Ferramenta PulseClick',
      copyCode: 'Copiar Código',
      copied: 'Copiado',
      extensionTitle: 'Extensão Chrome (Manifest V3 .zip)',
      extensionDesc:
        'Compila um pacote limpo e sem telemetria direto na memória usando JSZip. Nenhum dado sai do dispositivo.',
      downloadZip: 'Baixar Extensão (.zip)',
      generatingZip: 'Gerando Zip...',
      zipReadyNote: 'Inclui manifest.json, background.js, content.js, popup.html e popup.js.',
      installStepsTitle: 'Como Carregar no Chrome / Edge / Brave',
      installSteps: [
        'Extraia o arquivo .zip baixado em uma pasta local.',
        'Abra chrome://extensions e ative o Modo do Desenvolvedor.',
        'Clique em "Carregar sem compactação" e selecione a pasta extraída.',
      ],
    },
    sponsors: {
      toggleLabel: 'Espaços de Patrocínio',
      topSlotLabel: 'Patrocínio · Leaderboard 728×90',
      topSlotTitle: 'Periféricos Ergonômicos de Precisão',
      topSlotDesc: 'Espaço configurável pronto para AdSense ou parceiros diretos.',
      sidebarSlotLabel: 'Bloco Lateral · 300×250',
      sidebarSlotTitle: 'Hardware de Baixa Latência',
      sidebarSlotDesc: 'Cartão translúcido discreto integrado ao visual claro.',
      bottomSlotLabel: 'Banner Inferior de Parceiros',
      bottomSlotTitle: 'Utilitários de Produtividade Web',
      bottomSlotDesc: 'Oculte ou exiba os espaços de patrocínio a qualquer momento.',
      hideSlot: 'Ocultar',
    },
    howItWorks: {
      title: 'Como Funciona em 3 Passos',
      subtitle: 'Da calibração local de velocidade à automação em abas externas em menos de um minuto.',
      steps: [
        {
          number: '01',
          title: 'Calibre e Teste Localmente',
          description:
            'Defina intervalos exatos em milissegundos, limites de cliques e variação humana diretamente na Arena CPS.',
        },
        {
          number: '02',
          title: 'Monte Macros Multi-Alvo',
          description:
            'Posicione pinos numerados na tela visual, ajuste pausas entre ações e salve seus modelos localmente em JSON.',
        },
        {
          number: '03',
          title: 'Execute em Outros Sites',
          description:
            'Arraste o Bookmarklet para seus favoritos ou baixe o arquivo .zip da Extensão Chrome Manifest V3 compilado no navegador.',
        },
      ],
    },
    safety: {
      title: 'Por Que é 100% Local e Seguro?',
      subtitle: 'Construído apenas com APIs nativas do navegador — sem executáveis, rastreadores ou servidores.',
      pillars: [
        {
          title: 'Zero Executáveis Suspeitos',
          description:
            'Programas tradicionais exigem instaladores .exe ou .dmg. Aqui toda a automação roda como JavaScript puro no navegador.',
        },
        {
          title: 'Zero Envios para Servidor',
          description:
            'Suas macros, preferências e pacotes .zip da extensão são processados na memória do navegador e salvos apenas no localStorage.',
        },
        {
          title: 'Parada de Emergência Imediata',
          description:
            'Pressione Esc a qualquer momento para interromper os ciclos com limpeza segura do temporizador Web Worker.',
        },
      ],
    },
    faq: {
      title: 'Perguntas Frequentes',
      subtitle: 'Entenda o sandbox do navegador e o uso via Bookmarklet ou Extensão.',
      items: [
        {
          question: 'Por que uma página web comum não consegue clicar fora da própria aba?',
          answer:
            'Por segurança, os navegadores isolam cada página em um sandbox para impedir controle indevido do cursor do sistema. A Arena e o Estúdio funcionam nesta página, enquanto o Bookmarklet e a Extensão permitem automação em abas externas autorizadas por você.',
        },
        {
          question: 'Qual a diferença entre o Bookmarklet e a Extensão do Chrome?',
          answer:
            'O Bookmarklet ativa o painel flutuante com um clique na barra de favoritos sem instalar nada. Já a Extensão Manifest V3 permanece disponível entre recarregamentos e oferece atalhos como F6 ou Ctrl+Shift+X.',
        },
        {
          question: 'Como funciona o Modo Humanizador?',
          answer:
            'Em vez de intervalos fixos mecânicos, ele aplica variação percentual aleatória no tempo de espera e pequenos desvios em pixels ao redor do ponto alvo.',
        },
        {
          question: 'Por que o sistema usa um Web Worker para o temporizador?',
          answer:
            'Navegadores reduzem a frequência de setTimeout padrão em abas secundárias. O Web Worker inline mantém a cadência estável sem sobrecarregar a CPU.',
        },
        {
          question: 'Por que o Windows SmartScreen pode exibir um aviso ao abrir o .exe?',
          answer:
            'O Windows Defender SmartScreen alerta sobre utilitários recentes até que acumulem reputação digital ou assinatura EV. Sempre confira se o hash SHA-256 exibido nesta página corresponde ao arquivo baixado antes de clicar em "Mais informações" -> "Executar assim mesmo".',
        },
        {
          question: 'Qual a diferença entre o Instalador (.exe) e o Portátil (.zip)?',
          answer:
            'O Instalador (.exe) cria atalhos no Menu Iniciar de forma guiada. Já o Portátil (.zip) roda diretamente de qualquer pasta ou pendrive sem gravar alterações no Registro do Windows.',
        },
      ],
    },
    windowsDownload: {
      primaryCta: 'Baixar para Windows (.exe)',
      portableLink: 'Baixar Versão Portátil (.zip)',
      trustPills: ['100% Limpo', 'Sem Adware', 'Windows 10/11'],
      verifyToggle: 'Verificar SHA-256 e Requisitos do Sistema',
      sha256Label: 'Checksum SHA-256',
      osLabel: 'Sistema Suportado',
      copyChecksum: 'Copiar Checksum',
      checksumCopied: 'Copiado',
      guideTitle: 'Como Executar',
      guideClose: 'Fechar',
      guideSteps: [
        'Baixe o arquivo AutoClicker-Setup.exe (ou o pacote Portátil .zip).',
        'Execute o instalador .exe (ou extraia e abra a versão portátil).',
        'Pressione a tecla de atalho F6 a qualquer momento para iniciar ou parar.',
      ],
      placeholderNotice:
        'URL de espaço reservado padrão detectada. Hospede seu binário compilado em /downloads/ ou atualize DOWNLOAD_CONFIG em src/config/appConfig.ts.',
      downloadStarted: 'Seu download foi iniciado.',
    },
    simulator: {
      heading: 'Experimente o Simulador Antes de Baixar',
      subtext:
        'Prévia ao vivo no navegador — teste seu CPS, calibre o modo humanizador ou exporte as configurações como script do Windows.',
      exportWindowsScript: 'Salvar e Exportar como Script Windows (.ahk / .ps1)',
      exportAhk: 'Exportar .ahk',
      exportPs1: 'Exportar .ps1',
    },
    changelog: {
      title: 'Histórico de Versões',
      subtitle: 'Atualizações recentes do aplicativo desktop e do simulador web.',
      entries: [
        {
          version: 'v2.4.0',
          date: '2026-12',
          notes:
            'Adicionados instalador Windows 64-bit (.exe), pacote portátil (.zip), painel SHA-256 e exportação de scripts .ahk / .ps1.',
        },
        {
          version: 'v2.3.0',
          date: '2026-10',
          notes:
            'Lançamento do Modo Humanizador com variação de intervalo, microdeslocamento e timer via Web Worker.',
        },
        {
          version: 'v2.2.0',
          date: '2026-08',
          notes:
            'Estúdio Visual de Macros Multi-Alvo com salvamento em JSON e exportação de Extensão Chrome Manifest V3.',
        },
      ],
    },
    footer: {
      privacyNote: 'Execução 100% Local no Navegador · Zero Telemetria · Dados em localStorage',
      localExecution: 'Suíte Web Estática',
    },
  },
  fr: {
    dir: 'ltr',
    langName: 'Français',
    nav: {
      workspace: 'Atelier',
      howItWorks: 'Fonctionnement',
      safety: 'Sécurité Locale',
      faq: 'FAQ',
    },
    hero: {
      headline: 'Auto-Click Web de Précision & Studio de Macros',
      subtitle:
        'Mesurez votre vitesse CPS manuelle ou automatisée, concevez des séquences multi-cibles et générez un Bookmarklet ou une extension Chrome 100 % en local.',
    },
    tabs: {
      clicker: 'Arène CPS & Clicker',
      macro: 'Studio de Macros',
      generator: 'Générateur Multi-Sites',
    },
    telemetry: {
      statusRunning: 'Actif',
      statusIdle: 'Prêt',
      elapsed: 'Durée',
      totalClicks: 'Total Clics',
      peakCps: 'Pic CPS',
      consistency: 'Régularité',
      emergencyStopHint: 'Arrêt d’urgence',
      stopNow: 'Arrêter',
      resetSession: 'Réinitialiser',
      workerActive: 'Timer Web Worker',
    },
    clicker: {
      arenaTitle: 'Zone de Clic Interactive & CPS',
      arenaHint: 'Cliquez manuellement dans la zone ou lancez le moteur automatique pour mesurer la cadence.',
      tapHere: 'Cliquez ou Lancez le Moteur Ici',
      liveCps: 'Clics / Sec',
      consistencyChartTitle: 'Cadence sur 3 Secondes',
      manualSource: 'Manuel',
      autoSource: 'Automatique',
      intervalTitle: 'Intervalle de Clic',
      hours: 'Heures',
      minutes: 'Min',
      seconds: 'Sec',
      milliseconds: 'Ms',
      effectiveRate: 'Intervalle effectif',
      minIntervalNote: 'L’intervalle minimal sûr dans le navigateur est de 10 ms.',
      clickBehaviorTitle: 'Type de Clic & Répétition',
      clickType: 'Action',
      singleClick: 'Simple',
      doubleClick: 'Double',
      rightClick: 'Clic Droit',
      repeatTitle: 'Mode de Répétition',
      infiniteLoop: 'Boucle Infinie',
      finiteCount: 'Nombre Fixe',
      repeatPlaceholder: 'Clics',
      humanizerTitle: 'Mode Humaniseur',
      humanizerDesc: 'Ajoute une variation naturelle aux délais et un léger décalage spatial.',
      jitterLabel: 'Gigue Temporelle',
      offsetLabel: 'Micro-Décalage',
      startAutoClicker: 'Démarrer l’Auto-Click',
      stopAutoClicker: 'Arrêter l’Auto-Click',
      stopHotkeyLabel: 'Raccourci d’arrêt',
      lastRightClickNotice: 'Menu contextuel clic droit simulé dans la zone.',
    },
    macro: {
      canvasTitle: 'Canevas Visuel des Cibles',
      canvasHint: 'Cliquez sur le plateau pour placer des repères numérotés ou faites-les glisser.',
      emptyCanvasTitle: 'Aucune Cible Placée',
      emptyCanvasDesc: 'Cliquez dans cette zone pour poser la Cible 1 et démarrer votre séquence.',
      addStepHint: 'Cliquez sur la zone pour ajouter',
      playMacro: 'Lire la Macro',
      stopMacro: 'Arrêter la Macro',
      clearCanvas: 'Tout Effacer',
      loopCountLabel: 'Répétitions',
      infiniteZeroHint: '0 = infini',
      sequenceTitle: 'Séquence d’Étapes',
      waitMsLabel: 'Attente (ms)',
      stepLabelPlaceholder: 'Nom de la cible',
      removeStep: 'Supprimer l’étape',
      presetsTitle: 'Préréglages Locaux',
      presetNamePlaceholder: 'Nom du préréglage',
      savePreset: 'Enregistrer',
      loadPreset: 'Charger',
      deletePreset: 'Supprimer',
      exportJson: 'Exporter JSON',
      importJson: 'Importer JSON',
      importErrorInvalidJson: 'Syntaxe JSON invalide. Vérifiez votre fichier ou texte.',
      importErrorInvalidSchema: 'Le JSON doit contenir un nom valide et des coordonnées d’étapes.',
      importSuccess: 'Macro importée et enregistrée localement.',
      savedToast: 'Préréglage enregistré dans le navigateur.',
      activeStepLabel: 'Étape en cours',
    },
    generator: {
      title: 'Compilateur Universel Multi-Sites',
      subtitle:
        'Compilez vos réglages en Bookmarklet portable ou en extension Chrome Manifest V3 entièrement côté client.',
      configTitle: 'Configuration Cible & Raccourci',
      intervalMs: 'Intervalle (ms)',
      jitterPercent: 'Humaniseur (%)',
      hotkeyLabel: 'Raccourci Clavier',
      targetModeLabel: 'Stratégie de Cible',
      modeSelector: 'Sélecteur CSS',
      modeCoordinates: 'Coordonnées X / Y',
      modeCursor: 'Suivre le Curseur',
      selectorLabel: 'Sélecteur CSS',
      coordXLabel: 'X (px)',
      coordYLabel: 'Y (px)',
      maxClicksLabel: 'Clics Max (0 = ∞)',
      syncFromClicker: 'Synchroniser depuis le Clicker',
      bookmarkletTitle: 'Bookmarklet Glisser-Déposer',
      bookmarkletDesc:
        'Glissez ce bouton vers votre barre de favoris puis cliquez dessus sur n’importe quel site pour afficher le panneau.',
      dragButtonLabel: 'Outil PulseClick',
      copyCode: 'Copier le Code',
      copied: 'Copié',
      extensionTitle: 'Extension Chrome (Manifest V3 .zip)',
      extensionDesc:
        'Génère une archive propre sans télémétrie en mémoire via JSZip. Aucun envoi vers un serveur.',
      downloadZip: 'Télécharger l’Extension (.zip)',
      generatingZip: 'Compilation Zip...',
      zipReadyNote: 'Inclut manifest.json, background.js, content.js, popup.html et popup.js.',
      installStepsTitle: 'Installer dans Chrome / Edge / Brave',
      installSteps: [
        'Décompressez le fichier .zip téléchargé dans un dossier local.',
        'Ouvrez chrome://extensions et activez le Mode développeur.',
        'Cliquez sur « Charger l’extension non empaquetée » et sélectionnez le dossier.',
      ],
    },
    sponsors: {
      toggleLabel: 'Emplacements Sponsors',
      topSlotLabel: 'Sponsorisé · Bannière Haute 728×90',
      topSlotTitle: 'Périphériques Ergonomiques de Précision',
      topSlotDesc: 'Emplacement modulable prêt pour AdSense ou partenaires directs.',
      sidebarSlotLabel: 'Encart Latéral · 300×250',
      sidebarSlotTitle: 'Matériel à Faible Latence',
      sidebarSlotDesc: 'Surface vitrée discrète intégrée au thème clair.',
      bottomSlotLabel: 'Bannière Partenaire Basse',
      bottomSlotTitle: 'Utilitaires de Productivité Navigateur',
      bottomSlotDesc: 'Masquez ou affichez ces emplacements à tout moment.',
      hideSlot: 'Masquer',
    },
    howItWorks: {
      title: 'Fonctionnement en Trois Étapes',
      subtitle: 'Passez du calibrage local à l’automatisation sur onglets externes en quelques secondes.',
      steps: [
        {
          number: '01',
          title: 'Calibrez Localement',
          description:
            'Réglez les intervalles au millième de seconde, le nombre de répétitions et l’humaniseur dans l’Arène CPS.',
        },
        {
          number: '02',
          title: 'Orchestrez vos Macros',
          description:
            'Disposez des repères numérotés sur le canevas visuel, ajustez chaque délai et sauvegardez en JSON.',
        },
        {
          number: '03',
          title: 'Déployez sur Tout Site',
          description:
            'Glissez le Bookmarklet dans vos favoris ou téléchargez l’extension Chrome Manifest V3 compilée localement.',
        },
      ],
    },
    safety: {
      title: 'Pourquoi 100 % Local et Sûr ?',
      subtitle: 'Conçu exclusivement avec les API standard du navigateur — aucun binaire, aucun serveur.',
      pillars: [
        {
          title: 'Zéro Logiciel Exécutable',
          description:
            'Contrairement aux utilitaires .exe ou .dmg, tout fonctionne en JavaScript transparent dans votre navigateur.',
        },
        {
          title: 'Zéro Envoi Serveur',
          description:
            'Vos macros et archives .zip sont générées localement en mémoire et stockées uniquement dans localStorage.',
        },
        {
          title: 'Arrêt d’Urgence Instantané',
          description:
            'Appuyez sur Échap (Esc) à tout moment pour couper immédiatement les cycles et libérer le Web Worker.',
        },
      ],
    },
    faq: {
      title: 'Questions Fréquentes',
      subtitle: 'Comprendre le bac à sable du navigateur, la précision et l’automatisation multi-onglets.',
      items: [
        {
          question: 'Pourquoi une page web ne peut-elle pas cliquer hors de son onglet ?',
          answer:
            'Par sécurité, les navigateurs isolent chaque page dans un bac à sable empêchant de piloter le curseur système. L’Arène et le Studio opèrent ici, tandis que le Bookmarklet et l’Extension s’exécutent sur les onglets externes de votre choix.',
        },
        {
          question: 'Quelle différence entre le Bookmarklet et l’Extension Chrome ?',
          answer:
            'Le Bookmarklet se lance d’un clic depuis vos favoris sans installation. L’Extension Manifest V3 persiste au rechargement et gère des raccourcis clavier comme F6 ou Ctrl+Shift+X.',
        },
        {
          question: 'Comment fonctionne le Mode Humaniseur ?',
          answer:
            'Au lieu d’une cadence mécanique fixe, il applique une variance aléatoire au délai entre clics ainsi qu’un micro-décalage en pixels.',
        },
        {
          question: 'Pourquoi utiliser un Web Worker pour le minuteur ?',
          answer:
            'Les navigateurs ralentissent setTimeout dans les onglets inactifs ; un Web Worker dédié préserve la régularité sans surcharger le processeur.',
        },
        {
          question: 'Pourquoi Windows SmartScreen peut-il afficher un avertissement sur un .exe récent ?',
          answer:
            'Windows Defender SmartScreen signale les utilitaires récents tant qu’ils n’ont pas encore acquis de réputation ou de certificat EV. Vérifiez toujours que l’empreinte SHA-256 affichée ici correspond au fichier téléchargé avant de cliquer sur « Informations complémentaires » puis « Exécuter quand même ».',
        },
        {
          question: 'Quelle différence entre l’Installeur (.exe) et la Version Portable (.zip) ?',
          answer:
            'L’installeur (.exe) crée des raccourcis dans le menu Démarrer. La version portable (.zip) s’exécute directement depuis n’importe quel dossier ou clé USB sans modifier le registre Windows.',
        },
      ],
    },
    windowsDownload: {
      primaryCta: 'Télécharger pour Windows (.exe)',
      portableLink: 'Télécharger Version Portable (.zip)',
      trustPills: ['100 % Sain', 'Sans Adware', 'Windows 10/11'],
      verifyToggle: 'Vérifier SHA-256 et Configuration Requise',
      sha256Label: 'Empreinte SHA-256',
      osLabel: 'Système Pris en Charge',
      copyChecksum: 'Copier l’empreinte',
      checksumCopied: 'Copié',
      guideTitle: 'Comment Lancer',
      guideClose: 'Fermer',
      guideSteps: [
        'Téléchargez AutoClicker-Setup.exe (ou l’archive Portable .zip).',
        'Exécutez le fichier .exe (ou extrayez et lancez la version portable).',
        'Appuyez sur la touche F6 à tout moment pour démarrer ou arrêter.',
      ],
      placeholderNotice:
        'URL de démonstration par défaut détectée. Placez votre exécutable dans /downloads/ ou modifiez DOWNLOAD_CONFIG dans src/config/appConfig.ts.',
      downloadStarted: 'Le téléchargement a démarré.',
    },
    simulator: {
      heading: 'Essayer le Simulateur Avant de Télécharger',
      subtext:
        'Aperçu en direct dans le navigateur — calibrez votre vitesse CPS, activez l’humaniseur ou exportez vos réglages en script Windows.',
      exportWindowsScript: 'Enregistrer et Exporter en Script Windows (.ahk / .ps1)',
      exportAhk: 'Exporter .ahk',
      exportPs1: 'Exporter .ps1',
    },
    changelog: {
      title: 'Journal des Versions',
      subtitle: 'Historique récent de l’application bureau et du simulateur web.',
      entries: [
        {
          version: 'v2.4.0',
          date: '2026-12',
          notes:
            'Ajout de l’installeur Windows 64 bits (.exe), de l’archive portable (.zip), du panneau SHA-256 et de l’export .ahk / .ps1.',
        },
        {
          version: 'v2.3.0',
          date: '2026-10',
          notes:
            'Introduction du Mode Humaniseur (gigue temporelle et micro-décalage) et du minuteur Web Worker.',
        },
        {
          version: 'v2.2.0',
          date: '2026-08',
          notes:
            'Lancement du Studio de Macros Multi-Cibles avec sauvegarde JSON et export d’extension Chrome Manifest V3.',
        },
      ],
    },
    footer: {
      privacyNote: 'Exécution 100 % Côté Client · Zéro Télémétrie · Préférences dans localStorage',
      localExecution: 'Suite Web Statique',
    },
  },
};
