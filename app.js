const ASSET_VERSION = window.NAIWA_ASSET_VERSION || "230";
const GLYPHS = window.NAIWA_GLYPHS || [];
const META_MAP = Object.fromEntries(
  GLYPHS.map(it => [
    it.ch,
    { url: `./stickers/${it.f}?v=${ASSET_VERSION}`, r: it.r || 0.85 }
  ])
);
const SUPPORTED = new Set(GLYPHS.map(it => it.ch));

const I18N = {
  "zh-CN": {
    htmlLang: "zh-CN",
    nativeName: "简体中文",
    title: "奶蛙字体",
    wordmarkAria: "奶蛙字体",
    mascotAria: "点击互动",
    mascotAlt: "奶蛙",
    githubAria: "前往 GitHub 仓库",
    githubTooltip: "查看源码",
    langMenuAria: "选择语言",
    musicLabel: "音乐",
    musicPlay: "开启音乐",
    musicMute: "关闭音乐",
    playgroundAria: "字体预览",
    settingsBtn: "设置",
    settingsAria: "样式设置",
    modeAria: "字体版本",
    modeColor: "彩色版",
    modeMono: "单色版",
    bgAria: "画布底色",
    bgDark: "深咖底",
    bgCream: "暖米底",
    bgLight: "浅灰底",
    bgChecker: "透明底",
    animAria: "动态效果",
    animStill: "静止",
    animShake: "抖动",
    sizeLabel: "字号",
    gapLabel: "字距",
    colorLabel: "颜色",
    downloadBtn: "下载字体",
    downloadMenuAria: "选择下载版本",
    dlColorLabel: "彩色版",
    dlMonoLabel: "单色版",
    exportBtn: "导出图片",
    editorAria: "预览输入区",
    editorPlaceholder: "输入文字…",
    randomBtn: "随机文案",
    randomTip: "随机填入示例文字",
    fallbackPrefix: "暂未收录：",
    compatHeading: "可用范围",
    compatColEdition: "版本",
    compatColSystem: "系统",
    compatColColor: "彩色版",
    compatColMono: "单色版",
    compatYes: "支持",
    compatNo: "不支持",
    winVersionTip: "Windows 10、Windows 11",
    winColorNoTip: "彩色版在 Windows 中会自动回退为单色显示",
    androidColorNoTip: "彩色版在 Android 中会自动回退为单色显示",
    footerText: "奶蛙字体仅供个人非商业学习交流",
    toastDownloading: label => `正在下载${label}`,
    toastAudioRetry: "音频未能播放，请再试一次",
    toastEmptyExport: "请先输入文字",
    toastNoGlyphsExport: "当前文字暂未收录，无法导出",
    toastExportColor: "已导出彩色版图片",
    toastExportMono: "已导出单色版图片"
  },
  "zh-TW": {
    htmlLang: "zh-Hant",
    nativeName: "繁體中文",
    title: "奶蛙字體",
    wordmarkAria: "奶蛙字體",
    mascotAria: "點擊互動",
    mascotAlt: "奶蛙",
    githubAria: "前往 GitHub 儲存庫",
    githubTooltip: "檢視原始碼",
    langMenuAria: "選擇語言",
    musicLabel: "音樂",
    musicPlay: "開啟音樂",
    musicMute: "關閉音樂",
    playgroundAria: "字體預覽",
    settingsBtn: "設定",
    settingsAria: "樣式設定",
    modeAria: "字體版本",
    modeColor: "彩色版",
    modeMono: "單色版",
    bgAria: "畫布底色",
    bgDark: "深咖底",
    bgCream: "暖米底",
    bgLight: "淺灰底",
    bgChecker: "透明底",
    animAria: "動態效果",
    animStill: "靜止",
    animShake: "抖動",
    sizeLabel: "字級",
    gapLabel: "字距",
    colorLabel: "顏色",
    downloadBtn: "下載字體",
    downloadMenuAria: "選擇下載版本",
    dlColorLabel: "彩色版",
    dlMonoLabel: "單色版",
    exportBtn: "匯出圖片",
    editorAria: "預覽輸入區",
    editorPlaceholder: "輸入文字…",
    randomBtn: "隨機文案",
    randomTip: "隨機填入範例文字",
    fallbackPrefix: "暫未收錄：",
    compatHeading: "適用範圍",
    compatColEdition: "版本",
    compatColSystem: "系統",
    compatColColor: "彩色版",
    compatColMono: "單色版",
    compatYes: "支援",
    compatNo: "不支援",
    winVersionTip: "Windows 10、Windows 11",
    winColorNoTip: "彩色版在 Windows 中會自動回退為單色顯示",
    androidColorNoTip: "彩色版在 Android 中會自動回退為單色顯示",
    footerText: "奶蛙字體僅供個人非商業學習交流",
    toastDownloading: label => `正在下載${label}`,
    toastAudioRetry: "音訊未能播放，請再試一次",
    toastEmptyExport: "請先輸入文字",
    toastNoGlyphsExport: "目前文字暫未收錄，無法匯出",
    toastExportColor: "已匯出彩色版圖片",
    toastExportMono: "已匯出單色版圖片"
  },
  en: {
    htmlLang: "en",
    nativeName: "English",
    title: "Naiwa Font",
    wordmarkAria: "Naiwa Font",
    mascotAria: "Tap mascot",
    mascotAlt: "Naiwa",
    githubAria: "Open GitHub repository",
    githubTooltip: "View source",
    langMenuAria: "Choose language",
    musicLabel: "Music",
    musicPlay: "Play music",
    musicMute: "Mute music",
    playgroundAria: "Font preview",
    settingsBtn: "Settings",
    settingsAria: "Style settings",
    modeAria: "Font edition",
    modeColor: "Color",
    modeMono: "Monochrome",
    bgAria: "Canvas background",
    bgDark: "Dark",
    bgCream: "Cream",
    bgLight: "Light",
    bgChecker: "Transparent",
    animAria: "Motion",
    animStill: "Still",
    animShake: "Shake",
    sizeLabel: "Size",
    gapLabel: "Spacing",
    colorLabel: "Color",
    downloadBtn: "Download",
    downloadMenuAria: "Choose font edition",
    dlColorLabel: "Color",
    dlMonoLabel: "Monochrome",
    exportBtn: "Export image",
    editorAria: "Preview editor",
    editorPlaceholder: "Type here…",
    randomBtn: "Random text",
    randomTip: "Insert random sample",
    fallbackPrefix: "Unsupported: ",
    compatHeading: "Compatibility",
    compatColEdition: "Edition",
    compatColSystem: "System",
    compatColColor: "Color",
    compatColMono: "Monochrome",
    compatYes: "Supported",
    compatNo: "Unsupported",
    winVersionTip: "Windows 10 and Windows 11",
    winColorNoTip: "Displays monochrome outlines on Windows instead of color",
    androidColorNoTip: "Displays monochrome outlines on Android instead of color",
    footerText: "Naiwa Font is for personal non-commercial use",
    toastDownloading: label => `Downloading ${label}`,
    toastAudioRetry: "Could not play audio, please try again",
    toastEmptyExport: "Please enter some text first",
    toastNoGlyphsExport: "Current characters are not supported for export",
    toastExportColor: "Exported color image",
    toastExportMono: "Exported monochrome image"
  },
  ja: {
    htmlLang: "ja",
    nativeName: "日本語",
    title: "ナイワフォント",
    wordmarkAria: "ナイワフォント",
    mascotAria: "マスコットをタップ",
    mascotAlt: "ナイワ",
    githubAria: "GitHub リポジトリを開く",
    githubTooltip: "ソースを見る",
    langMenuAria: "言語を選択",
    musicLabel: "音楽",
    musicPlay: "音楽を再生",
    musicMute: "音楽を停止",
    playgroundAria: "フォントプレビュー",
    settingsBtn: "設定",
    settingsAria: "表示設定",
    modeAria: "フォント種類",
    modeColor: "カラー",
    modeMono: "単色",
    bgAria: "背景色",
    bgDark: "ダーク",
    bgCream: "クリーム",
    bgLight: "ライト",
    bgChecker: "透明",
    animAria: "動き",
    animStill: "静止",
    animShake: "揺れ",
    sizeLabel: "サイズ",
    gapLabel: "字間",
    colorLabel: "色",
    downloadBtn: "ダウンロード",
    downloadMenuAria: "フォント形式を選択",
    dlColorLabel: "カラー",
    dlMonoLabel: "単色",
    exportBtn: "画像を保存",
    editorAria: "プレビュー入力欄",
    editorPlaceholder: "文字を入力…",
    randomBtn: "ランダム文",
    randomTip: "サンプル文字をランダムに入力",
    fallbackPrefix: "未収録：",
    compatHeading: "対応環境",
    compatColEdition: "種類",
    compatColSystem: "システム",
    compatColColor: "カラー",
    compatColMono: "単色",
    compatYes: "対応",
    compatNo: "非対応",
    winVersionTip: "Windows 10 および Windows 11",
    winColorNoTip: "Windows ではカラーではなく単色で表示されます",
    androidColorNoTip: "Android ではカラーではなく単色で表示されます",
    footerText: "個人での非商用利用に限ります",
    toastDownloading: label => `${label}をダウンロード中`,
    toastAudioRetry: "音声を再生できませんでした",
    toastEmptyExport: "先に文字を入力してください",
    toastNoGlyphsExport: "書き出し可能な文字がありません",
    toastExportColor: "カラー画像を保存しました",
    toastExportMono: "単色画像を保存しました"
  },
  ko: {
    htmlLang: "ko",
    nativeName: "한국어",
    title: "나이와 폰트",
    wordmarkAria: "나이와 폰트",
    mascotAria: "마스코트 누르기",
    mascotAlt: "나이와",
    githubAria: "GitHub 저장소 열기",
    githubTooltip: "소스 보기",
    langMenuAria: "언어 선택",
    musicLabel: "음악",
    musicPlay: "음악 재생",
    musicMute: "음악 끄기",
    playgroundAria: "폰트 미리보기",
    settingsBtn: "설정",
    settingsAria: "스타일 설정",
    modeAria: "폰트 버전",
    modeColor: "컬러",
    modeMono: "단색",
    bgAria: "배경색",
    bgDark: "다크",
    bgCream: "크림",
    bgLight: "라이트",
    bgChecker: "투명",
    animAria: "움직임",
    animStill: "정지",
    animShake: "흔들림",
    sizeLabel: "크기",
    gapLabel: "자간",
    colorLabel: "색상",
    downloadBtn: "다운로드",
    downloadMenuAria: "폰트 버전 선택",
    dlColorLabel: "컬러",
    dlMonoLabel: "단색",
    exportBtn: "이미지 저장",
    editorAria: "미리보기 입력창",
    editorPlaceholder: "문구를 입력하세요…",
    randomBtn: "랜덤 문구",
    randomTip: "예시 문구를 무작위로 입력",
    fallbackPrefix: "미지원 문자: ",
    compatHeading: "지원 환경",
    compatColEdition: "버전",
    compatColSystem: "시스템",
    compatColColor: "컬러",
    compatColMono: "단색",
    compatYes: "지원",
    compatNo: "미지원",
    winVersionTip: "Windows 10 및 Windows 11",
    winColorNoTip: "Windows에서는 컬러 대신 단색으로 표시됩니다",
    androidColorNoTip: "Android에서는 컬러 대신 단색으로 표시됩니다",
    footerText: "개인 비상업적 용도로만 사용할 수 있습니다",
    toastDownloading: label => `${label} 다운로드 중`,
    toastAudioRetry: "오디오를 재생하지 못했습니다",
    toastEmptyExport: "먼저 문구를 입력해 주세요",
    toastNoGlyphsExport: "내보낼 수 있는 글자가 없습니다",
    toastExportColor: "컬러 이미지를 저장했습니다",
    toastExportMono: "단색 이미지를 저장했습니다"
  },
  es: {
    htmlLang: "es",
    nativeName: "Español",
    title: "Fuente Naiwa",
    wordmarkAria: "Fuente Naiwa",
    mascotAria: "Tocar mascota",
    mascotAlt: "Naiwa",
    githubAria: "Abrir repositorio en GitHub",
    githubTooltip: "Ver código",
    langMenuAria: "Elegir idioma",
    musicLabel: "Música",
    musicPlay: "Reproducir música",
    musicMute: "Silenciar música",
    playgroundAria: "Vista previa de fuente",
    settingsBtn: "Ajustes",
    settingsAria: "Ajustes de estilo",
    modeAria: "Versión de fuente",
    modeColor: "Color",
    modeMono: "Monocromo",
    bgAria: "Fondo del lienzo",
    bgDark: "Oscuro",
    bgCream: "Crema",
    bgLight: "Claro",
    bgChecker: "Transparente",
    animAria: "Movimiento",
    animStill: "Fijo",
    animShake: "Vibrar",
    sizeLabel: "Tamaño",
    gapLabel: "Espacio",
    colorLabel: "Color",
    downloadBtn: "Descargar",
    downloadMenuAria: "Elegir versión de fuente",
    dlColorLabel: "Color",
    dlMonoLabel: "Monocromo",
    exportBtn: "Exportar imagen",
    editorAria: "Editor de vista previa",
    editorPlaceholder: "Escribe aquí…",
    randomBtn: "Texto aleatorio",
    randomTip: "Insertar ejemplo aleatorio",
    fallbackPrefix: "No compatible: ",
    compatHeading: "Compatibilidad",
    compatColEdition: "Versión",
    compatColSystem: "Sistema",
    compatColColor: "Color",
    compatColMono: "Monocromo",
    compatYes: "Compatible",
    compatNo: "No compatible",
    winVersionTip: "Windows 10 y Windows 11",
    winColorNoTip: "En Windows se muestra en monocromo en lugar de color",
    androidColorNoTip: "En Android se muestra en monocromo en lugar de color",
    footerText: "Fuente Naiwa es solo para uso personal no comercial",
    toastDownloading: label => `Descargando ${label}`,
    toastAudioRetry: "No se pudo reproducir el audio, inténtalo de nuevo",
    toastEmptyExport: "Escribe algo de texto primero",
    toastNoGlyphsExport: "Los caracteres actuales no se pueden exportar",
    toastExportColor: "Imagen en color exportada",
    toastExportMono: "Imagen monocroma exportada"
  }
};

const RANDOM_SAMPLES = [
  "NAIWA 2026!\nHello, 「cafe」~",
  "NAIWA!\n★ Super Fun ★",
  "Hello, naiwa!\n(yay!) ♥",
  "「2026」￥99\n100% sweet~",
  "cafe & tea~\n24h open ♪",
  "2 + 2 = 4\nπ ≈ 3.14 ∞",
  "Good Day!\n☀ 26℃ ☁",
  "Lucky #7\n☆ 100% ☆",
  "Hey! (o_o)\n♪ la la la ♫",
  "《Naiwa》\nVol. 2026!",
  "$9.99 & €8.50\n£7.50 ¥99",
  "½ + ¼ = ¾\n√9 = 3 ✓"
];

const DEFAULTS = {
  mode: "3d",
  bg: "dark",
  anim: "still",
  size: 96,
  gap: 4,
  color: "#b87600"
};

const VALID_MODES = new Set(["3d", "mono"]);
const VALID_BGS = new Set(["dark", "cream", "light", "checker"]);
const VALID_ANIMS = new Set(["still", "shake"]);
const LANG_STORAGE_KEY = "naiwa-lang";
const INIT_TEXT = RANDOM_SAMPLES[0];
const MOBILE_MQ = window.matchMedia("(max-width: 720px)");

const playgroundSection = document.getElementById("playgroundSection");
const stage = document.getElementById("stage");
const ce3d = document.getElementById("ce3d");
const monoInput = document.getElementById("monoInput");
const controlsPanel = document.getElementById("controlsPanel");
const settingsBtn = document.getElementById("settingsBtn");
const settingsBtnLabel = document.getElementById("settingsBtnLabel");
const modeSel = document.getElementById("modeSel");
const bgSel = document.getElementById("bgSel");
const animSel = document.getElementById("animSel");
const sizeRange = document.getElementById("sizeRange");
const gapRange = document.getElementById("gapRange");
const sizeVal = document.getElementById("sizeVal");
const gapVal = document.getElementById("gapVal");
const monoColor = document.getElementById("monoColor");
const monoColorWrap = document.getElementById("monoColorWrap");
const fallbackNote = document.getElementById("fallbackNote");
const fallbackText = document.getElementById("fallbackText");
const randomBtn = document.getElementById("randomBtn");
const randomBtnLabel = document.getElementById("randomBtnLabel");
const heroWordmark = document.getElementById("heroWordmark");
const heroMascotBtn = document.getElementById("heroMascotBtn");
const heroMascot = document.getElementById("heroMascot");
const githubLink = document.getElementById("githubLink");
const langMenuWrap = document.getElementById("langMenuWrap");
const langBtn = document.getElementById("langBtn");
const langBtnLabel = document.getElementById("langBtnLabel");
const langPopover = document.getElementById("langPopover");
const footerText = document.getElementById("footerText");
const toast = document.getElementById("toast");

const downloadMenuWrap = document.getElementById("downloadMenuWrap");
const downloadBtn = document.getElementById("downloadBtn");
const downloadBtnLabel = document.getElementById("downloadBtnLabel");
const downloadPopover = document.getElementById("downloadPopover");
const dlColorText = document.getElementById("dlColorText");
const dlMonoText = document.getElementById("dlMonoText");
const exportPngBtn = document.getElementById("exportPngBtn");

const optModeColor = document.getElementById("optModeColor");
const optModeMono = document.getElementById("optModeMono");
const optBgDark = document.getElementById("optBgDark");
const optBgCream = document.getElementById("optBgCream");
const optBgLight = document.getElementById("optBgLight");
const optBgChecker = document.getElementById("optBgChecker");
const optAnimStill = document.getElementById("optAnimStill");
const optAnimShake = document.getElementById("optAnimShake");
const sizeLabel = document.getElementById("sizeLabel");
const gapLabel = document.getElementById("gapLabel");
const colorLabel = document.getElementById("colorLabel");

const compatHeading = document.getElementById("compatHeading");

const bgm = document.getElementById("bgm");
const bgmToggle = document.getElementById("bgmToggle");
const bgmLabel = document.getElementById("bgmLabel");

const state = { lang: "zh-CN", ...DEFAULTS };
let langInUrl = false;
let prevMode = "3d";
let isComposing = false;
let toastTimer = null;
const imgCache = new Map();

function t() {
  return I18N[state.lang] || I18N["zh-CN"];
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// ---------------------------------------------------------------------------
// 6-language detection, dropdown menu & localization
// ---------------------------------------------------------------------------

function normalizeLangTag(raw) {
  if (typeof raw !== "string") return null;
  const tag = raw.trim().toLowerCase().replace(/_/g, "-");
  if (!tag) return null;
  if (tag === "zh" || tag === "zh-cn" || tag === "zh-sg" || tag.startsWith("zh-hans")) {
    return "zh-CN";
  }
  if (tag === "zh-tw" || tag === "zh-hk" || tag === "zh-mo" || tag.startsWith("zh-hant")) {
    return "zh-TW";
  }
  if (tag.startsWith("zh")) return "zh-CN";
  if (tag === "ja" || tag.startsWith("ja-")) return "ja";
  if (tag === "ko" || tag.startsWith("ko-")) return "ko";
  if (tag === "es" || tag.startsWith("es-")) return "es";
  if (tag === "en" || tag.startsWith("en-")) return "en";
  return null;
}

function detectSystemLang() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  for (const entry of candidates) {
    const matched = normalizeLangTag(entry);
    if (matched) return matched;
  }
  return "en";
}

function readSavedLang() {
  try {
    return normalizeLangTag(window.localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return null;
  }
}

function saveLangPreference(lang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {}
}

function applyLanguageUI() {
  const dict = t();
  document.documentElement.lang = dict.htmlLang;
  document.title = dict.title;

  heroWordmark.setAttribute("aria-label", dict.wordmarkAria);
  heroMascotBtn.setAttribute("aria-label", dict.mascotAria);
  heroMascot.alt = dict.mascotAlt;

  githubLink.setAttribute("aria-label", dict.githubAria);
  githubLink.setAttribute("data-tooltip", dict.githubTooltip);

  langBtnLabel.textContent = dict.nativeName;
  langBtn.setAttribute("aria-label", dict.langMenuAria);
  langPopover.setAttribute("aria-label", dict.langMenuAria);
  langPopover.querySelectorAll(".lang-row").forEach(row => {
    row.setAttribute("aria-checked", row.dataset.lang === state.lang ? "true" : "false");
  });

  bgmLabel.textContent = dict.musicLabel;
  updateBgmTooltip(!bgm.paused);

  playgroundSection.setAttribute("aria-label", dict.playgroundAria);
  settingsBtnLabel.textContent = dict.settingsBtn;
  settingsBtn.setAttribute("aria-label", dict.settingsAria);

  modeSel.setAttribute("aria-label", dict.modeAria);
  optModeColor.textContent = dict.modeColor;
  optModeMono.textContent = dict.modeMono;

  bgSel.setAttribute("aria-label", dict.bgAria);
  optBgDark.textContent = dict.bgDark;
  optBgCream.textContent = dict.bgCream;
  optBgLight.textContent = dict.bgLight;
  optBgChecker.textContent = dict.bgChecker;

  animSel.setAttribute("aria-label", dict.animAria);
  optAnimStill.textContent = dict.animStill;
  optAnimShake.textContent = dict.animShake;

  sizeLabel.textContent = dict.sizeLabel;
  gapLabel.textContent = dict.gapLabel;
  colorLabel.textContent = dict.colorLabel;

  downloadBtnLabel.textContent = dict.downloadBtn;
  downloadPopover.setAttribute("aria-label", dict.downloadMenuAria);
  dlColorText.textContent = dict.dlColorLabel;
  dlMonoText.textContent = dict.dlMonoLabel;

  exportPngBtn.textContent = dict.exportBtn;

  ce3d.setAttribute("aria-label", dict.editorAria);
  ce3d.setAttribute("data-placeholder", dict.editorPlaceholder);
  monoInput.setAttribute("aria-label", dict.editorAria);
  monoInput.placeholder = dict.editorPlaceholder;

  randomBtnLabel.textContent = dict.randomBtn;
  randomBtn.setAttribute("data-tooltip", dict.randomTip);

  compatHeading.textContent = dict.compatHeading;
  document.querySelectorAll(".compat-edition-col").forEach(el => {
    el.textContent = dict.compatColEdition;
  });
  document.querySelectorAll(".compat-system-col").forEach(el => {
    el.textContent = dict.compatColSystem;
  });
  document.querySelectorAll(".compat-color-label").forEach(el => {
    el.textContent = dict.compatColColor;
  });
  document.querySelectorAll(".compat-mono-label").forEach(el => {
    el.textContent = dict.compatColMono;
  });
  document.querySelectorAll(".compat-yes-text").forEach(el => {
    el.textContent = dict.compatYes;
  });
  document.querySelectorAll(".compat-no-text").forEach(el => {
    el.textContent = dict.compatNo;
  });
  document.querySelectorAll("[data-tip-key]").forEach(el => {
    const key = el.dataset.tipKey;
    if (key && dict[key]) {
      el.setAttribute("data-tooltip", dict[key]);
    }
  });

  footerText.textContent = dict.footerText;
  updateFallbackNote(getPlainText());
}

// ---------------------------------------------------------------------------
// Unified skeleton wordmark reveal (zero layout shift)
// ---------------------------------------------------------------------------

function attachImageWithSkeleton(slotEl, src, alt, widthPx, heightPx) {
  const im = document.createElement("img");
  im.alt = alt;
  im.decoding = "async";
  if (widthPx) im.width = widthPx;
  if (heightPx) im.height = heightPx;

  const reveal = () => {
    slotEl.classList.remove("is-loading");
    slotEl.classList.add("is-loaded");
  };

  im.addEventListener("load", reveal, { once: true });
  im.addEventListener("error", () => slotEl.classList.remove("is-loading"), { once: true });
  im.src = src;
  slotEl.appendChild(im);

  if (im.complete && im.naturalWidth > 0) {
    reveal();
  }
}

function hydrateWordmark() {
  heroWordmark.querySelectorAll(".wm-slot").forEach(slot => {
    const ch = slot.dataset.ch;
    const meta = META_MAP[ch];
    if (!meta) return;
    slot.style.setProperty("--r", String(meta.r));
    attachImageWithSkeleton(slot, meta.url, ch, Math.round(48 * meta.r), 48);
  });
}

// ---------------------------------------------------------------------------
// URL query-parameter state sync (lang, mode, bg, anim, size, gap, color)
// ---------------------------------------------------------------------------

function clampInt(val, min, max, fallback) {
  const n = Number.parseInt(val, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeHexColor(val, fallback) {
  if (typeof val !== "string") return fallback;
  const trimmed = val.trim().toLowerCase();
  return /^#[0-9a-f]{6}$/.test(trimmed) ? trimmed : fallback;
}

function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);

  const urlLang = normalizeLangTag(params.get("lang"));
  if (urlLang) {
    state.lang = urlLang;
    langInUrl = true;
  } else {
    state.lang = readSavedLang() || detectSystemLang();
    langInUrl = false;
  }

  const mode = params.get("mode");
  state.mode = mode && VALID_MODES.has(mode) ? mode : DEFAULTS.mode;

  const bg = params.get("bg");
  state.bg = bg && VALID_BGS.has(bg) ? bg : DEFAULTS.bg;

  const anim = params.get("anim");
  state.anim = anim && VALID_ANIMS.has(anim) ? anim : DEFAULTS.anim;

  state.size = clampInt(params.get("size"), 40, 180, DEFAULTS.size);
  state.gap = clampInt(params.get("gap"), -16, 32, DEFAULTS.gap);
  state.color = normalizeHexColor(params.get("color"), DEFAULTS.color);
}

function syncStateToUrl() {
  const params = new URLSearchParams();
  if (langInUrl) params.set("lang", state.lang);
  if (state.mode !== DEFAULTS.mode) params.set("mode", state.mode);
  if (state.bg !== DEFAULTS.bg) params.set("bg", state.bg);
  if (state.anim !== DEFAULTS.anim) params.set("anim", state.anim);
  if (state.size !== DEFAULTS.size) params.set("size", String(state.size));
  if (state.gap !== DEFAULTS.gap) params.set("gap", String(state.gap));
  if (state.color !== DEFAULTS.color) params.set("color", state.color);

  const qs = params.toString();
  const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
  window.history.replaceState(null, "", nextUrl);
}

function applyStateToControls() {
  modeSel.value = state.mode;
  bgSel.value = state.bg;
  animSel.value = state.anim;
  sizeRange.value = String(state.size);
  gapRange.value = String(state.gap);
  monoColor.value = state.color;
}

// ---------------------------------------------------------------------------
// Real-text span contenteditable editor (color mode)
// ---------------------------------------------------------------------------

function makeGlyphNode(ch) {
  if (ch === " " || ch === "\u00A0") {
    const sp = document.createElement("span");
    sp.className = "sp";
    sp.textContent = "\u00A0";
    return sp;
  }
  const meta = META_MAP[ch];
  if (meta) {
    const s = document.createElement("span");
    s.className = "g";
    s.style.width = `calc(var(--gsz-render, var(--gsz, 96px)) * ${meta.r})`;
    s.style.backgroundImage = `url("${meta.url}")`;
    s.textContent = ch;
    return s;
  }
  return document.createTextNode(ch);
}

function readPlainText(root) {
  let out = "";
  const walk = (node, isRoot) => {
    const children = [...node.childNodes];
    children.forEach((c, idx) => {
      if (c.nodeType === Node.TEXT_NODE) {
        out += c.nodeValue.replace(/\u00A0/g, " ");
      } else if (c.nodeType === Node.ELEMENT_NODE) {
        if (c.tagName === "BR") {
          if (c.dataset && c.dataset.sentinel === "1") return;
          out += "\n";
        } else if (c.tagName === "DIV" || c.tagName === "P") {
          if (isRoot && idx > 0 && !out.endsWith("\n")) out += "\n";
          walk(c, false);
        } else {
          walk(c, false);
        }
      }
    });
  };
  walk(root, true);
  return out;
}

function getSelectionOffsets(root) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return null;
  const r = sel.getRangeAt(0);
  if (!root.contains(r.startContainer) || !root.contains(r.endContainer)) return null;

  const preStart = r.cloneRange();
  preStart.selectNodeContents(root);
  preStart.setEnd(r.startContainer, r.startOffset);
  const start = readPlainText(preStart.cloneContents()).length;

  const preEnd = r.cloneRange();
  preEnd.selectNodeContents(root);
  preEnd.setEnd(r.endContainer, r.endOffset);
  const end = readPlainText(preEnd.cloneContents()).length;

  return { start, end };
}

function getCaretCharOffset(root) {
  const offsets = getSelectionOffsets(root);
  if (!offsets) return readPlainText(root).length;
  return offsets.end;
}

function setCaretCharOffset(root, target) {
  const sel = window.getSelection();
  if (!sel) return;
  let remaining = Math.max(0, target);
  let placed = false;

  const walk = node => {
    if (placed) return;
    for (const c of node.childNodes) {
      if (placed) return;
      if (c.nodeType === Node.TEXT_NODE) {
        const len = c.nodeValue.length;
        if (remaining <= len) {
          const r = document.createRange();
          r.setStart(c, remaining);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
          placed = true;
          return;
        }
        remaining -= len;
      } else if (c.nodeType === Node.ELEMENT_NODE) {
        if (c.tagName === "BR") {
          if (remaining === 0) {
            const r = document.createRange();
            r.setStartBefore(c);
            r.collapse(true);
            sel.removeAllRanges();
            sel.addRange(r);
            placed = true;
            return;
          }
          if (!(c.dataset && c.dataset.sentinel === "1")) {
            remaining -= 1;
          }
        } else {
          walk(c);
        }
      }
    }
  };

  walk(root);
  if (!placed) {
    const r = document.createRange();
    r.selectNodeContents(root);
    r.collapse(false);
    sel.removeAllRanges();
    sel.addRange(r);
  }
}

function updateFallbackNote(raw) {
  const skipped = [
    ...new Set(
      [...(raw || "")].filter(
        ch => ch !== "\n" && ch !== "\r" && ch !== " " && ch !== "\u00A0" && !SUPPORTED.has(ch)
      )
    )
  ];
  if (skipped.length > 0) {
    fallbackText.textContent = `${t().fallbackPrefix}${skipped.join(" ")}`;
    fallbackNote.hidden = false;
  } else {
    fallbackText.textContent = "";
    fallbackNote.hidden = true;
  }
}

function render3DFromText(text, keepCaretOffset = null) {
  const clean = (text || "").replace(/\r/g, "");
  const frag = document.createDocumentFragment();
  const lines = clean.split("\n");

  lines.forEach((line, li) => {
    if (li > 0) frag.appendChild(document.createElement("br"));
    for (const ch of line) {
      frag.appendChild(makeGlyphNode(ch));
    }
  });

  if (clean.endsWith("\n") && clean.length > 0) {
    const sentinel = document.createElement("br");
    sentinel.dataset.sentinel = "1";
    frag.appendChild(sentinel);
  }

  ce3d.innerHTML = "";
  if (clean.length > 0) ce3d.appendChild(frag);
  if (keepCaretOffset !== null) {
    setCaretCharOffset(ce3d, keepCaretOffset);
  }
  updateFallbackNote(clean);
}

function isAlreadyNormalized() {
  const children = [...ce3d.childNodes];
  for (let i = 0; i < children.length; i++) {
    const c = children[i];
    if (c.nodeType === Node.TEXT_NODE) {
      if (c.nodeValue.length > 0) {
        const hasSupported = [...c.nodeValue].some(
          ch => ch === " " || ch === "\u00A0" || SUPPORTED.has(ch)
        );
        if (hasSupported) return false;
      }
    } else if (c.nodeType === Node.ELEMENT_NODE) {
      if (c.tagName === "BR") {
        if (c.dataset && c.dataset.sentinel === "1") {
          const prev = children[i - 1];
          const isTrailingAfterBr = i === children.length - 1 && prev && prev.tagName === "BR";
          if (!isTrailingAfterBr) return false;
        }
        continue;
      }
      if (c.tagName === "SPAN" && (c.className === "g" || c.className === "sp")) {
        if (c.textContent.length !== 1) return false;
        const ch = c.textContent;
        if (c.className === "g" && !SUPPORTED.has(ch)) return false;
        if (c.className === "sp" && ch !== "\u00A0" && ch !== " ") return false;
        continue;
      }
      return false;
    }
  }
  return true;
}

function getPlainText() {
  return state.mode === "mono" ? monoInput.value : readPlainText(ce3d);
}

function syncCE() {
  if (isComposing) return;
  if (isAlreadyNormalized()) {
    updateFallbackNote(readPlainText(ce3d));
    return;
  }
  const offset = getCaretCharOffset(ce3d);
  const text = readPlainText(ce3d);
  render3DFromText(text, offset);
}

ce3d.addEventListener("compositionstart", () => {
  isComposing = true;
});

ce3d.addEventListener("compositionend", () => {
  isComposing = false;
  syncCE();
});

ce3d.addEventListener("input", syncCE);

ce3d.addEventListener("keydown", e => {
  if (e.key === "Enter" && !isComposing) {
    e.preventDefault();
    const cur = readPlainText(ce3d);
    const offsets = getSelectionOffsets(ce3d) || { start: cur.length, end: cur.length };
    const next = `${cur.slice(0, offsets.start)}\n${cur.slice(offsets.end)}`;
    render3DFromText(next, offsets.start + 1);
  }
});

ce3d.addEventListener("copy", e => {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) return;
  e.preventDefault();
  e.clipboardData.setData("text/plain", readPlainText(sel.getRangeAt(0).cloneContents()));
});

ce3d.addEventListener("cut", e => {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) return;
  const r = sel.getRangeAt(0);
  e.preventDefault();
  e.clipboardData.setData("text/plain", readPlainText(r.cloneContents()));
  r.deleteContents();
  syncCE();
});

ce3d.addEventListener("paste", e => {
  e.preventDefault();
  const text = (e.clipboardData.getData("text/plain") || "").replace(/\r/g, "");
  if (!text) return;
  const curText = readPlainText(ce3d);
  const offsets = getSelectionOffsets(ce3d) || { start: curText.length, end: curText.length };
  const next = curText.slice(0, offsets.start) + text + curText.slice(offsets.end);
  render3DFromText(next, offsets.start + text.length);
});

// ---------------------------------------------------------------------------
// Stage styling & mode sync
// ---------------------------------------------------------------------------

function resizeMonoInput() {
  const minH = MOBILE_MQ.matches ? 96 : 120;
  monoInput.style.height = "auto";
  monoInput.style.height = `${Math.max(minH, monoInput.scrollHeight)}px`;
}

function applyStyles(pushUrl = true) {
  state.mode = VALID_MODES.has(modeSel.value) ? modeSel.value : DEFAULTS.mode;
  state.bg = VALID_BGS.has(bgSel.value) ? bgSel.value : DEFAULTS.bg;
  state.anim = VALID_ANIMS.has(animSel.value) ? animSel.value : DEFAULTS.anim;
  state.size = clampInt(sizeRange.value, 40, 180, DEFAULTS.size);
  state.gap = clampInt(gapRange.value, -16, 32, DEFAULTS.gap);
  state.color = normalizeHexColor(monoColor.value, DEFAULTS.color);

  const isMono = state.mode === "mono";

  sizeVal.textContent = String(state.size);
  gapVal.textContent = String(state.gap);
  stage.className = `stage ${state.bg} anim-${state.anim}${isMono ? " mode-mono" : ""}`;
  monoColorWrap.hidden = !isMono;

  stage.style.setProperty("--gsz", `${state.size}px`);
  stage.style.setProperty("--ggap", `${state.gap}px`);

  if (prevMode !== state.mode) {
    if (isMono) {
      monoInput.value = readPlainText(ce3d);
    } else {
      render3DFromText(monoInput.value);
    }
    prevMode = state.mode;
  }

  if (isMono) {
    monoInput.style.color = state.color;
    resizeMonoInput();
    updateFallbackNote(monoInput.value);
  } else {
    updateFallbackNote(readPlainText(ce3d));
  }

  if (pushUrl) syncStateToUrl();
}

monoInput.addEventListener("input", () => {
  resizeMonoInput();
  updateFallbackNote(monoInput.value);
});

[modeSel, bgSel, animSel, sizeRange, gapRange, monoColor].forEach(el => {
  el.addEventListener("input", () => applyStyles(true));
  el.addEventListener("change", () => applyStyles(true));
});

// ---------------------------------------------------------------------------
// Random sample button
// ---------------------------------------------------------------------------

randomBtn.addEventListener("click", () => {
  const current = getPlainText().replace(/\r/g, "");
  const pool = RANDOM_SAMPLES.filter(item => item !== current);
  const chosen = pool.length
    ? pool[Math.floor(Math.random() * pool.length)]
    : RANDOM_SAMPLES[0];

  if (state.mode === "mono") {
    monoInput.value = chosen;
    monoInput.focus();
    applyStyles(false);
  } else {
    ce3d.focus();
    render3DFromText(chosen, chosen.length);
  }
});

// ---------------------------------------------------------------------------
// Single-level menus: Settings (desktop horizontal / mobile dropdown),
// Language popover, Download popover (mutually exclusive)
// ---------------------------------------------------------------------------

function setSettingsOpen(open) {
  controlsPanel.classList.toggle("is-open", open);
  settingsBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

function setLangMenuOpen(open) {
  langPopover.hidden = !open;
  langBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

function setDownloadMenuOpen(open) {
  downloadPopover.hidden = !open;
  downloadBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

settingsBtn.addEventListener("click", e => {
  e.stopPropagation();
  const nextOpen = !controlsPanel.classList.contains("is-open");
  if (nextOpen) {
    setDownloadMenuOpen(false);
    setLangMenuOpen(false);
  }
  setSettingsOpen(nextOpen);
});

langBtn.addEventListener("click", e => {
  e.stopPropagation();
  const nextOpen = langPopover.hidden;
  if (nextOpen) {
    setDownloadMenuOpen(false);
    setSettingsOpen(false);
  }
  setLangMenuOpen(nextOpen);
});

langPopover.querySelectorAll(".lang-row").forEach(row => {
  row.addEventListener("click", () => {
    const nextLang = normalizeLangTag(row.dataset.lang);
    if (nextLang && nextLang !== state.lang) {
      state.lang = nextLang;
      langInUrl = true;
      saveLangPreference(state.lang);
      applyLanguageUI();
      syncStateToUrl();
    } else if (nextLang) {
      langInUrl = true;
      saveLangPreference(state.lang);
      syncStateToUrl();
    }
    setLangMenuOpen(false);
  });
});

downloadBtn.addEventListener("click", e => {
  e.stopPropagation();
  const nextOpen = downloadPopover.hidden;
  if (nextOpen) {
    setLangMenuOpen(false);
    setSettingsOpen(false);
  }
  setDownloadMenuOpen(nextOpen);
});

downloadPopover.querySelectorAll(".menu-row").forEach(row => {
  row.addEventListener("click", () => {
    const edition = row.dataset.edition;
    const label = edition === "mono" ? t().dlMonoLabel : t().dlColorLabel;
    showToast(t().toastDownloading(label));
    setDownloadMenuOpen(false);
  });
});

document.addEventListener("click", e => {
  if (!langPopover.hidden && !langMenuWrap.contains(e.target)) {
    setLangMenuOpen(false);
  }
  if (!downloadPopover.hidden && !downloadMenuWrap.contains(e.target)) {
    setDownloadMenuOpen(false);
  }
  if (
    MOBILE_MQ.matches &&
    controlsPanel.classList.contains("is-open") &&
    !controlsPanel.contains(e.target) &&
    !settingsBtn.contains(e.target)
  ) {
    setSettingsOpen(false);
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (!langPopover.hidden) {
      e.preventDefault();
      setLangMenuOpen(false);
      langBtn.focus();
      return;
    }
    if (!downloadPopover.hidden) {
      e.preventDefault();
      setDownloadMenuOpen(false);
      downloadBtn.focus();
      return;
    }
    if (controlsPanel.classList.contains("is-open")) {
      e.preventDefault();
      setSettingsOpen(false);
      settingsBtn.focus();
      return;
    }
  }

  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    let activePopover = null;
    if (!langPopover.hidden) activePopover = langPopover;
    else if (!downloadPopover.hidden) activePopover = downloadPopover;
    if (!activePopover) return;

    const items = [...activePopover.querySelectorAll(".menu-row")];
    if (!items.length) return;
    e.preventDefault();
    const idx = items.indexOf(document.activeElement);
    const nextIdx =
      e.key === "ArrowDown"
        ? (idx + 1) % items.length
        : (idx - 1 + items.length) % items.length;
    items[nextIdx].focus();
  }
});

window.addEventListener("resize", () => {
  if (state.mode === "mono") resizeMonoInput();
});

// ---------------------------------------------------------------------------
// Header Mascot interaction
// ---------------------------------------------------------------------------

heroMascotBtn.addEventListener("click", () => {
  heroMascot.classList.remove("boing");
  void heroMascot.offsetWidth;
  heroMascot.classList.add("boing");
});

// ---------------------------------------------------------------------------
// Audio toggle + autoplay with graceful first-gesture unlock
// ---------------------------------------------------------------------------

bgm.volume = 0.55;
bgm.loop = true;
let userMuted = false;
let unlockBound = false;

function updateBgmTooltip(playing) {
  const action = playing ? t().musicMute : t().musicPlay;
  bgmToggle.setAttribute("aria-label", action);
  bgmToggle.setAttribute("data-tooltip", action);
}

function setBgmUI(playing) {
  bgmToggle.classList.toggle("is-playing", playing);
  bgmToggle.setAttribute("aria-pressed", playing ? "true" : "false");
  bgmLabel.textContent = t().musicLabel;
  updateBgmTooltip(playing);
}

function unbindUnlockListeners() {
  if (!unlockBound) return;
  unlockBound = false;
  ["pointerdown", "keydown", "touchstart"].forEach(ev => {
    window.removeEventListener(ev, handleFirstGesture);
  });
}

async function handleFirstGesture() {
  unbindUnlockListeners();
  if (userMuted || !bgm.paused) return;
  try {
    await bgm.play();
    setBgmUI(true);
  } catch {
    setBgmUI(false);
  }
}

async function tryAutoPlay() {
  if (userMuted) return;
  try {
    await bgm.play();
    setBgmUI(true);
  } catch {
    setBgmUI(false);
    if (!unlockBound) {
      unlockBound = true;
      ["pointerdown", "keydown", "touchstart"].forEach(ev => {
        window.addEventListener(ev, handleFirstGesture, { once: true });
      });
    }
  }
}

bgmToggle.addEventListener("click", async e => {
  e.stopPropagation();
  unbindUnlockListeners();
  if (bgm.paused) {
    userMuted = false;
    try {
      await bgm.play();
      setBgmUI(true);
    } catch {
      setBgmUI(false);
      showToast(t().toastAudioRetry);
    }
  } else {
    userMuted = true;
    bgm.pause();
    setBgmUI(false);
  }
});

bgm.addEventListener("play", () => setBgmUI(true));
bgm.addEventListener("pause", () => setBgmUI(false));

// ---------------------------------------------------------------------------
// Export 2x transparent multi-line image
// ---------------------------------------------------------------------------

function safeFileSlug(s) {
  return (
    s
      .replace(/\s+/g, "-")
      .replace(/[\\/:*?"<>|]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "naiwa"
  ).slice(0, 32);
}

function loadImg(src) {
  if (imgCache.has(src)) return imgCache.get(src);
  const p = new Promise((resolve, reject) => {
    const i = new Image();
    i.crossOrigin = "anonymous";
    i.onload = () => resolve(i);
    i.onerror = err => {
      imgCache.delete(src);
      reject(err);
    };
    i.src = src;
  });
  imgCache.set(src, p);
  return p;
}

function triggerDownload(cv, name) {
  const a = document.createElement("a");
  a.download = name;
  a.href = cv.toDataURL("image/png");
  a.click();
}

exportPngBtn.addEventListener("click", async () => {
  const strLines = getPlainText().replace(/\r/g, "").split("\n");
  if (!strLines.some(l => l.trim())) {
    showToast(t().toastEmptyExport);
    return;
  }

  const sz = Math.max(256, state.size * 2);
  const gap = state.gap * 2;
  const lh = 1.15;
  const pad = 40;

  if (state.mode === "mono") {
    await document.fonts.ready;
    const tmp = document.createElement("canvas").getContext("2d");
    tmp.font = `${sz}px "NaiwaMono"`;
    const widths = strLines.map(l => {
      let w = 0;
      for (const ch of l) w += tmp.measureText(ch).width + gap;
      return Math.max(0, w - gap);
    });
    const cv = document.createElement("canvas");
    cv.width = Math.ceil(Math.max(120, ...widths) + pad * 2);
    cv.height = Math.ceil(sz * lh * strLines.length + pad * 2);
    const ctx = cv.getContext("2d");
    ctx.font = `${sz}px "NaiwaMono"`;
    ctx.fillStyle = state.color;
    ctx.textBaseline = "alphabetic";
    strLines.forEach((l, li) => {
      let x = (cv.width - widths[li]) / 2;
      const y = pad + sz * 0.9 + li * sz * lh;
      for (const ch of l) {
        ctx.fillText(ch, x, y);
        x += ctx.measureText(ch).width + gap;
      }
    });
    triggerDownload(cv, `naiwa-${safeFileSlug(strLines.join("-"))}-mono.png`);
    showToast(t().toastExportMono);
    return;
  }

  const rowData = [];
  let maxW = 0;
  let hasAnyGlyph = false;

  for (const l of strLines) {
    const items = [];
    let w = 0;
    for (const ch of l) {
      if (ch === " ") {
        const sw = Math.round(sz * 0.34);
        items.push({ space: sw });
        w += sw + gap;
      } else if (META_MAP[ch]) {
        const im = await loadImg(META_MAP[ch].url);
        const iw = Math.round(im.naturalWidth * (sz / im.naturalHeight));
        items.push({ im, w: iw });
        w += iw + gap;
        hasAnyGlyph = true;
      }
    }
    w = Math.max(0, w - gap);
    maxW = Math.max(maxW, w);
    rowData.push({ items, w });
  }

  if (!hasAnyGlyph) {
    showToast(t().toastNoGlyphsExport);
    return;
  }

  const lineH = Math.round(sz * lh);
  const cv = document.createElement("canvas");
  cv.width = Math.ceil(Math.max(120, maxW) + pad * 2);
  cv.height = Math.ceil(sz + (strLines.length - 1) * lineH + pad * 2);
  const ctx = cv.getContext("2d");

  rowData.forEach((r, li) => {
    let x = (cv.width - r.w) / 2;
    const y = pad + li * lineH;
    for (const it of r.items) {
      if (it.space) {
        x += it.space + gap;
      } else {
        ctx.drawImage(it.im, x, y, it.w, sz);
        x += it.w + gap;
      }
    }
  });

  triggerDownload(cv, `naiwa-${safeFileSlug(strLines.join("-"))}-color.png`);
  showToast(t().toastExportColor);
});

// ---------------------------------------------------------------------------
// Init
// ---------------------------------------------------------------------------

hydrateWordmark();
readStateFromUrl();
applyStateToControls();
prevMode = state.mode;
render3DFromText(INIT_TEXT);
monoInput.value = INIT_TEXT;
applyLanguageUI();
applyStyles(false);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    if (state.mode === "mono") resizeMonoInput();
  });
}
tryAutoPlay();
