const I18N = {
  zh: {
    pageTitle: 'vibe — Vibecoding 应用与游戏商店',
    navStore: '应用商店',
    navSubmit: '提交作品',
    themeLight: '浅色',
    themeDark: '深色',
    heroTitle: '触手可及的 Vibecoding 应用商店',
    heroLead: '这是一台可操作的桌面精选机。转动左轮切换作品，按下红点键即刻运行网页应用与独立小游戏。',
    interstitial1Pre: '所有界面都由原生语义 HTML 驱动。关闭陶瓷材质层',
    interstitial1Post: '即可透视支撑交互与排版的纯结构骨架。',
    interstitial2Pre: '零构建依赖，纯静态托管。只需在目录里放入单文件网页或外部链接，移除多余的',
    interstitial2Mid: '与',
    interstitial2Post: '，即可对外展示你的全部作品。',
    storeHeading: '全部作品',
    catAll: '全部',
    catGame: '游戏',
    catWorld: '3D 世界',
    catApp: '应用',
    searchPlaceholder: '搜索应用或游戏...',
    submitHeading: '上架你的 Vibecoding 作品',
    submitDesc: '支持任意 Coding Agent 自动提交（Claude Code、Codex、Antigravity、Cursor、Gemini CLI 等），也可以手动改 JSON 提 PR。',
    step1: 'Clone 本仓库（内置 <code>.agents/skills/submit-app</code> 与 <code>AGENTS.md</code>），或运行右侧命令安装技能。',
    step2: '把你的在线 URL（或单文件 HTML）交给 Agent，它会自动截预览图、更新 <code>data/apps.json</code> 并本地校验。',
    step3: 'Agent 自动提交 Pull Request 到 <code>main</code> 分支，合并后即上线展示。',
    codeWellTitle: 'Coding Agent 一键提交',
    copyBtn: '复制命令',
    copiedBtn: '已复制',
    snippet: '# 1. 安装提交技能（或直接 clone 仓库自动识别）\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-app\n\n# 2. 对你的任意 Coding Agent 说：\n使用 submit-app 把 https://your-app.com 提交到 vibe app store',
    launchCta: '启动 →',
    openExternal: '新窗口打开',
    closeBtn: '关闭',
    emptyState: '没有找到匹配的应用或游戏，试试清空筛选条件。',
    loadError: '加载 data/apps.json 失败，请通过本地服务器或在线地址访问。',
  },
  en: {
    pageTitle: 'vibe — Vibecoding App Store',
    navStore: 'Store',
    navSubmit: 'Submit',
    themeLight: 'Light',
    themeDark: 'Dark',
    heroTitle: 'A tactile store for vibecoded apps & games',
    heroLead: 'Spin the dial to browse featured worlds and apps. Press the red dot key to launch right away.',
    interstitial1Pre: 'Every control is driven by semantic HTML. Turn off the ceramic layer',
    interstitial1Post: 'to inspect the pure layout and interaction skeleton underneath.',
    interstitial2Pre: 'Zero build step, pure static hosting. Drop in a hosted URL or local HTML file without',
    interstitial2Mid: 'or',
    interstitial2Post: 'and publish your creations instantly.',
    storeHeading: 'All Apps & Games',
    catAll: 'All',
    catGame: 'Games',
    catWorld: '3D Worlds',
    catApp: 'Apps',
    searchPlaceholder: 'Search apps or games...',
    submitHeading: 'Submit your vibecoded work',
    submitDesc: 'Submit automatically with any coding agent (Claude Code, Codex, Antigravity, Cursor, Gemini CLI), or open a manual PR.',
    step1: 'Clone this repo (with built-in <code>.agents/skills/submit-app</code> and <code>AGENTS.md</code>), or install the skill using the command on the right.',
    step2: 'Give your agent a live URL (or single-file HTML) — it captures a preview, updates <code>data/apps.json</code>, and verifies locally.',
    step3: 'Your agent opens a Pull Request to <code>main</code>. Once merged, it deploys automatically.',
    codeWellTitle: 'Submit with any Coding Agent',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    snippet: '# 1. Install the submission skill (or clone the repo directly)\nnpx skills add pengqianhan/vibecoding-app-store --skill submit-app\n\n# 2. Tell your coding agent:\nUse submit-app to submit https://your-app.com to the vibe app store',
    launchCta: 'Launch →',
    openExternal: 'Open in new tab',
    closeBtn: 'Close',
    emptyState: 'No matching apps or games found. Try clearing your filters.',
    loadError: 'Failed to load data/apps.json. Please serve over HTTP.',
  },
};

function detectInitialLang() {
  try {
    const saved = localStorage.getItem('vibe-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {}
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

const state = {
  lang: detectInitialLang(),
  apps: [],
  featured: [],
  activeFeaturedIdx: 0,
  rotorAngle: 0,
  category: 'all',
  query: '',
  sfxEnabled: true,
};

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.zh[key] ?? key;
}

function appField(app, field) {
  if (state.lang === 'en' && app.en && app.en[field]) return app.en[field];
  return app[field] || '';
}

// Elements
const header = document.getElementById('siteHeader');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const materialSwitch = document.getElementById('materialSwitch');
const sfxSwitch = document.getElementById('sfxSwitch');
const rotorWheel = document.getElementById('rotorWheel');
const oledSlot = document.getElementById('oledSlot');
const oledTitle = document.getElementById('oledTitle');
const oledThumb = document.getElementById('oledThumb');
const oledCanvas = document.getElementById('oledCanvas');
const oledCtx = oledCanvas.getContext('2d');
const slotButtons = [...document.querySelectorAll('[data-slot]')];
const deckLaunch = document.getElementById('deckLaunch');
const deckPrev = document.getElementById('deckPrev');
const deckNext = document.getElementById('deckNext');

const tabButtons = [...document.querySelectorAll('[data-category]')];
const searchInput = document.getElementById('searchInput');
const appGrid = document.getElementById('appGrid');
const copySnippet = document.getElementById('copySnippet');
const jsonSnippet = document.getElementById('jsonSnippet');

const dialog = document.getElementById('appDialog');
const dialogAvatar = document.getElementById('dialogAvatar');
const dialogTitle = document.getElementById('dialogTitle');
const dialogMeta = document.getElementById('dialogMeta');
const dialogPrompt = document.getElementById('dialogPrompt');
const dialogRepo = document.getElementById('dialogRepo');
const dialogOpenExternal = document.getElementById('dialogOpenExternal');
const dialogFrame = document.getElementById('dialogFrame');
const dialogClose = document.getElementById('dialogClose');

// =========================
// Subtle Mechanical Ceramic Click (Web Audio)
// =========================
let audioCtx = null;
function playClick(pitch = 680, duration = 0.022) {
  if (!state.sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.42, now + duration);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.005);
  } catch {}
}

// =========================
// Header Scroll Separation
// =========================
function syncHeaderScroll() {
  header.classList.toggle('is-scrolled', window.scrollY > 12);
}
window.addEventListener('scroll', syncHeaderScroll, { passive: true });
syncHeaderScroll();

// =========================
// Dark Mode Toggle (modern-web-guidance: two-state meta + localStorage)
// =========================
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getRenderedScheme() {
  const content = colorSchemeMeta.content;
  if (content === 'light' || content === 'dark') return content;
  return getSystemScheme();
}

themeToggle.addEventListener('click', () => {
  playClick(540);
  const target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();
  try {
    if (target === system) {
      localStorage.removeItem('color-scheme');
      colorSchemeMeta.content = 'light dark';
    } else {
      localStorage.setItem('color-scheme', target);
      colorSchemeMeta.content = target;
    }
  } catch {
    colorSchemeMeta.content = target === system ? 'light dark' : target;
  }
});

window.addEventListener('storage', (e) => {
  if (e.key === 'color-scheme') {
    colorSchemeMeta.content = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
  }
});

// =========================
// Material Layer Wireframe Toggle (oyn homage)
// =========================
materialSwitch.addEventListener('click', () => {
  const isOn = materialSwitch.getAttribute('aria-checked') === 'true';
  const next = !isOn;
  materialSwitch.setAttribute('aria-checked', String(next));
  document.documentElement.dataset.material = next ? 'on' : 'off';
  playClick(next ? 760 : 420);
});

sfxSwitch.addEventListener('click', () => {
  const isOn = sfxSwitch.getAttribute('aria-checked') === 'true';
  state.sfxEnabled = !isOn;
  sfxSwitch.setAttribute('aria-checked', String(state.sfxEnabled));
  if (state.sfxEnabled) playClick(820);
});

// =========================
// Modern Dialog Top-Layer Exit & Light-Dismiss Fallbacks
// =========================
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(el) {
  if (!el.open) return;
  if (!supportsTopLayerExit()) {
    el.setAttribute('data-closing', '');
    const animations = el.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400)),
      ]);
    }
    if (!el.hasAttribute('data-closing')) return;
    el.removeAttribute('data-closing');
  }
  el.close();
}

// Route cancel (Esc / closedby light dismiss) through smooth exit helper
dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeTopLayer(dialog);
});

// Fallback for browsers without closedby attribute support (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) closeTopLayer(dialog);
  });
}

dialogClose.addEventListener('click', () => {
  playClick(480);
  closeTopLayer(dialog);
});

dialog.addEventListener('close', () => {
  dialogFrame.src = 'about:blank';
});

function applyLanguage() {
  document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
  document.title = t('pageTitle');
  if (langToggle) {
    langToggle.textContent = state.lang === 'zh' ? 'EN' : '中文';
  }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (key === 'step1' || key === 'step2' || key === 'step3') {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  if (jsonSnippet) {
    jsonSnippet.textContent = t('snippet');
  }
  if (state.featured.length) {
    const active = state.featured[state.activeFeaturedIdx];
    if (active) oledTitle.textContent = appField(active, 'shortTitle') || appField(active, 'title');
  }
  if (state.apps.length) {
    renderGrid();
  }
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    playClick(600);
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('vibe-lang', state.lang); } catch {}
    applyLanguage();
  });
}

function openAppModal(app) {
  if (!app) return;
  playClick(740);
  dialogTitle.textContent = appField(app, 'title');
  const tech = app.stack || app.model || 'Web';
  dialogMeta.textContent = `${appField(app, 'categoryLabel')} · ${appField(app, 'controls')} · ${tech}`;
  dialogPrompt.textContent = appField(app, 'prompt');
  dialogOpenExternal.href = app.url;
  dialogFrame.src = app.url;
  dialog.removeAttribute('data-closing');
  dialog.showModal();
}

// =========================
// Procedural OLED Preview Renderers (Zero broken images!)
// =========================
function drawPreview(ctx, width, height, type, tick) {
  ctx.clearRect(0, 0, width, height);
  const cx = width / 2;
  const cy = height / 2;

  if (type === 'orbit') {
    const r1 = Math.min(width, height) * 0.24;
    const r2 = Math.min(width, height) * 0.4;
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.2)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, r1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r2, 0, Math.PI * 2); ctx.stroke();
    const a = tick * 1.4;
    ctx.fillStyle = '#dee7e7';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff6e00';
    ctx.beginPath(); ctx.arc(cx + Math.cos(a + 2.2) * r1, cy + Math.sin(a + 2.2) * r1, 3.8, 0, Math.PI * 2); ctx.fill();
  } else if (type === 'pulse') {
    const bars = 24;
    const step = width / (bars + 2);
    for (let i = 0; i < bars; i++) {
      const h = (0.2 + 0.72 * Math.abs(Math.sin(i * 0.55 + tick * 2.4))) * (height * 0.72);
      ctx.fillStyle = i === Math.floor((tick * 5) % bars) ? '#ff6e00' : 'rgba(222, 231, 231, 0.72)';
      ctx.fillRect(step * (i + 1), cy - h / 2, Math.max(2, step * 0.48), h);
    }
  } else if (type === 'life') {
    const cols = 14;
    const rows = 6;
    const cell = Math.min((width - 24) / cols, (height - 16) / rows);
    const ox = (width - cols * cell) / 2;
    const oy = (height - rows * cell) / 2;
    const phase = Math.floor(tick * 1.8);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const alive = ((r * 7 + c * 11 + phase) % 5 === 0) || ((r + c + phase) % 7 === 0);
        ctx.fillStyle = alive ? (c === 7 ? '#ff6e00' : 'rgba(222, 231, 231, 0.85)') : 'rgba(222, 231, 231, 0.1)';
        ctx.fillRect(ox + c * cell + 1.5, oy + r * cell + 1.5, cell - 3, cell - 3);
      }
    }
  } else if (type === 'stack') {
    const levels = 5;
    const bh = Math.max(6, height * 0.12);
    for (let i = 0; i < levels; i++) {
      const bw = width * (0.44 - i * 0.045);
      const y = height - 10 - (i + 1) * (bh + 2);
      const drift = i === levels - 1 ? Math.sin(tick * 2.8) * 22 : 0;
      ctx.fillStyle = i === levels - 1 ? '#ff6e00' : 'rgba(222, 231, 231, 0.78)';
      ctx.fillRect(cx - bw / 2 + drift, y, bw, bh);
    }
  } else if (type === 'chrono') {
    const r = Math.min(width, height) * 0.36;
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.18)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(222, 231, 231, 0.55)' : 'rgba(222, 231, 231, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 7), cy + Math.sin(a) * (r - 7));
      ctx.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3));
      ctx.stroke();
    }
    const sweep = 1.8 + ((tick * 0.35) % (Math.PI * 1.4));
    ctx.strokeStyle = '#ff6e00';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + sweep); ctx.stroke();
    ctx.fillStyle = '#dee7e7';
    ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = 'rgba(222, 231, 231, 0.55)';
    ctx.lineWidth = 1.4;
    for (let l = 0; l < 3; l++) {
      ctx.beginPath();
      for (let x = 8; x < width - 8; x += 4) {
        const nx = (x - 8) / (width - 16);
        const y = cy + Math.sin(nx * Math.PI * 4 + tick * 2.2 + l) * (height * 0.24) * Math.sin(nx * Math.PI);
        if (x === 8) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      if (l === 1) ctx.strokeStyle = '#ff6e00';
      else ctx.strokeStyle = 'rgba(222, 231, 231, 0.35)';
      ctx.stroke();
    }
  }
}

// =========================
// Hero Vibe Deck Controls
// =========================
function selectFeatured(idx, rotateDelta = null) {
  if (!state.featured.length) return;
  const count = state.featured.length;
  state.activeFeaturedIdx = ((idx % count) + count) % count;
  const app = state.featured[state.activeFeaturedIdx];
  const stepDeg = 360 / count;

  oledSlot.textContent = `APP ${app.slot}`;
  oledTitle.textContent = appField(app, 'shortTitle') || appField(app, 'title');

  if (app.image && oledThumb) {
    oledThumb.src = app.image;
    oledThumb.alt = app.title;
    oledThumb.hidden = false;
    oledCanvas.hidden = true;
  } else if (oledThumb) {
    oledThumb.hidden = true;
    oledCanvas.hidden = false;
  }

  slotButtons.forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(i === state.activeFeaturedIdx));
  });

  if (rotateDelta !== null) {
    state.rotorAngle += rotateDelta;
  } else {
    state.rotorAngle = state.activeFeaturedIdx * stepDeg;
  }
  rotorWheel.style.transform = `rotate(${state.rotorAngle}deg)`;
  drawAllPreviews();
}

slotButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playClick(700);
    selectFeatured(Number(btn.dataset.slot));
  });
});

rotorWheel.addEventListener('click', () => {
  playClick(620);
  const stepDeg = 360 / Math.max(1, state.featured.length);
  selectFeatured(state.activeFeaturedIdx + 1, stepDeg);
});

deckPrev.addEventListener('click', () => {
  playClick(580);
  const stepDeg = 360 / Math.max(1, state.featured.length);
  selectFeatured(state.activeFeaturedIdx - 1, -stepDeg);
});

deckNext.addEventListener('click', () => {
  playClick(760);
  const stepDeg = 360 / Math.max(1, state.featured.length);
  const randomIdx = (state.activeFeaturedIdx + 1 + Math.floor(Math.random() * Math.max(1, state.featured.length - 1))) % state.featured.length;
  selectFeatured(randomIdx, stepDeg);
});

deckLaunch.addEventListener('click', () => {
  openAppModal(state.featured[state.activeFeaturedIdx]);
});

// =========================
// Store Grid Rendering & Filtering
// =========================
const cardCanvases = [];

function renderGrid() {
  const q = state.query.trim().toLowerCase();
  const filtered = state.apps.filter((app) => {
    const matchCat = state.category === 'all' || app.category === state.category;
    const searchable = [
      app.title,
      app.subtitle,
      app.description,
      app.categoryLabel,
      app.en?.title,
      app.en?.description,
      app.en?.categoryLabel,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    const matchQ = !q || searchable.includes(q);
    return matchCat && matchQ;
  });

  appGrid.innerHTML = '';
  cardCanvases.length = 0;

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = t('emptyState');
    appGrid.appendChild(empty);
    return;
  }

  filtered.forEach((app) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'app-card ceramic-surface';
    const title = appField(app, 'title');
    const catLabel = appField(app, 'categoryLabel');
    const desc = appField(app, 'description');
    const controls = appField(app, 'controls');
    const stageMedia = app.image
      ? `<img src="${app.image}" alt="${title}" loading="lazy" />`
      : `<canvas width="320" height="200" aria-hidden="true"></canvas>`;
    card.innerHTML = `
      <div class="app-stage">
        ${stageMedia}
        <span class="app-slot-num">${app.slot}</span>
      </div>
      <div class="app-card-head">
        <h3 class="app-card-title">${title}</h3>
        <span class="app-card-cat">${catLabel}</span>
      </div>
      <p class="app-card-desc">${desc}</p>
      <div class="app-card-foot">
        <span>${controls}</span>
        <span class="app-card-cta">${t('launchCta')}</span>
      </div>
    `;
    card.addEventListener('click', () => openAppModal(app));
    appGrid.appendChild(card);

    const canvas = card.querySelector('canvas');
    if (canvas) {
      cardCanvases.push({ ctx: canvas.getContext('2d'), w: canvas.width, h: canvas.height, type: app.preview });
    }
  });

  drawAllPreviews();
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    playClick(640);
    state.category = btn.dataset.category;
    tabButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    renderGrid();
  });
});

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  renderGrid();
});

copySnippet.addEventListener('click', async () => {
  playClick(720);
  try {
    await navigator.clipboard.writeText(jsonSnippet.textContent);
    copySnippet.textContent = t('copiedBtn');
    setTimeout(() => { copySnippet.textContent = t('copyBtn'); }, 1600);
  } catch {}
});

// =========================
// Unified Animation Loop (honors reduced motion)
// =========================
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let animTick = 2.6;

function drawAllPreviews() {
  const active = state.featured[state.activeFeaturedIdx];
  if (active) {
    drawPreview(oledCtx, oledCanvas.width, oledCanvas.height, active.preview, animTick);
  }
  for (const item of cardCanvases) {
    drawPreview(item.ctx, item.w, item.h, item.type, animTick);
  }
}

function animatePreviews() {
  animTick += reducedMotion ? 0 : 0.025;
  drawAllPreviews();
  if (!reducedMotion) {
    requestAnimationFrame(animatePreviews);
  }
}

// =========================
// Bootstrap Catalog
// =========================
async function init() {
  applyLanguage();
  try {
    const res = await fetch('./data/apps.json');
    state.apps = await res.json();
    state.featured = state.apps.filter((a) => a.featured).slice(0, 5);
    if (state.featured.length === 0) state.featured = state.apps.slice(0, 5);
    selectFeatured(0);
    renderGrid();
    animatePreviews();
  } catch (err) {
    appGrid.innerHTML = `<p class="empty-state">${t('loadError')}</p>`;
  }
}

init();
