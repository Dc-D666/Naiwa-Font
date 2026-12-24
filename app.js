const ASSET_VERSION = window.NAIWA_ASSET_VERSION || "230";
const GLYPHS = window.NAIWA_GLYPHS || [];
const GROUPS = window.NAIWA_GROUPS || [
  { id: "upper", label: "大写字母" },
  { id: "lower", label: "小写字母" },
  { id: "digit", label: "数字" },
  { id: "ascii", label: "英文符号" },
  { id: "math", label: "数学符号" },
  { id: "symbol", label: "中文符号" },
  { id: "icon", label: "图形符号" },
  { id: "all", label: "全部" }
];

const GROUP_IDS = new Set(GROUPS.map(g => g.id));
const META_MAP = Object.fromEntries(
  GLYPHS.map(it => [
    it.ch,
    { url: `./stickers/${it.f}?v=${ASSET_VERSION}`, r: it.r || 0.85 }
  ])
);
const SUPPORTED = new Set(GLYPHS.map(it => it.ch));

const DEFAULTS = {
  tab: GROUPS[0]?.id || "upper",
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
const GLYPH_CAP = 32;
const INIT_TEXT = "NAIWA 2026!\nHello, 「cafe」~";

const stage = document.getElementById("stage");
const ce3d = document.getElementById("ce3d");
const monoInput = document.getElementById("monoInput");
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
const glyphTabs = document.getElementById("glyphTabs");
const glyphGrid = document.getElementById("glyphGrid");
const showMoreWrap = document.getElementById("showMoreWrap");
const showMoreBtn = document.getElementById("showMoreBtn");
const heroWordmark = document.getElementById("heroWordmark");
const heroMascotBtn = document.getElementById("heroMascotBtn");
const heroMascot = document.getElementById("heroMascot");
const toast = document.getElementById("toast");

const downloadMenuWrap = document.getElementById("downloadMenuWrap");
const downloadBtn = document.getElementById("downloadBtn");
const downloadPopover = document.getElementById("downloadPopover");
const exportPngBtn = document.getElementById("exportPngBtn");

const bgm = document.getElementById("bgm");
const bgmToggle = document.getElementById("bgmToggle");
const bgmLabel = document.getElementById("bgmLabel");

const state = { ...DEFAULTS };
let expandedCurrentTab = false;
let prevMode = "3d";
let isComposing = false;
let lastCeSelection = null;
let toastTimer = null;
const imgCache = new Map();

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// ---------------------------------------------------------------------------
// Unified skeleton image reveal (zero layout shift)
// ---------------------------------------------------------------------------

function attachImageWithSkeleton(slotEl, src, alt, widthPx, heightPx, lazy = false) {
  const im = document.createElement("img");
  im.alt = alt;
  im.decoding = "async";
  if (lazy) im.loading = "lazy";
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
    attachImageWithSkeleton(slot, meta.url, ch, Math.round(48 * meta.r), 48, false);
  });
}

// ---------------------------------------------------------------------------
// URL query-parameter state sync (tab, mode, bg, anim, size, gap, color)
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

  const tab = params.get("tab");
  state.tab = tab && GROUP_IDS.has(tab) ? tab : DEFAULTS.tab;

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
  if (state.tab !== DEFAULTS.tab) params.set("tab", state.tab);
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
// Real-text span contenteditable editor (3D color mode)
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
  lastCeSelection = { start: target, end: target };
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
    fallbackText.textContent = `暂未收录：${skipped.join(" ")}`;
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
    const offsets = getSelectionOffsets(ce3d);
    if (offsets) lastCeSelection = offsets;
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

document.addEventListener("selectionchange", () => {
  if (state.mode !== "3d") return;
  const offsets = getSelectionOffsets(ce3d);
  if (offsets) lastCeSelection = offsets;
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

function insertAtCaret(ch) {
  if (state.mode === "mono") {
    const s = monoInput.selectionStart ?? monoInput.value.length;
    const e = monoInput.selectionEnd ?? monoInput.value.length;
    monoInput.value = monoInput.value.slice(0, s) + ch + monoInput.value.slice(e);
    monoInput.focus();
    monoInput.setSelectionRange(s + ch.length, s + ch.length);
    resizeMonoInput();
    updateFallbackNote(monoInput.value);
    return;
  }

  const cur = readPlainText(ce3d);
  const active = getSelectionOffsets(ce3d);
  const range = active || lastCeSelection || { start: cur.length, end: cur.length };
  const start = Math.min(cur.length, Math.max(0, range.start));
  const end = Math.min(cur.length, Math.max(start, range.end));

  ce3d.focus();
  render3DFromText(cur.slice(0, start) + ch + cur.slice(end), start + ch.length);
}

// ---------------------------------------------------------------------------
// Stage styling & mode sync
// ---------------------------------------------------------------------------

function resizeMonoInput() {
  const minH = window.matchMedia("(max-width: 720px)").matches ? 84 : 120;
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

window.addEventListener("resize", () => {
  if (state.mode === "mono") resizeMonoInput();
});

monoInput.addEventListener("input", () => {
  resizeMonoInput();
  updateFallbackNote(monoInput.value);
});

[modeSel, bgSel, animSel, sizeRange, gapRange, monoColor].forEach(el => {
  el.addEventListener("input", () => applyStyles(true));
  el.addEventListener("change", () => applyStyles(true));
});

// ---------------------------------------------------------------------------
// Presets
// ---------------------------------------------------------------------------

document.querySelectorAll("#presetChips .preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.w || "";
    if (state.mode === "mono") {
      monoInput.value = val;
      monoInput.focus();
      applyStyles(false);
    } else {
      ce3d.focus();
      render3DFromText(val, val.length);
    }
  });
});

// ---------------------------------------------------------------------------
// Glyph tabs & capped grid with unified skeleton
// ---------------------------------------------------------------------------

function renderTabs() {
  glyphTabs.innerHTML = "";
  const frag = document.createDocumentFragment();
  for (const grp of GROUPS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab${grp.id === state.tab ? " active" : ""}`;
    btn.role = "tab";
    btn.dataset.tab = grp.id;
    btn.setAttribute("aria-selected", grp.id === state.tab ? "true" : "false");
    btn.textContent = grp.label;
    btn.addEventListener("click", () => {
      if (state.tab === grp.id) return;
      state.tab = grp.id;
      expandedCurrentTab = false;
      updateActiveTabUI();
      renderGrid();
      syncStateToUrl();
    });
    frag.appendChild(btn);
  }
  glyphTabs.appendChild(frag);
}

function updateActiveTabUI() {
  glyphTabs.querySelectorAll(".tab").forEach(btn => {
    const isActive = btn.dataset.tab === state.tab;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

function makeGlyphCell(it) {
  const meta = META_MAP[it.ch];
  const cell = document.createElement("button");
  cell.type = "button";
  cell.className = "g-cell";
  cell.setAttribute("data-tooltip", "点击插入");
  cell.setAttribute("aria-label", `插入 ${it.ch}`);

  const thumb = document.createElement("span");
  thumb.className = "g-thumb is-loading";
  thumb.style.setProperty("--r", String(meta.r));
  attachImageWithSkeleton(thumb, meta.url, it.ch, Math.round(54 * meta.r), 54, true);

  const label = document.createElement("span");
  label.className = "g-char";
  label.textContent = it.ch;

  cell.appendChild(thumb);
  cell.appendChild(label);
  cell.addEventListener("click", () => insertAtCaret(it.ch));
  return cell;
}

function renderGrid() {
  glyphGrid.innerHTML = "";
  const list = state.tab === "all" ? GLYPHS : GLYPHS.filter(it => it.g === state.tab);
  const visibleCount = expandedCurrentTab ? list.length : Math.min(list.length, GLYPH_CAP);
  const frag = document.createDocumentFragment();

  for (let i = 0; i < visibleCount; i++) {
    frag.appendChild(makeGlyphCell(list[i]));
  }
  glyphGrid.appendChild(frag);

  const hasMore = visibleCount < list.length;
  showMoreWrap.hidden = !hasMore;
}

showMoreBtn.addEventListener("click", () => {
  expandedCurrentTab = true;
  renderGrid();
});

// ---------------------------------------------------------------------------
// Single-level Download Popover Menu
// ---------------------------------------------------------------------------

function setDownloadMenuOpen(open) {
  downloadPopover.hidden = !open;
  downloadBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

downloadBtn.addEventListener("click", e => {
  e.stopPropagation();
  const nextOpen = downloadPopover.hidden;
  setDownloadMenuOpen(nextOpen);
});

downloadPopover.querySelectorAll(".menu-row").forEach(row => {
  row.addEventListener("click", () => {
    const label = row.dataset.label || "字体";
    showToast(`正在下载${label}`);
    setDownloadMenuOpen(false);
  });
});

document.addEventListener("click", e => {
  if (!downloadPopover.hidden && !downloadMenuWrap.contains(e.target)) {
    setDownloadMenuOpen(false);
  }
});

document.addEventListener("keydown", e => {
  if (downloadPopover.hidden) return;
  if (e.key === "Escape") {
    e.preventDefault();
    setDownloadMenuOpen(false);
    downloadBtn.focus();
  } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    const items = [...downloadPopover.querySelectorAll(".menu-row")];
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

function setBgmUI(playing) {
  bgmToggle.classList.toggle("is-playing", playing);
  bgmToggle.setAttribute("aria-pressed", playing ? "true" : "false");
  bgmLabel.textContent = playing ? "关闭魔笑" : "开启魔笑";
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
      showToast("音频未能播放，请再试一次");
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
    showToast("请先输入文字");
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
    showToast("已导出单色版图片");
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
    showToast("当前文字暂未收录，无法导出");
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
  showToast("已导出彩色版图片");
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
applyStyles(false);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    if (state.mode === "mono") resizeMonoInput();
  });
}
renderTabs();
renderGrid();
tryAutoPlay();
