/* ============================================================
 render.js — aggiorna tutto il DOM in base allo stato
 KAIZEN v6.37
 ============================================================ */

import { store, STORAGE_KEY, getHeroName, setHeroName } from "./state.js";
import { syncState } from "./sync.js";
import { getFirebaseConfig, hasCustomFirebaseConfig } from "./firebase-config.js";
import { HABITS, STAT_DEFS, rankTitles,
         BESTIARY, TREASURES, RELICS,
         EQUIPMENT_POOL, AREA_LOOT_POOL,
         QUEST_POOL_EVO, QUEST_POOL_WORLD,
         titleMetalColors, rankSparkColors,
         WORLD_AREAS, AREA_QUESTS, EMPIREO_GODS, getEnemiesForArea } from "./data.js";
import { isDone, getHeroStats, getHeroRank,
         getHeroRankProgress, getRunDays,
         getRankTitle, habitLevel,
         habitXpInLevel, isDisciplinaFailedToday,
         ensureAreaQuestsSynced } from "./engine.js";
import { formatDate, formatCoinHTML, setupHeroSparkStage, showToast, renderDragonVitalsBar } from "./ui.js";
import { regenPV, regenPA,
         getMinsPerPV, getMinsPerPA } from "./world.js";
import { renderShop, renderEquipment, renderEquipIconHTML, SLOT_NAMES, openRelicPickerModal, getSortedBackpackRelics } from "./shop.js";
import { enemyImgCard, enemyImgHTML, enemyImgPath, heroAvatarHTML, treasureImgCard, treasureImgHTML, trophyImgCard, trophyImgHTML, equipImgHTML, equipImgWrap, resolveImgs } from "./img.js";
import { AREA_QUEST_STORIES } from "./questStories.js";

function escapeQuestHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatQuestStoryParagraphs(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => `<p>${escapeQuestHtml(p)}</p>`)
    .join("");
}

function renderAreaQuestCardHTML(q, areaId, tracker) {
  const t = tracker[q.id] || { progress: 0, completed: false };
  const pct = q.target > 0 ? Math.min(100, Math.round(t.progress / q.target * 100)) : 0;
  const done = !!t.completed;
  const acc = done ? "#4ecca3" : "#df784b";
  const story = AREA_QUEST_STORIES[q.id] || null;
  const hasStory = !!(story && story.intro);
  const clickAttrs = hasStory
    ? ` role="button" tabindex="0" onclick="window.__kaizen.showAreaQuestDetail('${areaId}','${q.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.__kaizen.showAreaQuestDetail('${areaId}','${q.id}');}"`
    : "";
  const progBlock = done
    ? ""
    : `<div class="mk-quest-card-prog">
         <div class="mk-vital-bar mk-dur"><i style="width:${pct}%;background:${acc}"></i></div>
         <span class="mk-tile-big">${t.progress}<small>/ ${q.target}</small></span>
       </div>`;
  return `
  <div class="mk-tile ${done ? "is-active is-marked" : ""}${hasStory ? " mk-quest-clickable" : ""}" style="--acc:${acc};"${clickAttrs}>
    <div class="mk-tile-row-head">
      <span class="mk-tile-name">${q.title}</span>
    </div>
    ${progBlock}
    <div class="mk-tile-desc">${formatCoinHTML(q.desc)}</div>
    ${done ? `<div class="mk-chip mk-chip--ok" style="margin:2px 0 0;">✦ Incarico Compiuto</div>` : ""}
  </div>`;
}

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII", "XXIV", "XXV"];
const roman = n => ROMAN[n] || String(n);
const fmtDen = n => Math.floor(n || 0).toLocaleString("it-IT");
const COIN = `<span class="mk-coin"></span>`;

/* ══════════════════════════════════════════════════════════
 RENDER PRINCIPALE
══════════════════════════════════════════════════════════ */
export function render(pageId = null) {
  try { regenPV(); } catch (e) { console.error("regenPV error:", e); }
  try { regenPA(); } catch (e) { console.error("regenPA error:", e); }

  const state = store.state;
  const w = state?.world || {};
  let heroS = {}, rank = 0, title = "MENDICANTE";
  try {
    heroS = getHeroStats();
    rank = getHeroRank();
    title = getRankTitle(rank);
  } catch (e) {
    console.error("Hero stats error:", e);
  }

  if (!pageId || pageId === "p-habits")   { try { renderHabits(state, rank, title); } catch (e) { console.error("renderHabits error:", e); } }
  if (!pageId || pageId === "p-hero")     { try { renderHero(state, heroS, rank, title); } catch (e) { console.error("renderHero error:", e); } }
  if (!pageId || pageId === "p-mission")  { try { renderQuests(state); } catch (e) { console.error("renderQuests error:", e); } }
  if (!pageId || pageId === "p-world")    { try { renderWorld(heroS, w); } catch (e) { console.error("renderWorld error:", e); } }
  if (!pageId || pageId === "p-trophy")   { try { renderBacheca(state, w); } catch (e) { console.error("renderBacheca error:", e); } }
  if (!pageId || pageId === "p-shop")     { try { renderShop(); } catch (e) { console.error("renderShop error:", e); } }
  if (!pageId || pageId === "p-world")    { try { renderLog(state); } catch (e) { console.error("renderLog error:", e); } }
  if (!pageId || pageId === "p-settings") { try { renderSettings(state); } catch (e) { console.error("renderSettings error:", e); } }
}

/* ── Rombo sinistro integrato (spento / smeraldo / rubino) per Abitudini e Disciplina ── */
function renderHabitDiamondSVG(state, uid) {
  const isOk = state === "ok";
  const isNo = state === "no";
  const cavity = isOk ? "#05140e" : isNo ? "#160408" : "#0b0a09";
  const c0 = isOk ? "#a7f3d0" : isNo ? "#fecdd3" : "#44403b";
  const c1 = isOk ? "#10b981" : isNo ? "#e11d48" : "#24211e";
  const c2 = isOk ? "#047857" : isNo ? "#9f1239" : "#141210";
  const c3 = isOk ? "#022c22" : isNo ? "#3b0512" : "#090807";
  const st = isOk ? "#053827" : isNo ? "#4c0519" : "#0c0b0a";
  const fR = isOk ? "#6ee7b7" : isNo ? "#fda4af" : "#4b4640";
  const fL = isOk ? "#d1fae5" : isNo ? "#ffe4e6" : "#615c54";
  const fB = isOk ? "#011e16" : isNo ? "#2a020a" : "#070606";
  const fI = isOk ? "#a7f3d0" : isNo ? "#fecdd3" : "#5e5951";
  const glowOp = (isOk || isNo) ? "0.45" : "0.18";

  return `<svg viewBox="0 0 64 74" width="54" height="62" aria-hidden="true">
    <defs>
      <linearGradient id="do-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6e685f"/><stop offset="34%" stop-color="#3f3b35"/>
        <stop offset="70%" stop-color="#1c1a17"/><stop offset="100%" stop-color="#34302b"/>
      </linearGradient>
      <linearGradient id="di-${uid}" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f0d0b"/><stop offset="50%" stop-color="#322e29"/><stop offset="100%" stop-color="#5d574f"/>
      </linearGradient>
      <radialGradient id="dg-${uid}" cx="44%" cy="38%" r="62%">
        <stop offset="0%" stop-color="${c0}"/><stop offset="32%" stop-color="${c1}"/>
        <stop offset="72%" stop-color="${c2}"/><stop offset="100%" stop-color="${c3}"/>
      </radialGradient>
    </defs>
    <path fill="url(#do-${uid})" stroke="#060505" stroke-width="1.5" d="M34 1.5 L61 37 L34 72.5 L12 43 L1.5 37 L12 31 Z"/>
    <path fill="url(#di-${uid})" d="M34 7.5 L55.5 37 L34 66.5 L12.5 37 Z"/>
    <path fill="none" stroke="#999184" stroke-opacity="0.46" stroke-width="0.9" d="M3 37 L12.5 31.5 L34 3 L59.5 37"/>
    <path fill="${cavity}" stroke="#060505" stroke-width="1.2" d="M34 12.5 L51 37 L34 61.5 L17 37 Z"/>
    <path fill="none" stroke="#524d46" stroke-width="1.2" stroke-opacity="0.72" d="M25 27 Q34 18 43 27 M25 47 Q34 56 43 47"/>
    <polygon points="34,21 47,37 34,53 21,37" fill="url(#dg-${uid})" stroke="${st}" stroke-width="1"/>
    <polygon points="34,21 47,37 34,37" fill="${fR}" opacity="${isOk || isNo ? 0.34 : 0.22}"/>
    <polygon points="34,21 21,37 34,37" fill="${fL}" opacity="${isOk || isNo ? 0.48 : 0.28}"/>
    <polygon points="34,53 47,37 34,37" fill="${fB}" opacity="0.52"/>
    <polygon points="34,26.5 41.5,37 34,47.5 26.5,37" fill="none" stroke="${fI}" stroke-opacity="${glowOp}" stroke-width="0.9"/>
  </svg>`;
}

/* ── Cornice gotica coronata dedicata esclusivamente a DISCIPLINA ── */
function renderDisciplinaFrameSVG() {
  const outer =
    "M 4 21 L 12 14 H 136 Q 147 14 157 5.5 L 166 10.5 L 180 1.2 L 194 10.5 L 203 5.5 Q 213 14 224 14 H 348 L 356 21 " +
    "L 354 25 V 63 L 356 67 L 348 74 H 188 L 180 79.5 L 172 74 H 12 L 4 67 L 6 63 V 25 Z";
  const inner =
    "M 11 24 L 16 19 H 146 Q 164 19 180 23.5 Q 196 19 214 19 H 344 L 349 24 V 64 L 344 69 H 186 L 180 65.5 L 174 69 H 16 L 11 64 Z";

  return `<svg class="hb-frame" viewBox="0 0 360 82" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="du-disc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#706a61"/>
        <stop offset="24%" stop-color="#3e3a34"/>
        <stop offset="52%" stop-color="#221f1c"/>
        <stop offset="82%" stop-color="#11100e"/>
        <stop offset="100%" stop-color="#302d28"/>
      </linearGradient>
    </defs>
    <path fill="url(#du-disc)" fill-rule="evenodd" d="${outer} ${inner}"/>
    <path fill="#141210" stroke="#060505" stroke-width="0.9"
      d="M 149 18.5 Q 163 14 167 11 L 174 15 L 180 7.5 L 186 15 L 193 11 Q 197 14 211 18.5 Q 195 17 180 21.5 Q 165 17 149 18.5 Z"/>
    <line x1="180" y1="8.5" x2="180" y2="21" stroke="#4a4640" stroke-opacity="0.55" stroke-width="0.9"/>
    <line x1="173" y1="14" x2="177" y2="20" stroke="#3c3832" stroke-opacity="0.5" stroke-width="0.7"/>
    <line x1="187" y1="14" x2="183" y2="20" stroke="#3c3832" stroke-opacity="0.5" stroke-width="0.7"/>
    <polygon points="180,68.5 184,74 180,78.5 176,74" fill="#4f4a43" stroke="#060505" stroke-width="0.9"/>
    <path fill="none" stroke="#9b9488" stroke-opacity="0.48" stroke-width="0.9"
      d="M 13 15.2 H 136 Q 147 15 157 6.8 L 166 11.6 L 180 2.5 L 194 11.6 L 203 6.8 Q 213 15 224 15.2 H 347"/>
    <path fill="none" stroke="#050404" stroke-width="1.35" d="${outer}"/>
    <path fill="none" stroke="#060505" stroke-width="1.3" d="${inner}"/>
  </svg>`;
}

/* ── Cornice stendardo gotico in metallo molto scuro 3D per le singole Abitudini ── */
function renderHabitBannerSVG(h, uid) {
  const mid = h / 2;
  const outer = `M 2 ${mid} Q 12 ${mid - 16} 18 2 Q 22 6 29 6 L 66 6 L 76 1.8 L 86 6 L 254 6 L 264 1.8 L 274 6 L 333 6 Q 338 6 342 2 Q 348 ${mid - 16} 358 ${mid} Q 348 ${mid + 16} 342 ${h - 2} Q 338 ${h - 6} 333 ${h - 6} L 274 ${h - 6} L 264 ${h - 2.2} L 254 ${h - 6} L 86 ${h - 6} L 76 ${h - 2.2} L 66 ${h - 6} L 29 ${h - 6} Q 22 ${h - 6} 18 ${h - 2} Q 12 ${mid + 16} 2 ${mid} Z`;
  const inner = `M 9 ${mid} L 21 10.5 H 337 L 350 ${mid} L 337 ${h - 10.5} H 21 Z`;

  return `<svg class="hb-frame" viewBox="0 0 360 ${h}" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="bu-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#68625a"/>
        <stop offset="22%" stop-color="#3a3631"/>
        <stop offset="50%" stop-color="#221f1c"/>
        <stop offset="80%" stop-color="#11100e"/>
        <stop offset="100%" stop-color="#2f2c27"/>
      </linearGradient>
    </defs>
    <path fill="url(#bu-${uid})" fill-rule="evenodd" d="${outer} ${inner}"/>
    <path fill="none" stroke="#968f83" stroke-opacity="0.46" stroke-width="0.9" d="M 19 3.2 Q 23 7 29 7 L 66 7 L 76 3 L 86 7 L 254 7 L 264 3 L 274 7 L 333 7 Q 338 7 341 3.2"/>
    <path fill="none" stroke="#050404" stroke-width="1.3" d="${outer}"/>
    <path fill="none" stroke="#060505" stroke-width="1.35" d="${inner}"/>
  </svg>`;
}

/* ── Cornice esagonale in metallo scuro 3D (SVG inline, 100% compatibile iOS Safari) ── */
function renderHexFrameSVG(uid) {
  return `<svg class="mk-hex-frame" viewBox="0 0 180 42" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="ho-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7c766d"/>
        <stop offset="28%" stop-color="#4a4640"/>
        <stop offset="56%" stop-color="#25221f"/>
        <stop offset="84%" stop-color="#12100e"/>
        <stop offset="100%" stop-color="#3b3731"/>
      </linearGradient>
      <linearGradient id="hi-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#12100e"/>
        <stop offset="50%" stop-color="#3e3a34"/>
        <stop offset="100%" stop-color="#6c665d"/>
      </linearGradient>
    </defs>
    <path fill="url(#ho-${uid})" fill-rule="evenodd" d="M1.5 21 L16 1.5 H164 L178.5 21 L164 40.5 H16 Z M8.5 21 L20 7.5 H160 L171.5 21 L160 34.5 H20 Z"/>
    <path fill="url(#hi-${uid})" fill-rule="evenodd" d="M5 21 L18 4.5 H162 L175 21 L162 37.5 H18 Z M8.5 21 L20 7.5 H160 L171.5 21 L160 34.5 H20 Z"/>
    <path fill="none" stroke="#070605" stroke-width="1.3" d="M1.5 21 L16 1.5 H164 L178.5 21 L164 40.5 H16 Z"/>
    <path fill="none" stroke="#aba396" stroke-opacity="0.46" stroke-width="0.85" d="M4.2 21 L17.6 3.5 H162.4 L175.8 21"/>
    <path fill="none" stroke="#090807" stroke-width="1.2" d="M8.5 21 L20 7.5 H160 L171.5 21 L160 34.5 H20 Z"/>
    <path fill="none" stroke="#7a746a" stroke-opacity="0.30" stroke-width="0.7" d="M13.5 21 L22.5 11 H157.5 L166.5 21 L157.5 31 H22.5 Z"/>
  </svg>`;
}

/* ── Pagina ABITUDINI ── */
function renderHabits(state, rank = getHeroRank(), title = getRankTitle(rank)) {
  const el = document.getElementById("habit-list");
  if (!el) return;

  const orderedHabits = [...HABITS].sort((a, b) => {
    const ha = state.habits[a.id] || { last: null, result: null };
    const hb = state.habits[b.id] || { last: null, result: null };
    const ma = isDone(ha.last) && (ha.result === "done" || ha.result === "failed") ? 1 : 0;
    const mb = isDone(hb.last) && (hb.result === "done" || hb.result === "failed") ? 1 : 0;
    if (ma !== mb) return ma - mb;
    if (ma === 1) return (Number(ha.last) || 0) - (Number(hb.last) || 0);
    return 0;
  });

  const tilesHTML = orderedHabits.map((hd) => {
    const h = state.habits[hd.id] || { xp: 0, last: null, result: null };
    const xp = habitXpInLevel(hd.id);
    const done = isDone(h.last) && h.result === "done";
    const failed = isDone(h.last) && h.result === "failed";
    const marked = done || failed;
    const gemState = done ? "ok" : failed ? "no" : "off";

    const acc = done ? "#4ecca3" : failed ? "#e0533d" : hd.color;

    const diamondEl = marked
      ? `<button type="button" class="hb-diamond is-resettable" onclick="window.__kaizen.resetHabitToday('${hd.id}')" title="Tocca per resettare ${hd.label}" aria-label="Resetta ${hd.label}">
           ${renderHabitDiamondSVG(gemState, hd.id)}
         </button>`
      : `<div class="hb-diamond" aria-hidden="true">${renderHabitDiamondSVG("off", hd.id)}</div>`;

    const actionBar = marked
      ? ""
      : `<div class="mk-split-actions">
           <button type="button" class="mk-hex-btn mk-hex-btn--ok" onclick="window.__kaizen.updateXP('${hd.id}',true)">
             <span class="mk-hex-bg"></span>${renderHexFrameSVG(hd.id + "-ok")}<span class="mk-hex-lbl">Compiuta</span>
           </button>
           <button type="button" class="mk-hex-btn mk-hex-btn--no" onclick="window.__kaizen.updateXP('${hd.id}',false)">
             <span class="mk-hex-bg"></span>${renderHexFrameSVG(hd.id + "-no")}<span class="mk-hex-lbl">Mancata</span>
           </button>
         </div>`;

    return `
    <div class="hb-row ${marked ? `is-compact is-marked is-${gemState}` : ""}" style="--acc:${acc}">
      ${diamondEl}
      <div class="hb-body">
        <div class="hb-bg" aria-hidden="true"></div>
        ${renderHabitBannerSVG(marked ? 84 : 138, hd.id)}
        <div class="hb-content">
          <div class="mk-tile-row-head">
            <span class="mk-tile-name">${hd.label}</span>
            <span class="mk-tile-big">${xp}<small>/ 100 XP</small></span>
          </div>
          <div class="mk-vital-bar mk-dur"><i style="width:${xp}%;background:${acc}"></i></div>
          ${actionBar}
        </div>
      </div>
    </div>`;
  }).join("");

  const discFailed = isDisciplinaFailedToday();
  const discAcc = discFailed ? "#e0533d" : "#d4a017";
  const discRight = discFailed
    ? ""
    : `<div class="hb-disc-btn-wrap">
         <button type="button" class="mk-hex-btn mk-hex-btn--no" onclick="window.__kaizen.failDisciplina()">
           <span class="mk-hex-bg"></span>${renderHexFrameSVG("disc-no")}<span class="mk-hex-lbl">Mancata</span>
         </button>
       </div>`;
  const disciplinaHTML = `
    <div class="hb-row is-disc ${discFailed ? "is-no" : ""}" style="--acc:${discAcc}">
      <div class="hb-diamond" aria-hidden="true">${renderHabitDiamondSVG(discFailed ? "no" : "off", "disc")}</div>
      <div class="hb-body">
        <div class="hb-bg" aria-hidden="true"></div>
        ${renderDisciplinaFrameSVG()}
        <div class="hb-content">
          <span class="mk-tile-name">DISCIPLINA</span>
          ${discRight}
        </div>
      </div>
    </div>`;

  el.innerHTML = `
  <div class="mk">
    <div class="mk-grid mk-grid--1 mk-grid--habits">${disciplinaHTML}${tilesHTML}</div>
  </div>`;
}

/* ── Pagina EROE ── */
function sparkColorForTitle(title) {
  return rankSparkColors[title] || titleMetalColors[title] || "#d4a017";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initHeroNameDialog(dialog) {
  if (!dialog || dialog.dataset.heroNameBound) return;
  dialog.dataset.heroNameBound = "1";
  let downOutside = false;
  const isOutside = (e) => {
    const box = dialog.querySelector(".mk-hero-name-box");
    if (!box) return e.target === dialog;
    const r = box.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  dialog.addEventListener("pointerdown", (e) => {
    downOutside = e.target === dialog && isOutside(e);
  });
  dialog.addEventListener("pointerup", (e) => {
    if (downOutside && e.target === dialog && isOutside(e) && !("closedBy" in dialog)) {
      dialog.close();
    }
    downOutside = false;
  });
}

export function openHeroNameModal() {
  const dialog = document.getElementById("hero-name-dialog");
  if (!dialog) return;
  initHeroNameDialog(dialog);

  const current = typeof store.state.heroName === "string" ? store.state.heroName.trim() : "";
  dialog.innerHTML = `
    <form method="dialog" class="mk-dialog-box mk-hero-name-box" tabindex="-1" autofocus>
      <h2 id="hero-name-dialog-title" class="mk-hero-name-title">Nome dell'Eroe</h2>
      <input type="text" id="hero-name-input" class="mk-hero-name-input" maxlength="18"
             value="${escapeHtml(current)}" placeholder="Inserisci nome" autocomplete="off" />
      <div class="mk-hero-name-actions">
        <button type="button" class="mk-hero-name-btn mk-hero-name-btn--cancel">ANNULLA</button>
        <button type="submit" class="mk-hero-name-btn mk-hero-name-btn--save">SALVA</button>
      </div>
    </form>`;

  const form = dialog.querySelector("form");
  const input = dialog.querySelector("#hero-name-input");
  const cancelBtn = dialog.querySelector(".mk-hero-name-btn--cancel");

  cancelBtn?.addEventListener("click", () => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const saved = setHeroName(input?.value || "");
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    render();
    showToast(store.state.heroName ? `Nome eroe impostato: ${saved}` : "Nome eroe reimpostato su Eroe");
  });

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function renderHeroFootRingSVG(uid, progress = 0) {
  const R_FIRE = 41.5;
  const CIRC = 2 * Math.PI * R_FIRE;
  const p = Math.max(0, Math.min(1, progress));
  const litLen = p * CIRC;
  const showFire = p > 0.005;

  const angleRad = (-Math.PI / 2) + p * 2 * Math.PI;
  const tipX = 60 + R_FIRE * Math.cos(angleRad);
  const tipY = 60 + R_FIRE * Math.sin(angleRad);

  const rightArc =
    "M 62.6,6.5 L 65.8,8.5 L 65.6,13.6 " +
    "A 47,47 0 0 1 65.6,106.4 " +
    "L 65.8,111.5 L 62.6,113.5 L 62.2,102.2 " +
    "A 36.2,36.2 0 0 0 62.2,17.8 Z";

  const leftArc =
    "M 57.4,6.5 L 54.2,8.5 L 54.4,13.6 " +
    "A 47,47 0 0 0 54.4,106.4 " +
    "L 54.2,111.5 L 57.4,113.5 L 57.8,102.2 " +
    "A 36.2,36.2 0 0 1 57.8,17.8 Z";

  const wellHeatOpacity = showFire ? (0.08 + p * 0.22).toFixed(2) : "0";

  const fireLayers = showFire ? `
    <g mask="url(#fr-arc-mask-${uid})">
      <!-- Irraggiamento di calore rosso-ciliegia che scalda l'acciaio adiacente -->
      <circle class="ring-forge-bellows" cx="60" cy="60" r="${R_FIRE}" fill="none"
              stroke="url(#fr-heat-aura-${uid})" stroke-width="14.5" stroke-linecap="round"
              style="mix-blend-mode:screen"/>

      <!-- Letto profondo di ferro incandescente (nero-ciliegia -> rosso forgia -> arancio) -->
      <circle cx="60" cy="60" r="${R_FIRE}" fill="none"
              stroke="url(#fr-molten-bed-${uid})" stroke-width="6.4" stroke-linecap="round"/>

      <!-- Correnti fluide di metallo fuso che scorrono lentamente lungo il canale -->
      <circle class="ring-forge-flow-a" cx="60" cy="60" r="${R_FIRE}" fill="none"
              stroke="url(#fr-molten-vein-${uid})" stroke-width="4.7" stroke-linecap="round"
              stroke-dasharray="18 11 10 15 24 9"/>

      <!-- Venature scure di scoria / crosta in raffreddamento che derivano in senso opposto -->
      <circle class="ring-forge-flow-b" cx="60" cy="60" r="${R_FIRE}" fill="none"
              stroke="#240301" stroke-width="3.3" stroke-linecap="round" opacity="0.54"
              stroke-dasharray="9 19 14 13 7 18"/>

      <!-- Filamento centrale bianco-oro incandescente (respiro mantice asimmetrico) -->
      <circle class="ring-forge-core" cx="60" cy="60" r="${R_FIRE}" fill="none"
              stroke="url(#fr-white-core-${uid})" stroke-width="1.95" stroke-linecap="round"/>
    </g>

    ${p < 0.992 ? `
      <!-- Fronte di fusione incandescente con conduzione termica verso l'acciaio freddo -->
      <g class="ring-forge-tip" style="mix-blend-mode:screen">
        <circle cx="${tipX.toFixed(1)}" cy="${tipY.toFixed(1)}" r="12" fill="url(#fr-tip-halo-${uid})"/>
        <circle cx="${tipX.toFixed(1)}" cy="${tipY.toFixed(1)}" r="3.9" fill="#ff9d22" opacity="0.92"/>
        <circle cx="${tipX.toFixed(1)}" cy="${tipY.toFixed(1)}" r="2.0" fill="#fff8dc"/>
      </g>
      <!-- Scintille di forgiatura che si staccano dal metallo fuso -->
      <circle class="ring-forge-spark-1" cx="${(tipX + 1.4).toFixed(1)}" cy="${(tipY - 1.2).toFixed(1)}" r="1.45" fill="#ffe08a"/>
      <circle class="ring-forge-spark-2" cx="${(tipX - 2.1).toFixed(1)}" cy="${(tipY + 0.8).toFixed(1)}" r="1.15" fill="#ff841a"/>
      <circle class="ring-forge-spark-3" cx="${(tipX + 0.4).toFixed(1)}" cy="${(tipY + 1.8).toFixed(1)}" r="0.95" fill="#fff3c4"/>
    ` : `
      <circle class="ring-forge-spark-1" cx="60" cy="18.5" r="1.45" fill="#ffe08a"/>
      <circle class="ring-forge-spark-2" cx="98" cy="48" r="1.2" fill="#ff841a"/>
      <circle class="ring-forge-spark-3" cx="24" cy="74" r="1.05" fill="#fff3c4"/>
    `}
  ` : "";

  return `
  <svg class="hero-ring-svg" viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <radialGradient id="fr-well-${uid}" cx="50%" cy="44%" r="54%">
        <stop offset="0%" stop-color="#151210"/>
        <stop offset="68%" stop-color="#0b0908"/>
        <stop offset="100%" stop-color="#030202"/>
      </radialGradient>
      <radialGradient id="fr-well-heat-${uid}" cx="50%" cy="50%" r="52%">
        <stop offset="56%" stop-color="#380602" stop-opacity="0"/>
        <stop offset="86%" stop-color="#a61c06" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#ff6212" stop-opacity="0.88"/>
      </radialGradient>
      <linearGradient id="fr-steel-v-${uid}" x1="0" y1="0" x2="0.15" y2="1">
        <stop offset="0%" stop-color="#56524c"/>
        <stop offset="22%" stop-color="#312e2a"/>
        <stop offset="52%" stop-color="#1a1816"/>
        <stop offset="78%" stop-color="#0f0e0d"/>
        <stop offset="100%" stop-color="#292623"/>
      </linearGradient>
      <linearGradient id="fr-steel-hi-${uid}" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stop-color="#7a746b" stop-opacity="0.5"/>
        <stop offset="32%" stop-color="#282623" stop-opacity="0.16"/>
        <stop offset="68%" stop-color="#11100f" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#524e47" stop-opacity="0.36"/>
      </linearGradient>
      <linearGradient id="fr-molten-bed-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#7d0a03"/>
        <stop offset="44%" stop-color="#cf2004"/>
        <stop offset="100%" stop-color="#ff5a08"/>
      </linearGradient>
      <linearGradient id="fr-molten-vein-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e33806"/>
        <stop offset="48%" stop-color="#ff7b10"/>
        <stop offset="100%" stop-color="#ffca3a"/>
      </linearGradient>
      <linearGradient id="fr-white-core-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff9a22"/>
        <stop offset="55%" stop-color="#ffd25a"/>
        <stop offset="100%" stop-color="#fff7d4"/>
      </linearGradient>
      <linearGradient id="fr-heat-aura-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#b81a04" stop-opacity="0.65"/>
        <stop offset="55%" stop-color="#e84608" stop-opacity="0.78"/>
        <stop offset="100%" stop-color="#ff8c1e" stop-opacity="0.9"/>
      </linearGradient>
      <radialGradient id="fr-tip-halo-${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff8d4" stop-opacity="0.96"/>
        <stop offset="28%" stop-color="#ff961c" stop-opacity="0.78"/>
        <stop offset="62%" stop-color="#c92204" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#380300" stop-opacity="0"/>
      </radialGradient>
      ${showFire ? `
      <mask id="fr-arc-mask-${uid}">
        <rect x="0" y="0" width="120" height="120" fill="#000"/>
        <circle cx="60" cy="60" r="${R_FIRE}" fill="none"
                stroke="#fff" stroke-width="18" stroke-linecap="round"
                stroke-dasharray="${litLen.toFixed(2)} ${CIRC.toFixed(2)}"
                transform="rotate(-90 60 60)"/>
      </mask>` : ""}
    </defs>

    <!-- Pozzetto centrale in ossidiana scura -->
    <circle cx="60" cy="60" r="36.8" fill="url(#fr-well-${uid})"/>
    ${showFire ? `<circle cx="60" cy="60" r="36.4" fill="url(#fr-well-heat-${uid})" opacity="${wellHeatOpacity}"/>` : ""}

    <!-- Due semianelli forgiati in acciaio molto scuro con tacche a ore 12 e 6 -->
    <path d="${leftArc}" fill="url(#fr-steel-v-${uid})" stroke="#060505" stroke-width="1.2" stroke-linejoin="miter"/>
    <path d="${rightArc}" fill="url(#fr-steel-v-${uid})" stroke="#060505" stroke-width="1.2" stroke-linejoin="miter"/>
    <path d="${leftArc}" fill="url(#fr-steel-hi-${uid})"/>
    <path d="${rightArc}" fill="url(#fr-steel-hi-${uid})"/>

    <!-- Solco di forgiatura incassato nell'acciaio -->
    <circle cx="60" cy="60" r="${R_FIRE}" fill="none" stroke="#080707" stroke-width="5.6" opacity="0.86"/>
    <circle cx="60" cy="60" r="${R_FIRE}" fill="none" stroke="#22201d" stroke-width="1.2" opacity="0.52"/>

    <!-- Smussi metallici esterni e interni -->
    <path d="M 55.0,14.2 A 46.2,46.2 0 0 0 55.0,105.8" fill="none" stroke="#7d776e" stroke-width="0.75" opacity="0.52"/>
    <path d="M 65.0,14.2 A 46.2,46.2 0 0 1 65.0,105.8" fill="none" stroke="#66615a" stroke-width="0.7" opacity="0.45"/>
    <circle cx="60" cy="60" r="36.2" fill="none" stroke="#050404" stroke-width="1.4"/>
    <circle cx="60" cy="60" r="35.3" fill="none" stroke="#5e5952" stroke-width="0.65" opacity="0.38"/>

    <!-- Metallo fuso animato durante la forgiatura (solo anello rango) -->
    ${fireLayers}

    <!-- Tacche scure nette a ore 12 e ore 6 -->
    <rect x="57.7" y="4" width="4.6" height="16" fill="#090807" opacity="0.92"/>
    <rect x="57.7" y="100" width="4.6" height="16" fill="#090807" opacity="0.92"/>
    <line x1="57.2" y1="6.8" x2="54.4" y2="8.8" stroke="#857f76" stroke-width="0.75" opacity="0.65"/>
    <line x1="62.8" y1="6.8" x2="65.6" y2="8.8" stroke="#857f76" stroke-width="0.75" opacity="0.65"/>
    <line x1="57.2" y1="113.2" x2="54.4" y2="111.2" stroke="#4c4842" stroke-width="0.7" opacity="0.55"/>
    <line x1="62.8" y1="113.2" x2="65.6" y2="111.2" stroke="#4c4842" stroke-width="0.7" opacity="0.55"/>
  </svg>`;
}

function renderHero(state, heroS, rank, title) {
  setupHeroSparkStage(document.getElementById("hero-avatar-stage"), sparkColorForTitle(title));

  const avViewport = document.getElementById("avatar-viewport-inner");
  if (avViewport) {
    avViewport.innerHTML = heroAvatarHTML(title, "100%", "auto");
    resolveImgs(avViewport);
  }

  const { progress: rankProgress } = getHeroRankProgress();
  const rankRingEl = document.getElementById("hero-rank-ring");
  if (rankRingEl) {
    const pctInt = Math.round(rankProgress * 100);
    rankRingEl.classList.toggle("is-burning", pctInt >= 25 && pctInt < 75);
    rankRingEl.classList.toggle("is-blazing", pctInt >= 75);
    rankRingEl.setAttribute("aria-label", `Rango ${rank} (${pctInt}% verso il rango ${rank + 1}) — apri Albo dei Ranghi`);
    rankRingEl.innerHTML = `
      ${renderHeroFootRingSVG("rank", rankProgress)}
      <span class="hero-ring-content">
        <span class="hero-ring-num">${rank}</span>
        <span class="hero-ring-lbl">Rango</span>
      </span>`;
  }

  const daysRingEl = document.getElementById("hero-days-ring");
  if (daysRingEl) {
    const runDays = getRunDays();
    const dayLbl = runDays === 1 ? "Giorno" : "Giorni";
    daysRingEl.setAttribute("aria-label", `${runDays} ${dayLbl.toLowerCase()} dall'inizio della run`);
    daysRingEl.innerHTML = `
      ${renderHeroFootRingSVG("days", 0)}
      <span class="hero-ring-content">
        <span class="hero-ring-num">${runDays}</span>
        <span class="hero-ring-lbl">${dayLbl}</span>
      </span>`;
  }

  const heroBtn = document.getElementById("hero-name-btn");
  const heroCustomEl = document.getElementById("hero-custom-name");
  if (heroBtn && heroCustomEl) {
    const custom = typeof state.heroName === "string" ? state.heroName.trim() : "";
    heroBtn.classList.toggle("is-unset", !custom);
    heroCustomEl.textContent = custom || "Dai un nome all'eroe";
    if (!heroBtn.dataset.bound) {
      heroBtn.dataset.bound = "1";
      heroBtn.addEventListener("click", openHeroNameModal);
    }
  }

  const nameEl = document.getElementById("char-spec");
  if (nameEl) {
    nameEl.innerText = title;
    nameEl.style.color = titleMetalColors[title] || "#ece3cf";
    nameEl.style.textShadow = `0 2px 18px ${titleMetalColors[title] || "#d4a017"}44`;
  }

  const sgEl = document.getElementById("stats-grid");
  if (sgEl) {
    const statTiles = STAT_DEFS.map(sd => {
      const val = heroS[sd.id] ?? 0;
      const lv = habitLevel(sd.habit);
      const hdef = HABITS.find(h => h.id === sd.habit);
      const col = hdef?.color || "var(--gold)";
      const showPct = ["destrezza", "critico", "furtivita", "carisma"].includes(sd.id);
      const numVal = typeof val === "number" ? Math.round(val * 100) / 100 : val;
      return `
      <div class="mk-tile" style="--acc:${col};padding-bottom:7px;">
        <div class="mk-tile-cap">${hdef?.label || ""} · Lv ${lv}</div>
        <div class="mk-tile-row-head">
          <span class="mk-tile-name">${sd.label}</span>
          <span class="mk-tile-big">${numVal}${showPct ? `<small>%</small>` : ""}</span>
        </div>
        <div class="mk-tile-desc" style="margin-bottom:0">${sd.desc}</div>
      </div>`;
    }).join("");

    sgEl.innerHTML = `<div class="mk"><div class="mk-grid mk-grid--1">${statTiles}</div></div>`;
  }

  renderEquipment();
}

/* ── Pagina QUEST SETTIMANALI ── */
function renderQuests(state) {
  const el = document.getElementById("quest-list");
  if (!el) return;

  const renderQuestTiles = (quests, typeLabel, baseAcc) =>
    quests.map((q) => {
      const perc = Math.min(100, (q.progress / q.target) * 100);
      const acc = q.completed ? "#4ecca3" : baseAcc;
      return `
      <div class="mk-tile ${q.completed ? "is-active is-marked" : ""}" style="--acc:${acc};padding-bottom:9px;">
        <div class="mk-tile-cap">${typeLabel}</div>
        <div class="mk-tile-row-head">
          <span class="mk-tile-name">${q.text}</span>
          <span class="mk-tile-big">${q.progress}<small>/ ${q.target}</small></span>
        </div>
        <div class="mk-vital-bar mk-dur"><i style="width:${perc}%;background:${acc}"></i></div>
        <div class="mk-tile-desc" style="margin-bottom:${q.completed ? "6px" : "0"}">${formatCoinHTML(q.desc)}</div>
        ${q.completed ? `<div class="mk-chip mk-chip--ok" style="margin-bottom:0">✦ Impresa Compiuta</div>` : ""}
      </div>`;
    }).join("");

  const evoDone = state.activeQuestsEvo.filter(q => q.completed).length;
  const worldDone = state.activeQuestsWorld.filter(q => q.completed).length;
  const evoAll = evoDone === state.activeQuestsEvo.length && state.activeQuestsEvo.length > 0;
  const worldAll = worldDone === state.activeQuestsWorld.length && state.activeQuestsWorld.length > 0;

  el.innerHTML = `
  <div class="mk">
    <div class="mk-group">Capitolo I · Evoluzione</div>
    <div class="mk-note">Prove di costanza legate alle tue discipline quotidiane</div>
    <div class="mk-grid mk-grid--1 mk-grid--quests">${renderQuestTiles(state.activeQuestsEvo, "Evoluzione", "#df784b")}</div>
    ${evoAll ? `<div class="mk-empty" style="color:#4ecca3;border-color:rgba(78,204,163,.35);margin-top:8px;">✦ Sigillo dell'Evoluzione compiuto: +20 XP ottenuti</div>` : ""}

    <div class="mk-group">Capitolo II · Esplorazione</div>
    <div class="mk-note">Imprese di caccia, bottino ed esplorazione nelle terre selvagge</div>
    <div class="mk-grid mk-grid--1 mk-grid--quests">${renderQuestTiles(state.activeQuestsWorld, "Esplorazione", "#a78bfa")}</div>
    ${worldAll ? `<div class="mk-empty" style="color:#4ecca3;border-color:rgba(78,204,163,.35);margin-top:8px;">✦ Sigillo dell'Esplorazione compiuto: +20 XP ottenuti</div>` : ""}
  </div>`;
}

const ZONE_EXPEDITION_THEMES = {
  foresta:    { seed: 101, vein: "#22e580", core: "#dcffe9", clothMid: "#103522", clothBase: "#071b11", glow: "rgba(74,222,128,0.44)" },
  miniere:    { seed: 217, vein: "#ff6238", core: "#ffe4d4", clothMid: "#3f1b13", clothBase: "#1e0c08", glow: "rgba(224,122,95,0.46)" },
  isole:      { seed: 331, vein: "#29b6ff", core: "#e0f7ff", clothMid: "#0c2f45", clothBase: "#061724", glow: "rgba(56,189,248,0.48)" },
  montagne:   { seed: 449, vein: "#7ce8ff", core: "#f0feff", clothMid: "#16303d", clothBase: "#0a1820", glow: "rgba(165,243,252,0.44)" },
  deserto:    { seed: 563, vein: "#f5b72f", core: "#fff5d6", clothMid: "#3d2c10", clothBase: "#1c1306", glow: "rgba(233,196,106,0.45)" },
  oltretomba: { seed: 677, vein: "#c46bff", core: "#f5e6ff", clothMid: "#2b1240", clothBase: "#140720", glow: "rgba(192,132,252,0.48)" },
  empireo:    { seed: 797, vein: "#ffc933", core: "#fff9db", clothMid: "#42300b", clothBase: "#1f1604", glow: "rgba(255,209,102,0.50)" },
};

const _expeditionFrameCache = new Map();

function mulberry32(a) {
  return function () {
    let t = (a += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateExpeditionCracks(seed) {
  const rnd = mulberry32(seed);
  const rr = (min, max) => min + rnd() * (max - min);
  const mainPaths = [];
  const finePaths = [];

  function fracture(x0, y0, angleDeg, steps, stepLen, jitterDeg, branchProb) {
    let x = x0, y = y0, ang = angleDeg;
    const pts = [[x, y]];
    for (let i = 0; i < steps; i++) {
      ang += rr(-jitterDeg, jitterDeg);
      const rad = (ang * Math.PI) / 180;
      const len = stepLen * rr(0.65, 1.35);
      x += Math.cos(rad) * len;
      y += Math.sin(rad) * len;
      pts.push([x, y]);
      if (branchProb > 0 && i > 0 && i < steps - 1 && rnd() < branchProb) {
        const sign = rnd() < 0.5 ? -1 : 1;
        let ba = ang + sign * rr(28, 66);
        let bx = x, by = y;
        const bPts = [[bx, by]];
        const bSteps = Math.floor(rr(2, 4));
        for (let j = 0; j < bSteps; j++) {
          ba += rr(-28, 28);
          const br = (ba * Math.PI) / 180;
          const bl = stepLen * rr(0.45, 0.9);
          bx += Math.cos(br) * bl;
          by += Math.sin(br) * bl;
          bPts.push([bx, by]);
        }
        finePaths.push("M " + bPts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "));
      }
    }
    mainPaths.push("M " + pts.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L "));
  }

  // Staffa sinistra compatta (x = 2..24)
  fracture(rr(5, 10),  rr(14, 20), rr(18, 42),   4, 4.4, 34, 0.6);
  fracture(rr(16, 21), rr(4, 9),   rr(88, 122),  4, 4.2, 30, 0.5);
  fracture(rr(13, 18), rr(42, 52), rr(10, 50),   4, 4.0, 38, 0.55);
  fracture(rr(6, 12),  rr(76, 82), rr(-46, -16), 4, 4.4, 34, 0.6);

  // Staffa destra compatta (x = 336..358)
  fracture(rr(350, 355), rr(14, 20), rr(138, 162), 4, 4.4, 34, 0.6);
  fracture(rr(339, 344), rr(4, 9),   rr(58, 92),   4, 4.2, 30, 0.5);
  fracture(rr(342, 347), rr(42, 52), rr(130, 170), 4, 4.0, 38, 0.55);
  fracture(rr(348, 354), rr(76, 82), rr(196, 226), 4, 4.4, 34, 0.6);

  // Bordo superiore (y = 8..14)
  const topXs = [rr(42, 68), rr(98, 122), rr(158, 192), rr(224, 256), rr(286, 316)];
  for (const tx of topXs) {
    const fromTop = rnd() < 0.6;
    fracture(tx, fromTop ? 8 : 15, fromTop ? rr(50, 130) : rr(-130, -50), 4, 3.4, 40, 0.5);
    if (rnd() < 0.72) {
      fracture(tx, rr(9.5, 13), rnd() < 0.5 ? rr(-16, 16) : rr(164, 196), 4, 6.2, 24, 0.45);
    }
  }

  // Bordo inferiore (y = 82..88)
  const botXs = [rr(44, 72), rr(98, 124), rr(156, 190), rr(222, 254), rr(282, 314)];
  for (const bx of botXs) {
    const fromBot = rnd() < 0.6;
    fracture(bx, fromBot ? 88 : 81, fromBot ? rr(-130, -50) : rr(50, 130), 4, 3.4, 40, 0.5);
    if (rnd() < 0.72) {
      fracture(bx, rr(83, 86.5), rnd() < 0.5 ? rr(-16, 16) : rr(164, 196), 4, 6.2, 24, 0.45);
    }
  }

  return { main: mainPaths.join(" "), fine: finePaths.join(" ") };
}

function getZoneExpeditionTheme(areaId, colorHex) {
  if (ZONE_EXPEDITION_THEMES[areaId]) return ZONE_EXPEDITION_THEMES[areaId];
  let c = (colorHex || "#df784b").replace("#", "");
  if (c.length === 3) c = c.split("").map(x => x + x).join("");
  const num = parseInt(c, 16);
  const r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
  return {
    seed: 907,
    vein: `#${c}`,
    core: "#fff4e6",
    clothMid: `rgb(${Math.round(r * 0.25)},${Math.round(g * 0.25)},${Math.round(b * 0.25)})`,
    clothBase: `rgb(${Math.round(r * 0.12)},${Math.round(g * 0.12)},${Math.round(b * 0.12)})`,
    glow: `rgba(${r},${g},${b},0.45)`,
  };
}

function renderExpeditionFrameSVG(areaId, theme) {
  const key = `${areaId}:${theme.vein}:wide`;
  if (_expeditionFrameCache.has(key)) return _expeditionFrameCache.get(key);

  const cracks = generateExpeditionCracks(theme.seed);
  const outerPath =
    "M 2 15 Q 13 12 20 2 Q 22 8 28 8 " +
    "L 104 8 L 107.5 11.5 L 111 8 L 332 8 " +
    "Q 338 8 340 2 Q 347 12 358 15 " +
    "Q 344 28 344 48 Q 344 68 358 81 " +
    "Q 347 84 340 94 Q 338 88 332 88 " +
    "L 278 88 L 275 84.8 L 272 88 L 104 88 L 101 85.2 L 98 88 L 28 88 " +
    "Q 22 88 20 94 Q 13 84 2 81 " +
    "Q 12 73 15 64 L 12 62 L 15.5 59 Q 16 54 16 48 Q 16 28 2 15 Z";
  const innerHole = "M 24 14 L 24 82 L 336 82 L 336 14 Z";

  const svg = `<svg class="mk-expedition-frame" viewBox="0 0 360 96" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="expU-${areaId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#56524c"/>
        <stop offset="28%" stop-color="#302e2a"/>
        <stop offset="52%" stop-color="#1c1a18"/>
        <stop offset="78%" stop-color="#100f0d"/>
        <stop offset="100%" stop-color="#282522"/>
      </linearGradient>
      <linearGradient id="expS-${areaId}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#48443e"/>
        <stop offset="10%" stop-color="#211f1c"/>
        <stop offset="50%" stop-color="#171513"/>
        <stop offset="90%" stop-color="#23211e"/>
        <stop offset="100%" stop-color="#4d4842"/>
      </linearGradient>
      <clipPath id="expCp-${areaId}">
        <path fill-rule="evenodd" d="${outerPath} ${innerHole}"/>
      </clipPath>
    </defs>
    <g clip-path="url(#expCp-${areaId})">
      <rect width="360" height="96" fill="url(#expU-${areaId})"/>
      <rect width="360" height="96" fill="url(#expS-${areaId})" opacity="0.48"/>
      <polygon points="2,15 20,2 24,14 16,48" fill="#5e5952" opacity="0.34"/>
      <polygon points="16,48 24,82 20,94 2,81" fill="#080707" opacity="0.50"/>
      <polygon points="358,15 340,2 336,14 344,48" fill="#5a554e" opacity="0.30"/>
      <polygon points="344,48 336,82 340,94 358,81" fill="#080707" opacity="0.52"/>
      <path d="M24 9.2 H103 M112 9.2 H336" stroke="#7d776e" stroke-opacity="0.42" stroke-width="0.9"/>
      <path d="M24 86.8 H336" stroke="#070606" stroke-opacity="0.84" stroke-width="1.1"/>
      <path d="M16 48 L24 48 M336 48 L344 48" stroke="#6f6961" stroke-opacity="0.36" stroke-width="0.85"/>
      <g class="mk-expedition-cracks" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="${cracks.main}" stroke="#040303" stroke-opacity="0.46" stroke-width="1.7"/>
        <path d="${cracks.main}" stroke="${theme.vein}" stroke-opacity="0.14" stroke-width="4.4"/>
        <path d="${cracks.fine}" stroke="${theme.vein}" stroke-opacity="0.10" stroke-width="2.6"/>
        <path d="${cracks.main}" stroke="${theme.vein}" stroke-opacity="0.26" stroke-width="2.1"/>
        <path d="${cracks.fine}" stroke="${theme.vein}" stroke-opacity="0.18" stroke-width="1.2"/>
        <path d="${cracks.main}" stroke="${theme.vein}" stroke-opacity="0.42" stroke-width="0.95"/>
        <path d="${cracks.fine}" stroke="${theme.vein}" stroke-opacity="0.26" stroke-width="0.5"/>
        <path d="${cracks.main}" stroke="${theme.core}" stroke-opacity="0.20" stroke-width="0.34"/>
      </g>
    </g>
    <path fill="none" stroke="#060505" stroke-width="1.35" d="${outerPath}"/>
    <rect x="23.5" y="13.5" width="313" height="69" fill="none" stroke="#050404" stroke-width="1.6"/>
    <rect x="22.3" y="12.3" width="315.4" height="71.4" fill="none" stroke="#756f66" stroke-opacity="0.30" stroke-width="0.7"/>
  </svg>`;

  _expeditionFrameCache.set(key, svg);
  return svg;
}

/* ── Pagina MONDO ESTERNO ── */
export function renderWorld() {
  const state = store.state;
  const w     = state.world;
  const heroS = getHeroStats();
  const elStatus  = document.getElementById("world-status-panel");
  const elBtnWrap = document.getElementById("mission-btn-wrap");
  const elLog     = document.getElementById("world-log-section");
  if (!elStatus) return;

  if (!w.worldProgress) {
    w.worldProgress = {
      areaCorrente: "foresta", areeSbloccate: ["foresta"],
      missioniPerArea: {}, deniariPerArea: {}, spedizioniPerArea: {},
      uccisioniPerAreaEnemyName: {}, lottiPerArea: {},
      deiSconfitti: [], bottiniDivini: [], trofeiEmpirei: [], gameCompleted: false,
    };
  }
  const wpSafe = ensureAreaQuestsSynced();
  const areaSbloccate = wpSafe.areeSbloccate || ["foresta"];
  let areaId  = wpSafe.areaCorrente || "foresta";
  if (!areaSbloccate.includes(areaId)) {
    areaId = areaSbloccate[0] || "foresta";
    wpSafe.areaCorrente = areaId;
  }
  const areaCfg = WORLD_AREAS.find(a => a.id === areaId) || WORLD_AREAS[0];

  /* ── Selettore aree a tendina (mostra unicamente le zone sbloccate) ── */
  const unlockedAreas = WORLD_AREAS.filter(a => areaSbloccate.includes(a.id));
  const atlasOptionsHTML = unlockedAreas.map((a) => {
    const attiva = a.id === areaId;
    const aPool = AREA_QUESTS[a.id] || [];
    const aTracker = wpSafe.missioniPerArea?.[a.id] || {};
    const aDone = aPool.filter(q => aTracker[q.id]?.completed).length;
    const aComplete = aPool.length > 0 && aDone >= aPool.length;
    return `<button type="button" class="mk-atlas-option${attiva ? " is-current" : ""}" data-area="${a.id}" style="--opt-acc:${a.color};" aria-current="${attiva ? "true" : "false"}">
      <span class="mk-atlas-dot" aria-hidden="true"></span>
      <span class="mk-atlas-opt-text">
        <span class="mk-atlas-opt-name">${a.name}</span>
        <span class="mk-atlas-opt-desc">${a.desc || "Terre inesplorate"}</span>
      </span>
      <span class="mk-atlas-opt-meta${aComplete ? " is-done" : ""}">${aComplete ? "✦" : `${aDone}/${aPool.length}`}</span>
    </button>`;
  }).join("");

  const poolQ   = AREA_QUESTS[areaId] || [];
  const tracker = wpSafe.missioniPerArea?.[areaId] || {};
  const doneQ   = poolQ.filter(q => tracker[q.id]?.completed).length;

  const questePending = poolQ.filter(q => !tracker[q.id]?.completed).slice(0, 4);

  const questsHTML = questePending.map((q) => renderAreaQuestCardHTML(q, areaId, tracker)).join("") || `<div class="mk-empty" style="color:#4ecca3;border-color:rgba(78,204,163,.35);">✦ Tutti gli incarichi di questa regione sono stati compiuti.</div>`;

  // Empireo: pannello divinità
  let empireoPanel = "";
  if (areaId === "empireo") {
    const dei = [
      {id:"e181",name:"Valeska"}, {id:"e182",name:"Thalmos"},
      {id:"e183",name:"Sylvaris"},{id:"e184",name:"Ignaroth"},
      {id:"e185",name:"Abyssor"}, {id:"e186",name:"Lunarys"},
      {id:"e187",name:"Solarius"},{id:"e188",name:"Varos"},
      {id:"e189",name:"Morvath"}, {id:"e190",name:"Kaelos"},
    ];
    const deiHTML = dei.map(d => {
      const morto = (wpSafe.deiSconfitti || []).includes(d.id);
      return `
      <div class="mk-tile ${morto ? "is-off" : "is-active"}" style="--acc:${morto ? "#6f6656" : "var(--gold-light)"};padding:10px 6px;">
        <div class="mk-tile-cap">${morto ? "Caduto" : "Immortale"}</div>
        <div class="mk-tile-name" style="min-height:1.4em;font-size:10.5px;${morto ? "text-decoration:line-through;" : ""}">${d.name}</div>
      </div>`;
    }).join("");
    empireoPanel = `
    <div class="mk-group">Pantheon dell'Empireo (${(wpSafe.deiSconfitti || []).length}/10)</div>
    <div class="mk-note">Ogni divinità può essere affrontata e sconfitta una sola volta</div>
    <div class="mk-grid" style="margin-bottom:12px;">${deiHTML}</div>`;
  }

  const pvPct = Math.min(100, Math.round(w.pvAttuali / heroS.pvMax * 100));
  const paPct = Math.min(100, Math.round(w.paAttuali / heroS.paMax * 100));
  const zoneExpTheme = getZoneExpeditionTheme(areaId, areaCfg.color);

  // Reliquia attiva per Mondo Esterno
  const now = Date.now();
  const activeRelicEntry = (w.reliquieAttive || []).find(ra =>
    ra && (typeof ra.remaining === "number" ? ra.remaining > 0 : (ra.expiry && now < ra.expiry))
  );
  let relicLine1 = "nessuna reliquia attiva";
  let relicLine2 = "";
  let hasActiveRelic = false;
  if (activeRelicEntry) {
    const relData = RELICS.find(r => r.id === activeRelicEntry.id);
    const rem = typeof activeRelicEntry.remaining === "number" ? activeRelicEntry.remaining : 5;
    const relName = relData ? relData.name : (activeRelicEntry.name || "Reliquia");
    hasActiveRelic = true;

    // Abbreviazione statistica bonus (es: +30% ATT)
    const statAbbrMap = {
      forza: "ATT",
      attacco: "ATT",
      difesa: "DIF",
      velocita: "VEL",
      destrezza: "DES",
      critico: "CRI",
      costituzione: "COS",
      furtivita: "FUR",
      fortuna: "LUC",
      guarigione: "GUA",
      sopravvivenza: "SOP",
      pianificazione: "PIA",
      carisma: "CAR",
    };
    let bonusTag = "";
    if (relData && typeof relData.bonus === "number") {
      const pct = Math.round(relData.bonus * 100);
      const sAbbr = statAbbrMap[relData.stat] || (relData.stat ? relData.stat.slice(0, 3).toUpperCase() : "");
      bonusTag = ` (+${pct}% ${sAbbr})`;
    }

    relicLine1 = `${relName}${bonusTag}`;
    relicLine2 = `${rem} ${rem === 1 ? "missione rimanente" : "missioni rimanenti"}`;
  }

  const renderRelicFrameSVG = (isActive) => {
    const uid = isActive ? "act" : "idle";
    const innerRim = isActive ? "rgba(182, 148, 245, 0.36)" : "rgba(117, 111, 102, 0.30)";
    const outerPath =
      "M 2,48 Q 13.5,44 15.5,23 L 7,13 Q 15.5,11.2 20,2 Q 24,8 31,8 " +
      "L 329,8 Q 336,8 340,2 Q 344.5,11.2 353,13 L 344.5,23 " +
      "Q 346.5,44 358,48 Q 346.5,52 344.5,73 L 353,83 Q 344.5,84.8 340,94 " +
      "Q 336,88 329,88 L 31,88 Q 24,88 20,94 Q 15.5,84.8 7,83 L 15.5,73 Q 13.5,52 2,48 Z " +
      "M 24,14 L 24,82 L 336,82 L 336,14 Z";
    return `<svg class="mk-relic-frame" viewBox="0 0 360 96" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="rf-iron-v-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#56524c"/>
          <stop offset="28%" stop-color="#302e2a"/>
          <stop offset="52%" stop-color="#1c1a18"/>
          <stop offset="78%" stop-color="#100f0d"/>
          <stop offset="100%" stop-color="#282522"/>
        </linearGradient>
        <linearGradient id="rf-iron-h-${uid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#544f48" stop-opacity="0.45"/>
          <stop offset="14%" stop-color="#22201d" stop-opacity="0.18"/>
          <stop offset="50%" stop-color="#69635a" stop-opacity="0.14"/>
          <stop offset="86%" stop-color="#22201d" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#544f48" stop-opacity="0.45"/>
        </linearGradient>
        <linearGradient id="rf-bevel-in-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f0e0c"/>
          <stop offset="50%" stop-color="#2a2724"/>
          <stop offset="100%" stop-color="#56524c"/>
        </linearGradient>
      </defs>
      <path d="${outerPath}"
            fill="url(#rf-iron-v-${uid})" fill-rule="evenodd" stroke="#060505" stroke-width="0.95" stroke-linejoin="miter"/>
      <path d="${outerPath}"
            fill="url(#rf-iron-h-${uid})" fill-rule="evenodd"/>
      <path d="M 7.6,13.2 Q 15.6,11.4 20,2.8 Q 24,8.4 31,8.4 L 329,8.4 Q 336,8.4 340,2.8 Q 344.4,11.4 352.4,13.2"
            fill="none" stroke="#7d776e" stroke-width="0.65" opacity="0.52"/>
      <path d="M 2.8,48 Q 14,44.2 16,23.2 M 357.2,48 Q 346,44.2 344,23.2"
            fill="none" stroke="#6f6961" stroke-width="0.6" opacity="0.46"/>
      <rect x="22.4" y="12.4" width="315.2" height="71.2" rx="1" fill="none" stroke="#050404" stroke-width="1.35"/>
      <rect x="23.6" y="13.6" width="312.8" height="68.8" rx="0.8" fill="none" stroke="url(#rf-bevel-in-${uid})" stroke-width="1.15"/>
      <rect x="24.7" y="14.7" width="310.6" height="66.6" rx="0.5" fill="none" stroke="${innerRim}" stroke-width="0.65"/>
      <line x1="17" y1="9" x2="24" y2="14" stroke="#6f6961" stroke-width="0.55" opacity="0.45"/>
      <line x1="343" y1="9" x2="336" y2="14" stroke="#6f6961" stroke-width="0.55" opacity="0.45"/>
      <line x1="17" y1="87" x2="24" y2="82" stroke="#2c2926" stroke-width="0.55" opacity="0.55"/>
      <line x1="343" y1="87" x2="336" y2="82" stroke="#2c2926" stroke-width="0.55" opacity="0.55"/>
    </svg>`;
  };

  const backpackRelicCount = !hasActiveRelic
    ? getSortedBackpackRelics(store.state.equipment?.zaino).reduce((sum, entry) => sum + entry.count, 0)
    : 0;
  const relicBarHTML = hasActiveRelic
    ? `<div class="mk-expedition-relic is-active">
         <span class="mk-relic-cloth" aria-hidden="true"></span>
         ${renderRelicFrameSVG(true)}
         <span class="mk-relic-text">
           <span class="mk-relic-line1">${relicLine1}</span>
           <span class="mk-relic-line2">${relicLine2}</span>
         </span>
       </div>`
    : `<button type="button" class="mk-expedition-relic is-selectable" id="world-relic-btn" aria-haspopup="dialog">
         <span class="mk-relic-cloth" aria-hidden="true"></span>
         ${renderRelicFrameSVG(false)}
         <span class="mk-relic-text">
           <span class="mk-relic-line1">nessuna reliquia attiva</span>
           ${backpackRelicCount > 0 ? `<span class="mk-relic-line2 mk-expedition-relic-hint">${backpackRelicCount} ${backpackRelicCount === 1 ? "disponibile" : "disponibili"}</span>` : ""}
         </span>
       </button>`;

  const renderAtlasFrameSVG = (uid, eyeColor) => `
    <svg class="mk-atlas-frame" viewBox="0 0 360 128" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="at-iron-v-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#56524c"/>
          <stop offset="28%" stop-color="#302e2a"/>
          <stop offset="52%" stop-color="#1c1a18"/>
          <stop offset="78%" stop-color="#100f0d"/>
          <stop offset="100%" stop-color="#282522"/>
        </linearGradient>
        <linearGradient id="at-iron-h-${uid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#544f48" stop-opacity="0.42"/>
          <stop offset="16%" stop-color="#22201d" stop-opacity="0.16"/>
          <stop offset="50%" stop-color="#6b655c" stop-opacity="0.15"/>
          <stop offset="84%" stop-color="#22201d" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#544f48" stop-opacity="0.42"/>
        </linearGradient>
        <linearGradient id="at-crest-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#615c55"/>
          <stop offset="45%" stop-color="#33302c"/>
          <stop offset="100%" stop-color="#161412"/>
        </linearGradient>
        <linearGradient id="at-skull-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#69635b"/>
          <stop offset="48%" stop-color="#3a3732"/>
          <stop offset="100%" stop-color="#191715"/>
        </linearGradient>
      </defs>
      <g>
        <polygon points="175.5,14 180,2.5 184.5,14" fill="url(#at-crest-${uid})" stroke="#060505" stroke-width="0.8"/>
        <polygon points="158.5,18.5 151.5,8.5 165,15.5" fill="url(#at-crest-${uid})" stroke="#060505" stroke-width="0.8"/>
        <polygon points="201.5,18.5 208.5,8.5 195,15.5" fill="url(#at-crest-${uid})" stroke="#060505" stroke-width="0.8"/>
        <path d="M 131,26.5 L 146,24 Q 163,11 180,11 Q 197,11 214,24 L 229,26.5 L 214,31.5 Q 197,18.5 180,18.5 Q 163,18.5 146,31.5 Z"
              fill="url(#at-crest-${uid})" stroke="#060505" stroke-width="0.85" stroke-linejoin="miter"/>
        <path d="M 5,27.5 L 26,34 L 155,34 Q 158,19.5 180,19.5 Q 202,19.5 205,34 L 251,34 L 254,37.2 L 257,34 L 334,34 L 355,27.5 L 342,46 L 342,88 L 339,90.5 L 342,93 L 342,101 L 355,119.5 L 334,113 L 185,113 L 180,121 L 175,113 L 26,113 L 5,119.5 L 18,101 L 18,46 Z M 27,42 L 27,105 L 333,105 L 333,42 L 198,42 Q 195,29 180,29 Q 165,29 162,42 Z"
              fill="url(#at-iron-v-${uid})" fill-rule="evenodd" stroke="#060505" stroke-width="0.95" stroke-linejoin="miter"/>
        <path d="M 5,27.5 L 26,34 L 155,34 Q 158,19.5 180,19.5 Q 202,19.5 205,34 L 251,34 L 254,37.2 L 257,34 L 334,34 L 355,27.5 L 342,46 L 342,88 L 339,90.5 L 342,93 L 342,101 L 355,119.5 L 334,113 L 185,113 L 180,121 L 175,113 L 26,113 L 5,119.5 L 18,101 L 18,46 Z M 27,42 L 27,105 L 333,105 L 333,42 L 198,42 Q 195,29 180,29 Q 165,29 162,42 Z"
              fill="url(#at-iron-h-${uid})" fill-rule="evenodd"/>
        <g fill="#423e39" stroke="#080707" stroke-width="0.45">
          <polygon points="56,39 59,35.5 62,39"/><polygon points="94,39 97,35.5 100,39"/><polygon points="132,39 135,35.5 138,39"/>
          <polygon points="222,39 225,35.5 228,39"/><polygon points="268,39 271,35.5 274,39"/><polygon points="300,39 303,35.5 306,39"/>
          <polygon points="56,108 59,111.5 62,108"/><polygon points="94,108 97,111.5 100,108"/><polygon points="132,108 135,111.5 138,108"/>
          <polygon points="222,108 225,111.5 228,108"/><polygon points="260,108 263,111.5 266,108"/><polygon points="298,108 301,111.5 304,108"/>
          <polygon points="21,58 24.5,61 21,64"/><polygon points="21,72 24.5,75 21,78"/><polygon points="21,86 24.5,89 21,92"/>
          <polygon points="339,58 335.5,61 339,64"/><polygon points="339,72 335.5,75 339,78"/><polygon points="339,86 335.5,89 339,92"/>
        </g>
      </g>
      <polyline points="6.5,28.2 26,34.7 155,34.7" fill="none" stroke="#7d776e" stroke-width="0.65" opacity="0.55"/>
      <polyline points="205,34.7 251,34.7 M 257,34.7 334,34.7 353.5,28.2" fill="none" stroke="#7d776e" stroke-width="0.65" opacity="0.55"/>
      <path d="M 147,24.5 Q 163,12 180,12 Q 197,12 213,24.5" fill="none" stroke="#857f76" stroke-width="0.6" opacity="0.52"/>
      <path d="M 157,34 Q 161,20.8 180,20.8 Q 199,20.8 203,34" fill="none" stroke="#7d776e" stroke-width="0.6" opacity="0.48"/>
      <line x1="5" y1="27.5" x2="27" y2="42" stroke="#7d776e" stroke-width="0.6" opacity="0.52"/>
      <line x1="355" y1="27.5" x2="333" y2="42" stroke="#7d776e" stroke-width="0.6" opacity="0.48"/>
      <line x1="5" y1="119.5" x2="27" y2="105" stroke="#4a4640" stroke-width="0.6" opacity="0.55"/>
      <line x1="355" y1="119.5" x2="333" y2="105" stroke="#4a4640" stroke-width="0.6" opacity="0.52"/>
      <rect x="26.2" y="41.2" width="307.6" height="64.6" fill="none" stroke="#050404" stroke-width="1.4"/>
      <rect x="27.4" y="42.4" width="305.2" height="62.2" fill="none" stroke="#756f66" stroke-opacity="0.28" stroke-width="0.7"/>
      <path d="M 164,42 Q 166,28 180,28 Q 194,28 196,42 Z" fill="#080707"/>
      <g>
        <path d="M 171.5,35.5 Q 171.2,27.5 180,27.2 Q 188.8,27.5 188.5,35.5 L 189.8,38.5 L 186.8,41 L 185.6,45.2 L 174.4,45.2 L 173.2,41 L 170.2,38.5 Z"
              fill="url(#at-skull-${uid})" stroke="#070606" stroke-width="0.75" stroke-linejoin="round"/>
        <path d="M 174.5,30.2 Q 180,28.5 185.5,30.2" fill="none" stroke="#857f76" stroke-width="0.6" opacity="0.55"/>
        <line x1="176.6" y1="42.2" x2="176.6" y2="45.2" stroke="#0a0909" stroke-width="0.8"/>
        <line x1="178.9" y1="42.2" x2="178.9" y2="45.2" stroke="#0a0909" stroke-width="0.8"/>
        <line x1="181.1" y1="42.2" x2="181.1" y2="45.2" stroke="#0a0909" stroke-width="0.8"/>
        <line x1="183.4" y1="42.2" x2="183.4" y2="45.2" stroke="#0a0909" stroke-width="0.8"/>
        <polygon points="180,37.8 178.4,40.8 181.6,40.8" fill="#070606"/>
      </g>
      <g>
        <circle cx="175.8" cy="37.8" r="3.4" fill="${eyeColor}" opacity="0.22"/>
        <circle cx="184.2" cy="37.8" r="3.4" fill="${eyeColor}" opacity="0.22"/>
        <polygon points="173.2,36.2 178.2,37.2 177.2,39.4 173.8,38.8" fill="${eyeColor}" opacity="0.94"/>
        <polygon points="186.8,36.2 181.8,37.2 182.8,39.4 186.2,38.8" fill="${eyeColor}" opacity="0.94"/>
        <circle cx="175.8" cy="37.8" r="0.85" fill="#fff2e6" opacity="0.72"/>
        <circle cx="184.2" cy="37.8" r="0.85" fill="#fff2e6" opacity="0.72"/>
      </g>
    </svg>`;

  elStatus.innerHTML = `
  <div class="mk">
    <details class="mk-atlas" id="world-atlas-dropdown" style="--atlas-acc:${areaCfg.color};--cloth-mid:${zoneExpTheme.clothMid};--cloth-base:${zoneExpTheme.clothBase};">
      <summary class="mk-atlas-summary" aria-label="Atlante delle Regioni: ${areaCfg.name}">
        <span class="mk-atlas-cloth" aria-hidden="true"></span>
        ${renderAtlasFrameSVG(areaId, areaCfg.color)}
        <span class="mk-atlas-name">${areaCfg.name}</span>
        <span class="mk-atlas-sub">${areaCfg.desc || "Terre inesplorate oltre il confine"}</span>
        <span class="mk-atlas-toggle" aria-hidden="true"></span>
      </summary>
      <div class="mk-atlas-menu" role="group" aria-label="Seleziona regione">
        ${atlasOptionsHTML}
      </div>
    </details>

    ${renderDragonVitalsBar(w, heroS)}

    ${empireoPanel}

    <div style="margin:14px 0 18px;display:flex;flex-direction:column;gap:10px;">
      <button type="button" class="mk-expedition" onclick="window.__kaizen.runMission()"
        style="--cloth-mid:${zoneExpTheme.clothMid};--cloth-base:${zoneExpTheme.clothBase};--exp-glow:${zoneExpTheme.glow};">
        <span class="mk-expedition-cloth" aria-hidden="true"></span>
        ${renderExpeditionFrameSVG(areaId, zoneExpTheme)}
        <span class="mk-expedition-title">Invia Spedizione</span>
        <span class="mk-expedition-sub">Costo: ${COIN} <b>${areaCfg.costoOro}</b> · <b>${areaCfg.costoPA} PA</b></span>
      </button>
      ${relicBarHTML}
    </div>

    <div class="mk-group">Incarichi di Regione (${doneQ}/${poolQ.length})</div>
    ${questePending.length ? `<div class="mk-grid mk-grid--1 mk-grid--world-quests">${questsHTML}</div>` : questsHTML}
    <button class="mk-wide-btn" onclick="window.__kaizen.showAllAreaQuests()">
      Consulta il Registro Completo (${doneQ}/${poolQ.length})
    </button>
  </div>`;

  document.getElementById("world-relic-btn")?.addEventListener("click", openRelicPickerModal);
  elStatus.querySelectorAll(".mk-atlas-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetArea = btn.dataset.area;
      const details = document.getElementById("world-atlas-dropdown");
      if (details) details.open = false;
      if (targetArea) window.__kaizen.setArea(targetArea);
    });
  });

  if (elBtnWrap) {
    elBtnWrap.innerHTML = "";
    elBtnWrap.style.display = "none";
  }

  if (elLog) {
    const TYPE_META = {
      win:      { lbl:"Vittoria",        acc:"#4ecca3" },
      lose:     { lbl:"Sconfitta",       acc:"#e0533d" },
      treasure: { lbl:"Tesoro",          acc:"var(--gold)" },
      relic:    { lbl:"Reliquia",        acc:"#a78bfa" },
      equip:    { lbl:"Equipaggiamento", acc:"#5fb8ec" },
      material: { lbl:"Materiale",       acc:"#6cc4ef" },
      fled:     { lbl:"Ritirata",        acc:"#e3a32b" },
      empty:    { lbl:"Esplorazione",    acc:"#8b7b5c" },
    };
    const logs = (w.missioniLog || []).slice(0, 5);
    const logsHTML = logs.length
      ? `<div class="mk-grid mk-grid--1 mk-grid--logs">${logs.map((m) => {
          const meta = TYPE_META[m.tipo] || { lbl:"Evento", acc:"var(--gold)" };
          return `
          <div class="mk-tile mk-tile--log" style="--acc:${meta.acc};">
            <div class="mk-tile-cap" style="color:${meta.acc}">${meta.lbl}</div>
            <div class="mk-tile-row-head">
              <span class="mk-tile-name">${m.nome}</span>
              ${m.denari ? `<span class="mk-chip mk-chip--gold" style="display:inline-flex;align-items:center;gap:4px;">+${fmtDen(m.denari)} ${COIN}</span>` : `<span class="mk-log-tag">registro di viaggio</span>`}
            </div>
          </div>`;
        }).join("")}</div>`
      : `<div class="mk-empty">Nessuna spedizione registrata nel diario.</div>`;

    elLog.innerHTML = `
    <div class="mk">
      <div class="mk-group">Diario delle Ultime Spedizioni</div>
      ${logsHTML}
    </div>`;
  }
}

const bachecaBestiaryOpenCats = new Set();
const bachecaOpenCats = new Set();
const bachecaArmoryOpenCats = new Set();

function getTreasureCountMeta(count) {
  if (count <= 5) return { cls: "mk-count-bronze", color: "#d48459", label: "Bronzo" };
  if (count <= 10) return { cls: "mk-count-silver", color: "#d0d7de", label: "Argento" };
  return { cls: "mk-count-gold", color: "#ffd700", label: "Oro" };
}

function renderBacheca(state, w) {
  // ── Trofei ──
  const trophyEl = document.getElementById("trophy-list");
  if (trophyEl) {
    const allQuests = [...QUEST_POOL_EVO, ...QUEST_POOL_WORLD];
    const entries = Object.entries(state.trophies || {});
    const validEntries = entries
      .filter(([id, count]) => Number(count) > 0)
      .map(([id, count]) => {
        const q = allQuests.find(x => x.id === id) ||
          (id === "day_perfect" ? { text: "Sole Invincibile", desc: "Completa tutte le abitudini in un singolo giorno", target: 1, type: "day", id } : { text: id, id });
        const isWorld = id.startsWith("w") || QUEST_POOL_WORLD.some(x => x.id === id);
        return {
          id,
          count: Number(count),
          q,
          isWorld
        };
      });

    if (!validEntries.length) {
      trophyEl.innerHTML = `<div class="mk" style="grid-column:1/-1;"><div class="mk-empty">Nessun trofeo ancora inciso nella bacheca.</div></div>`;
    } else {
      const evoList = validEntries.filter(x => !x.isWorld);
      const worldList = validEntries.filter(x => x.isWorld);

      // Ordina per quantità vinta decrescente (a parità, alfabetico per nome)
      const sortByCount = (a, b) => (b.count - a.count) || a.q.text.localeCompare(b.q.text);
      evoList.sort(sortByCount);
      worldList.sort(sortByCount);

      const renderTile = (item) => {
        const { id, count, q, isWorld } = item;
        const acc = id === "day_perfect" ? "var(--gold-light)" : isWorld ? "#a78bfa" : "#df784b";
        return `
        <div class="mk-tile" style="--acc:${acc};padding-bottom:14px;cursor:pointer;" onclick="window.__kaizen.showTrophyDetail('${id}')">
          <div class="mk-tile-name">${q.text}</div>
          ${trophyImgCard(id, 76)}
          <div class="mk-trophy-count">×${count}</div>
        </div>`;
      };

      const evoCardsHTML = evoList.length
        ? evoList.map(renderTile).join("")
        : `<div class="mk-empty" style="grid-column:1/-1;">Nessun trofeo d'Evoluzione ancora conquistato.</div>`;

      const worldCardsHTML = worldList.length
        ? worldList.map(renderTile).join("")
        : `<div class="mk-empty" style="grid-column:1/-1;">Nessun trofeo d'Esplorazione ancora conquistato.</div>`;

      trophyEl.innerHTML = `
        <div class="mk-group" style="grid-column:1/-1;margin-top:0;">Evoluzione (${evoList.length})</div>
        ${evoCardsHTML}
        <div class="mk-group" style="grid-column:1/-1;margin-top:20px;">Esplorazione (${worldList.length})</div>
        ${worldCardsHTML}
      `;
      resolveImgs(trophyEl);
    }
  }

  // ── Bestiario ──
  const seenIds = new Set([...Object.keys(w.nemiciIncontrati || {}), ...Object.keys(w.nemiciAbbattuti || {})]);

  const bestListEl = document.getElementById("bestiary-list");
  if (bestListEl) {
    const tierColors = { 1:"#4a9060", 2:"#4a70b0", 3:"#9060b0", 4:"#c07830", 5:"#c03030" };
    const wpSafe2 = w.worldProgress || {};
    const deiSconfitti = wpSafe2.deiSconfitti || [];
    const empireoUnlocked = (wpSafe2.areeSbloccate || []).includes("empireo");

    const makeBestiaryTendina = (key, num, title, subtitle, countBadge, contentHTML) => {
      const isOpen = bachecaBestiaryOpenCats.has(key);
      return `
      <details class="mk-shop zaino-details" data-cat="${key}" ${isOpen ? "open" : ""}>
        <summary>
          <span class="mk-shop-num">Catalogo ${num} · ${countBadge}</span>
          <span class="mk-shop-name">${title}</span>
          <span class="mk-shop-tag">${subtitle}</span>
          <span class="mk-shop-toggle"></span>
        </summary>
        <div class="mk-shop-body">
          <div class="mk-grid" style="margin-top:12px;">${contentHTML}</div>
        </div>
      </details>`;
    };

    const areeSbloccate = wpSafe2.areeSbloccate || ["foresta"];
    const unlockedAreas = WORLD_AREAS.filter(area => areeSbloccate.includes(area.id));
    const sectionsHTML = unlockedAreas.map((area, idx) => {
      if (area.id === "empireo") {
        let godsDefeated = 0;
        EMPIREO_GODS.forEach(g => { if (deiSconfitti.includes(g.id)) godsDefeated++; });
        const godCards = EMPIREO_GODS.map(g => {
          const sconfitto = deiSconfitti.includes(g.id);
          const portrait2 = empireoUnlocked
            ? `<div style="margin:6px auto 4px;">${enemyImgCard(g, 92)}</div>`
            : `<div class="mk-unknown-portrait">?</div>`;
          const nameStr = empireoUnlocked ? g.name : "Divinità Ignota";
          const subStr  = empireoUnlocked ? (sconfitto ? "✦ sconfitto" : "mai affrontato") : "avvolto nel mito";
          return `
          <div class="mk-tile ${empireoUnlocked ? (sconfitto ? "is-active" : "") : "is-off"}"
               style="--acc:${sconfitto ? "#4ecca3" : "var(--gold-light)"};padding-bottom:12px;cursor:${sconfitto ? "pointer" : "default"};"
               onclick="${sconfitto ? `window.__kaizen.showBestiaryDetail('${g.id}')` : ""}">
            <div class="mk-tile-cap">Divinità</div>
            <div class="mk-tile-name" style="min-height:2.2em;color:var(--gold-light)">${nameStr}</div>
            ${portrait2}
            <div class="mk-tile-desc" style="margin-bottom:0;color:${sconfitto ? "#4ecca3" : "#8f8268"}">${subStr}</div>
          </div>`;
        }).join("");
        return makeBestiaryTendina(
          area.id,
          roman(idx + 1),
          area.name,
          area.desc || "Pantheon dell'Empireo",
          `${godsDefeated}/${EMPIREO_GODS.length} sconfitti`,
          godCards
        );
      }

      const areaEnemies = getEnemiesForArea(area.id);
      let areaSeen = 0;
      const areaCards = areaEnemies.map(e => {
        const seen = seenIds.has(e.id);
        if (seen) areaSeen++;
        const kills = w.nemiciAbbattuti?.[e.id] || 0;
        const incontri = Math.max(w.nemiciIncontrati?.[e.id] || 0, kills);
        const tNum = e.lvl >= 121 ? 5 : e.lvl >= 81 ? 4 : e.lvl >= 41 ? 3 : e.lvl >= 11 ? 2 : 1;
        const acc = seen ? tierColors[tNum] : "rgba(255,255,255,.08)";

        const portrait = seen
          ? `<div style="margin:6px auto 2px;">${enemyImgCard(e, 92)}</div>`
          : `<div class="mk-unknown-portrait" style="margin:6px auto 8px;">?</div>`;

        return `
        <div class="mk-tile ${seen ? "" : "is-off"}" style="--acc:${acc};padding-bottom:12px;cursor:${seen ? "pointer" : "default"};"
             onclick="${seen ? `window.__kaizen.showBestiaryDetail('${e.id}')` : ""}">
          <div class="mk-tile-name" style="min-height:2.2em">${seen ? e.name : "Creatura Ignota"}</div>
          ${portrait}
          ${seen ? "" : `<div class="mk-tile-desc" style="margin-bottom:0">non ancora avvistato</div>`}
        </div>`;
      }).join("");

      return makeBestiaryTendina(
        area.id,
        roman(idx + 1),
        area.name,
        area.desc || "Regione d'Esplorazione",
        `${areaSeen}/${areaEnemies.length} incontrati`,
        areaCards
      );
    }).join("");

    const toggleButtonsHTML = `
    <div class="mk-tabs mk-tabs--2" style="margin-top:0;margin-bottom:12px;">
      <button class="mk-tab" onclick="window.__kaizen.toggleAllBestiary(true)">Apri tutti i cataloghi</button>
      <button class="mk-tab" onclick="window.__kaizen.toggleAllBestiary(false)">Chiudi tutti i cataloghi</button>
    </div>`;

    bestListEl.innerHTML = `<div class="mk">${toggleButtonsHTML}${sectionsHTML}</div>`;

    bestListEl.querySelectorAll(".zaino-details").forEach(d => {
      d.addEventListener("toggle", () => {
        if (d.open) bachecaBestiaryOpenCats.add(d.dataset.cat);
        else bachecaBestiaryOpenCats.delete(d.dataset.cat);
      });
    });
    resolveImgs(bestListEl);
  }

  // ── Tesori (accorpati: generici + specifici per area) ──
  const tstatEl = document.getElementById("treasure-stats");
  const tlistEl = document.getElementById("treasure-list");
  if (tstatEl && tlistEl) {
    let allAreaItems = [];
    Object.values(AREA_LOOT_POOL).forEach(pool => {
      allAreaItems = allAreaItems.concat(pool);
    });
    const allCollectibles = [...TREASURES, ...allAreaItems];
    let totalFound = 0;
    allCollectibles.forEach(item => {
      if ((w.tesoriScoperti || {})[item.id]) totalFound++;
    });

    tstatEl.innerHTML = `
    <div class="mk-vital" style="--acc:#df784b"><div class="mk-vital-cap">Scoperti</div><div class="mk-vital-val">${totalFound}</div></div>
    <div class="mk-vital" style="--acc:var(--gold-light)"><div class="mk-vital-cap">${COIN} Totali</div><div class="mk-vital-val" style="display:inline-flex;align-items:center;gap:5px;">${COIN}${fmtDen(w.deniariTotaliGuadagnati)}</div></div>
    <div class="mk-vital" style="--acc:#8b7b5c"><div class="mk-vital-cap">Ignoti</div><div class="mk-vital-val">${allCollectibles.length - totalFound}</div></div>`;

    const makeTendina = (key, num, title, subtitle, countBadge, contentHTML) => {
      const isOpen = bachecaOpenCats.has(key);
      return `
      <details class="mk-shop zaino-details" data-cat="${key}" ${isOpen ? "open" : ""}>
        <summary>
          <span class="mk-shop-num">Catalogo ${num} · ${countBadge} scoperti</span>
          <span class="mk-shop-name">${title}</span>
          <span class="mk-shop-tag">${subtitle}</span>
          <span class="mk-shop-toggle"></span>
        </summary>
        <div class="mk-shop-body">
          <div class="mk-grid" style="margin-top:12px;">${contentHTML}</div>
        </div>
      </details>`;
    };

    const makeTreasureCard = (item, isArea) => {
      const count = (w.tesoriScoperti || {})[item.id] || 0;
      const locked = count === 0;
      const tierLabel = isArea ? `Rarità ${roman(item.rarity)}` : `Grado ${roman(item.tier)}`;
      const valHTML = isArea ? `${item.value} ${COIN}` : `${item.minV}–${item.maxV} ${COIN}`;
      const meta = getTreasureCountMeta(count);
      const metaHTML = locked
        ? `${tierLabel} · ignoto`
        : `${tierLabel} · <span style="display:inline-flex;align-items:center;gap:4px;color:var(--gold-light);font-style:normal;">${valHTML}</span> · <span class="${meta.cls}" style="font-style:normal;">×${count}</span>`;
      const imgHTML = locked
        ? `<div class="mk-unknown-portrait" style="margin:6px auto 8px;">?</div>`
        : treasureImgCard(item, 80);
      return `
      <div class="mk-tile ${locked ? "is-off" : ""}" style="--acc:#df784b;padding-bottom:12px;cursor:${locked ? "default" : "pointer"};"
           onclick="${!locked ? `window.__kaizen.showTreasureDetail('${item.id}')` : ""}">
        <div class="mk-tile-name">${locked ? (isArea ? "Reperto Ignoto" : "Tesoro Ignoto") : item.name}</div>
        ${imgHTML}
        <div class="mk-tile-desc" style="margin:2px 0 0;display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px;">${metaHTML}</div>
      </div>`;
    };

    let genFound = 0;
    TREASURES.forEach(t => {
      if ((w.tesoriScoperti || {})[t.id]) genFound++;
    });
    const genCards = TREASURES.map(t => makeTreasureCard(t, false)).join("");

    let sectionsHTML = makeTendina("generic", "I", "Tesori Generici", "reperti e monili diffusi in ogni terra", `${genFound}/${TREASURES.length}`, genCards);

    const areeSbloccateT = (w.worldProgress?.areeSbloccate) || ["foresta"];
    const areasWithLoot = WORLD_AREAS.filter(area => areeSbloccateT.includes(area.id) && AREA_LOOT_POOL[area.id] && AREA_LOOT_POOL[area.id].length > 0);
    areasWithLoot.forEach((area, idx) => {
      const pool = [...(AREA_LOOT_POOL[area.id] || [])].sort((a, b) => (a.rarity - b.rarity) || (a.value - b.value));
      let areaFound = 0;
      pool.forEach(m => {
        if ((w.tesoriScoperti || {})[m.id]) areaFound++;
      });
      const areaCards = pool.map(m => makeTreasureCard(m, true)).join("");

      sectionsHTML += makeTendina(area.id, roman(idx + 2), area.name, area.desc || "reperti esclusivi della regione", `${areaFound}/${pool.length}`, areaCards);
    });

    const toggleButtonsHTML = `
    <div class="mk-tabs mk-tabs--2" style="margin-top:0;margin-bottom:12px;">
      <button class="mk-tab" onclick="window.__kaizen.toggleAllTreasures(true)">Apri tutti i cataloghi</button>
      <button class="mk-tab" onclick="window.__kaizen.toggleAllTreasures(false)">Chiudi tutti i cataloghi</button>
    </div>`;

    tlistEl.innerHTML = `<div class="mk">${toggleButtonsHTML}${sectionsHTML}</div>`;

    tlistEl.querySelectorAll(".zaino-details").forEach(d => {
      d.addEventListener("toggle", () => {
        if (d.open) bachecaOpenCats.add(d.dataset.cat);
        else bachecaOpenCats.delete(d.dataset.cat);
      });
    });
    resolveImgs(tlistEl);
  }

  // ── Armeria (Tutte le Armi e Armature) ──
  const alistEl = document.getElementById("armory-list");
  if (alistEl) {
    const scopertiMap = state.equipment?.scoperti || {};

    // 1. Armi: tutte le armi a prescindere che siano primarie o secondarie (mano_dx oppure mano_sx senza scudo)
    const weaponsList = EQUIPMENT_POOL.filter(e => e.slot === "mano_dx" || (e.slot === "mano_sx" && e.handType !== "shield"))
      .sort((a, b) => (a.tier - b.tier) || a.id.localeCompare(b.id));
    // 2. Scudi: tutti gli scudi (mano_sx con handType === 'shield')
    const shieldsList = EQUIPMENT_POOL.filter(e => e.slot === "mano_sx" && e.handType === "shield")
      .sort((a, b) => (a.tier - b.tier) || a.id.localeCompare(b.id));
    // 3. Elmi
    const headsList = EQUIPMENT_POOL.filter(e => e.slot === "testa")
      .sort((a, b) => (a.tier - b.tier) || a.id.localeCompare(b.id));
    // 4. Corazze
    const chestsList = EQUIPMENT_POOL.filter(e => e.slot === "torace")
      .sort((a, b) => (a.tier - b.tier) || a.id.localeCompare(b.id));
    // 5. Bracciali
    const armsList = EQUIPMENT_POOL.filter(e => e.slot === "braccia")
      .sort((a, b) => (a.tier - b.tier) || a.id.localeCompare(b.id));
    // 6. Gambali
    const legsList = EQUIPMENT_POOL.filter(e => e.slot === "gambe")
      .sort((a, b) => (a.tier - b.tier) || a.id.localeCompare(b.id));

    const countFound = list => list.filter(e => scopertiMap[e.id]).length;
    const wFound = countFound(weaponsList);
    const sFound = countFound(shieldsList);
    const hFound = countFound(headsList);
    const cFound = countFound(chestsList);
    const aFound = countFound(armsList);
    const lFound = countFound(legsList);

    const makeArmoryCard = (e) => {
      const unlocked = !!scopertiMap[e.id];
      if (!unlocked) {
        return `
        <div class="mk-tile is-off" style="--acc:rgba(255,255,255,.08);padding-bottom:12px;cursor:default;">
          <div class="mk-tile-cap">Grado ${roman(e.tier)} · Ignoto</div>
          <div class="mk-tile-name" style="min-height:2.2em;color:#7a7062;">Slot Ignoto</div>
          <div class="mk-unknown-portrait" style="margin:4px auto 6px;">?</div>
          <div class="mk-tile-desc" style="margin-bottom:0">non ancora ottenuto</div>
        </div>`;
      }

      const rarityColors = { comune: "#8b7b5c", magico: "#4a70b0", leggendario: "var(--gold-light)" };
      const acc = rarityColors[e.rarita] || "#8b7b5c";

      let typeLabel = "";
      if (e.slot === "mano_dx") typeLabel = e.handType === "2h" ? "Arma 2 Mani" : "Arma 1 Mano";
      else if (e.slot === "mano_sx") typeLabel = e.handType === "shield" ? "Scudo" : "Arma Sec.";
      else if (e.slot === "testa") typeLabel = "Elmo";
      else if (e.slot === "torace") typeLabel = "Corazza";
      else if (e.slot === "braccia") typeLabel = "Bracciali";
      else if (e.slot === "gambe") typeLabel = "Gambali";

      return `
      <div class="mk-tile" style="--acc:${acc};padding-bottom:10px;cursor:pointer;"
           onclick="window.__kaizen.showArmoryDetail('${e.id}')">
        <div class="mk-tile-cap">Grado ${roman(e.tier)} · ${typeLabel}</div>
        <div class="mk-tile-name" style="min-height:2.2em;color:${e.rarita === 'leggendario' ? 'var(--gold-light)' : '#e6ded1'}">${e.name}</div>
        <div style="margin:6px auto 2px;">${renderEquipIconHTML(e, "", 74)}</div>
      </div>`;
    };

    const makeArmoryTendina = (key, title, subtitle, countBadge, list) => {
      const isOpen = bachecaArmoryOpenCats.has(key);
      const contentHTML = list.map(makeArmoryCard).join("");
      return `
      <details class="mk-shop zaino-details" data-cat="${key}" ${isOpen ? "open" : ""}>
        <summary>
          <span class="mk-shop-num">${countBadge} sbloccati</span>
          <span class="mk-shop-name">${title}</span>
          <span class="mk-shop-tag">${subtitle}</span>
          <span class="mk-shop-toggle"></span>
        </summary>
        <div class="mk-shop-body">
          <div class="mk-grid" style="margin-top:12px;">${contentHTML}</div>
        </div>
      </details>`;
    };

    const sections = [
      makeArmoryTendina("armi", "Armi", "armi primarie e secondarie ad una o due mani", `${wFound}/68`, weaponsList),
      makeArmoryTendina("scudi", "Scudi", "brocchieri, scudi rotondi, targhe e scudi a torre", `${sFound}/32`, shieldsList),
      makeArmoryTendina("elmi", "Elmi", "elmi, copricapi, cappucci e corone da guerra", `${hFound}/50`, headsList),
      makeArmoryTendina("corazze", "Corazze", "corazze a piastre, cotte di maglia, giachi e vesti", `${cFound}/50`, chestsList),
      makeArmoryTendina("braccia", "Bracciali", "bracciali, guanti e manopole da battaglia", `${aFound}/50`, armsList),
      makeArmoryTendina("gambe", "Gambali", "gambali, schinieri, cosciali e stivali rinforzati", `${lFound}/50`, legsList),
    ].join("");

    const toggleButtonsHTML = `
    <div class="mk-tabs mk-tabs--2" style="margin-top:0;margin-bottom:12px;">
      <button class="mk-tab" onclick="window.__kaizen.toggleAllArmory(true)">Apri tutti i cataloghi</button>
      <button class="mk-tab" onclick="window.__kaizen.toggleAllArmory(false)">Chiudi tutti i cataloghi</button>
    </div>`;

    alistEl.innerHTML = `<div class="mk">${toggleButtonsHTML}${sections}</div>`;

    alistEl.querySelectorAll(".zaino-details").forEach(d => {
      d.addEventListener("toggle", () => {
        if (d.open) bachecaArmoryOpenCats.add(d.dataset.cat);
        else bachecaArmoryOpenCats.delete(d.dataset.cat);
      });
    });
    resolveImgs(alistEl);
  }
}



export function toggleAllArmory(open) {
  const container = document.getElementById("armory-list");
  if (!container) return;
  container.querySelectorAll(".zaino-details").forEach(d => {
    d.open = open;
    if (open) bachecaArmoryOpenCats.add(d.dataset.cat);
    else bachecaArmoryOpenCats.delete(d.dataset.cat);
  });
}

export function showEquipDetail(equipId) {
  try {
    const piece = typeof equipId === "string" ? EQUIPMENT_POOL.find(e => e.id === equipId) : equipId;
    if (!piece) return;

    const box = document.getElementById("detail-modal-box");
    if (!box) return;

    let typeLabel = "";
    if (piece.slot === "mano_dx") typeLabel = piece.handType === "2h" ? "Arma a 2 Mani" : "Arma a 1 Mano";
    else if (piece.slot === "mano_sx") typeLabel = piece.handType === "shield" ? "Scudo" : "Arma Secondaria";
    else if (piece.slot === "testa") typeLabel = "Elmo";
    else if (piece.slot === "torace") typeLabel = "Corazza";
    else if (piece.slot === "braccia") typeLabel = "Bracciali";
    else if (piece.slot === "gambe") typeLabel = "Gambali";

    const stats = piece.bonus || {};

    // Formattazione delle 5 categorie bonus/malus in un'unica riga
    const formatStat = (val, isPct = false, posColor = "#ece3cf") => {
      if (val === undefined || val === null || val === 0) {
        return { str: "—", color: "#64748b" };
      }
      const sign = val > 0 ? "+" : "";
      const color = val > 0 ? posColor : "#e0533d";
      return { str: `${sign}${val}${isPct ? "%" : ""}`, color };
    };

    const sAtk = formatStat(stats.attacco, false, "#e0533d");
    const sDef = formatStat(stats.difesa, false, "#4ecca3");
    const sVel = formatStat(stats.velocita, false, "#5fb8ec");
    const sDes = formatStat(stats.destrezza, true, "#d4a017");
    const sCrt = formatStat(stats.critico, true, "#f0903f");

    const rarityColors = { comune: "#8b7b5c", magico: "#4a70b0", leggendario: "var(--gold-light)" };
    const rAcc = rarityColors[piece.rarita] || "#8b7b5c";

    box.innerHTML = `
    <div class="mk mk-modal">
      <div class="mk-modal-cap">Dotazione · Grado ${roman(piece.tier)} · ${typeLabel}</div>
      <div class="mk-modal-title" style="color:${piece.rarita === 'leggendario' ? 'var(--gold-light)' : '#e6ded1'};margin:2px 0 4px;">${piece.name}</div>
      ${piece.desc ? `<div class="mk-note" style="margin:4px 0 10px;font-style:italic;line-height:1.45;color:#c5b8a5;">${piece.desc}</div>` : ""}

      <div style="margin:8px auto 12px;display:flex;justify-content:center;align-items:center;width:100%;max-width:230px;min-height:180px;">
        ${equipImgHTML(piece, "100%", "auto", renderEquipIconHTML(piece, "", 96))}
      </div>

      <!-- In fondo: Tutte le categorie bonus/malus in un'unica riga a 5 colonne con abbreviazioni -->
      <div style="display:grid;grid-template-columns:repeat(5, 1fr);gap:4px;margin:8px 0 6px;">
        <div class="mk-vital" style="--acc:#e0533d;padding:5px 2px 6px;">
          <div class="mk-vital-cap" style="font-size:8px;letter-spacing:1px;text-indent:0;">FOR</div>
          <div class="mk-vital-val" style="font-size:13.5px;margin-top:2px;color:${sAtk.color}">${sAtk.str}</div>
        </div>
        <div class="mk-vital" style="--acc:#4ecca3;padding:5px 2px 6px;">
          <div class="mk-vital-cap" style="font-size:8px;letter-spacing:1px;text-indent:0;">DIF</div>
          <div class="mk-vital-val" style="font-size:13.5px;margin-top:2px;color:${sDef.color}">${sDef.str}</div>
        </div>
        <div class="mk-vital" style="--acc:#5fb8ec;padding:5px 2px 6px;">
          <div class="mk-vital-cap" style="font-size:8px;letter-spacing:1px;text-indent:0;">VEL</div>
          <div class="mk-vital-val" style="font-size:13.5px;margin-top:2px;color:${sVel.color}">${sVel.str}</div>
        </div>
        <div class="mk-vital" style="--acc:#d4a017;padding:5px 2px 6px;">
          <div class="mk-vital-cap" style="font-size:8px;letter-spacing:1px;text-indent:0;">DES</div>
          <div class="mk-vital-val" style="font-size:13.5px;margin-top:2px;color:${sDes.color}">${sDes.str}</div>
        </div>
        <div class="mk-vital" style="--acc:#f0903f;padding:5px 2px 6px;">
          <div class="mk-vital-cap" style="font-size:8px;letter-spacing:1px;text-indent:0;">CRI</div>
          <div class="mk-vital-val" style="font-size:13.5px;margin-top:2px;color:${sCrt.color}">${sCrt.str}</div>
        </div>
      </div>

      <!-- Sotto: Valore Forgia e Rarità -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 12px;">
        <div class="mk-vital" style="--acc:var(--gold);padding:7px 8px 8px;">
          <div class="mk-vital-cap" style="font-size:7px;letter-spacing:1.5px;">VALORE FORGIA</div>
          <div class="mk-vital-val" style="color:var(--gold-light);display:inline-flex;align-items:center;gap:6px;font-size:15px;margin-top:2px;">
            ${COIN} ${fmtDen(piece.prezzo)}
          </div>
        </div>
        <div class="mk-vital" style="--acc:${rAcc};padding:7px 8px 8px;">
          <div class="mk-vital-cap" style="font-size:7px;letter-spacing:1.5px;">RARITÀ</div>
          <div class="mk-vital-val" style="color:${rAcc};text-transform:uppercase;font-size:15px;margin-top:2px;">
            ${piece.rarita}
          </div>
        </div>
      </div>

      <button class="modal-close-btn" style="margin-top:4px;padding:10px;min-height:38px;" onclick="window.__kaizen.closeDetailModal()">CHIUDI</button>
    </div>`;

    document.getElementById("detail-modal").classList.add("show");
    resolveImgs();
  } catch (err) {
    console.error("Error in showEquipDetail:", err);
  }
}

export function showArmoryDetail(equipId) {
  const state = store.state;
  const unlocked = !!(state.equipment?.scoperti?.[equipId]);
  if (!unlocked) return;
  showEquipDetail(equipId);
}

export function toggleAllBestiary(open) {
  const container = document.getElementById("bestiary-list");
  if (!container) return;
  container.querySelectorAll(".zaino-details").forEach(d => {
    d.open = open;
    if (open) bachecaBestiaryOpenCats.add(d.dataset.cat);
    else bachecaBestiaryOpenCats.delete(d.dataset.cat);
  });
}

export function toggleAllTreasures(open) {
  const container = document.getElementById("treasure-list");
  if (!container) return;
  container.querySelectorAll(".zaino-details").forEach(d => {
    d.open = open;
    if (open) bachecaOpenCats.add(d.dataset.cat);
    else bachecaOpenCats.delete(d.dataset.cat);
  });
}

/* ── Log in Impostazioni ── */
function renderLog(state) {
  const el = document.getElementById("settings-log-content");
  if (!el) return;

  const now48h = Date.now() - 48 * 3600 * 1000;
  const recent = state.history.filter(l => l.t >= now48h);

  if (!recent.length) {
    el.innerHTML = `<div class="mk-empty">Nessuna attività registrata nelle ultime 48 ore.</div>`;
    return;
  }

  const CAT_META = {
    habit:  { lbl:"Disciplina", acc:"#4ecca3" },
    combat: { lbl:"Battaglia",  acc:"#e0533d" },
    world:  { lbl:"Esplorazione", acc:"var(--gold)" },
    shop:   { lbl:"Mercato",    acc:"#6cc4ef" },
    quest:  { lbl:"Impresa",    acc:"#a78bfa" },
    system: { lbl:"Sistema",    acc:"#8b7b5c" },
  };

  el.innerHTML = `<div class="mk-log-list">` +
    recent.map(l => {
      const meta = CAT_META[l.cat || "system"] || CAT_META.system;
      return `
      <div class="mk-log-row" style="--acc:${meta.acc}">
        <div class="mk-log-cap">${meta.lbl} · ${formatDate(l.t)}</div>
        <div class="mk-log-msg">${formatCoinHTML(l.msg)}</div>
      </div>`;
    }).join("") +
    `</div>`;
}

/* ══════════════════════════════════════════════════════════
 MODALS DI DETTAGLIO
══════════════════════════════════════════════════════════ */
export function showBestiaryDetail(enemyId) {
  const enemy = BESTIARY.find(e => e.id === enemyId) || EMPIREO_GODS.find(e => e.id === enemyId);
  if (!enemy) return;
  const w = store.state.world;
  const kills = w.nemiciAbbattuti?.[enemyId] || 0;
  const incontri = Math.max(w.nemiciIncontrati?.[enemyId] || 0, kills);
  const box = document.getElementById("detail-modal-box");
  if (!box) return;

  document.getElementById("detail-modal").classList.add("show");
  box.innerHTML = `
  <div class="mk mk-modal">
    <div class="mk-modal-cap">Bestiario · ${enemy.lvl >= 181 ? "Divinità" : `Grado ${roman(enemy.lvl >= 121 ? 5 : enemy.lvl >= 81 ? 4 : enemy.lvl >= 41 ? 3 : enemy.lvl >= 11 ? 2 : 1)}`}</div>
    <div class="mk-modal-title" style="margin:2px 0 4px;">${enemy.name}</div>
    ${enemy.trait ? `<div class="mk-note" style="margin-bottom:6px;">${enemy.trait}</div>` : ""}

    <div style="margin:4px auto 8px;display:flex;justify-content:center;width:100%;max-width:312px;">
      ${enemyImgHTML(enemy, "100%", "auto")}
    </div>

    <div class="mk-vitals mk-vitals--compact" style="margin-bottom:5px;margin-top:4px;">
      <div class="mk-vital" style="--acc:#e0533d"><div class="mk-vital-cap">Forza</div><div class="mk-vital-val" style="color:#e0533d">${enemy.forza}</div></div>
      <div class="mk-vital" style="--acc:#5fb8ec"><div class="mk-vital-cap">Velocità</div><div class="mk-vital-val" style="color:#5fb8ec">${enemy.velocita}</div></div>
      <div class="mk-vital" style="--acc:#3fbf8a"><div class="mk-vital-cap">Destrezza</div><div class="mk-vital-val" style="color:#3fbf8a">${enemy.destrezza}%</div></div>
      <div class="mk-vital" style="--acc:#f0903f"><div class="mk-vital-cap">Critico</div><div class="mk-vital-val" style="color:#f0903f">${enemy.critico}%</div></div>
      <div class="mk-vital" style="--acc:#e0533d;grid-column:1/-1;"><div class="mk-vital-cap">Punti Vita</div><div class="mk-vital-val" style="color:#e0533d">${enemy.costituzione}</div></div>
    </div>

    <div class="mk-vitals mk-vitals--compact" style="margin-top:5px;">
      <div class="mk-vital" style="--acc:#8b7b5c"><div class="mk-vital-cap">Incontri</div><div class="mk-vital-val" style="color:#d4c7b2">${incontri}</div></div>
      <div class="mk-vital" style="--acc:#4ecca3"><div class="mk-vital-cap">Abbattuti</div><div class="mk-vital-val" style="color:#4ecca3">${kills}</div></div>
    </div>

    <button class="modal-close-btn" style="margin-top:10px;padding:10px;min-height:38px;" onclick="window.__kaizen.closeDetailModal()">CHIUDI</button>
  </div>`;
  resolveImgs();
}

export function showTreasureDetail(treasureId) {
  let t = TREASURES.find(x => x.id === treasureId);
  let isArea = false;
  let areaName = "";
  if (!t) {
    for (const [areaKey, pool] of Object.entries(AREA_LOOT_POOL)) {
      const found = pool.find(x => x.id === treasureId);
      if (found) {
        t = found;
        isArea = true;
        const aObj = WORLD_AREAS.find(a => a.id === areaKey);
        areaName = aObj ? aObj.name : areaKey;
        break;
      }
    }
  }
  if (!t) return;
  const count = store.state.world.tesoriScoperti?.[treasureId] || 0;

  const box = document.getElementById("detail-modal-box");
  if (!box) return;
  document.getElementById("detail-modal").classList.add("show");

  const badgeText = isArea
    ? `${areaName} · Rarità ${roman(t.rarity)}`
    : `Tesoro Generico · Grado ${roman(t.tier)}`;
  const valText = isArea ? `${t.value}` : `${t.minV}–${t.maxV}`;
  const meta = getTreasureCountMeta(count);
  const rarity = isArea ? (t.rarity || 1) : (t.tier || 1);
  let milestoneNote = "";
  if (count < 5) {
    milestoneNote = `Collezione: ${count}/5 pezzi per il traguardo Bronzo (+${rarity} XP a tutte le abitudini)`;
  } else if (count < 10) {
    milestoneNote = `Traguardo Bronzo raggiunto (+${rarity} XP). Prossimo: ${count}/10 per Argento (+${rarity} XP)`;
  } else if (count < 15) {
    milestoneNote = `Traguardo Argento raggiunto (+${rarity * 2} XP tot). Prossimo: ${count}/15 per Oro (+${rarity} XP)`;
  } else {
    milestoneNote = `Traguardo Oro completato (+${rarity * 3} XP tot a tutte le abitudini)! Collezione al massimo`;
  }

  box.innerHTML = `
  <div class="mk mk-modal">
    <div class="mk-modal-cap">${badgeText}</div>
    <div class="mk-modal-title">${t.name}</div>
    ${t.desc ? `<div class="mk-note">${t.desc}</div>` : ""}
    <div style="margin:4px auto 8px;display:flex;justify-content:center;width:100%;max-width:220px;">
      ${treasureImgHTML(t, "100%", "auto")}
    </div>

    <div class="mk-vitals" style="margin:12px 0;">
      <div class="mk-vital" style="--acc:var(--gold)">
        <div class="mk-vital-cap">Valore Stimato</div>
        <div class="mk-vital-val" style="color:var(--gold-light);display:inline-flex;align-items:center;gap:6px;">${COIN}${valText}</div>
      </div>
      <div class="mk-vital" style="--acc:${meta.color}">
        <div class="mk-vital-cap">Ritrovamenti (${meta.label})</div>
        <div class="mk-vital-val ${meta.cls}" style="color:${meta.color}">×${count}</div>
      </div>
    </div>
    <div class="mk-note" style="margin-top:6px;color:${meta.color};font-weight:600;">${milestoneNote}</div>

    <button class="modal-close-btn" onclick="window.__kaizen.closeDetailModal()">CHIUDI</button>
  </div>`;
  resolveImgs();
}

export function showTrophyDetail(questId) {
  const allQ = [...QUEST_POOL_EVO, ...QUEST_POOL_WORLD];
  const q = allQ.find(x => x.id === questId) ||
    (questId === "day_perfect" ? { text: "Sole Invincibile", desc: "Completa tutte le abitudini in un singolo giorno", target: 1, type: "day" } : null);
  if (!q) return;
  const count = store.state.trophies[questId] || 0;
  const isWorld = questId.startsWith("w") || QUEST_POOL_WORLD.some(x => x.id === questId);
  const cap = questId === "day_perfect" ? "Trofeo Giornaliero" : isWorld ? "Trofeo d'Esplorazione" : "Trofeo d'Evoluzione";

  const box = document.getElementById("detail-modal-box");
  if (!box) return;
  document.getElementById("detail-modal").classList.add("show");
  box.innerHTML = `
  <div class="mk mk-modal">
    <div class="mk-modal-cap">${cap}</div>
    <div class="mk-modal-title">${q.text}</div>
    <div class="mk-note">${formatCoinHTML(q.desc || "")}</div>
    <div style="margin:4px auto 8px;display:flex;justify-content:center;width:100%;max-width:220px;">
      ${trophyImgHTML(questId, "100%", "auto")}
    </div>

    <div class="mk-vitals" style="margin:12px 0;">
      <div class="mk-vital" style="--acc:#df784b">
        <div class="mk-vital-cap">Volte Conquistato</div>
        <div class="mk-vital-val" style="color:#f6b088">×${count}</div>
      </div>
      <div class="mk-vital" style="--acc:#4ecca3">
        <div class="mk-vital-cap">Soglia Impresa</div>
        <div class="mk-vital-val" style="color:#4ecca3">${q.target || "—"}</div>
      </div>
    </div>

    <button class="modal-close-btn" onclick="window.__kaizen.closeDetailModal()">CHIUDI</button>
  </div>`;
  resolveImgs();
}

export function showRankDetail(title) {
  const rank = getHeroRank();
  let currentTitleIdx = 0;
  rankTitles.forEach((rt, i) => { if (rank >= rt.r) currentTitleIdx = i; });

  const rankIdx = rankTitles.findIndex(x => x.t === title);
  if (rankIdx === -1) return;
  // Solo se già conquistato (raggiunto in passato o attuale)
  if (rankIdx > currentTitleIdx) return;

  const rt = rankTitles[rankIdx];
  const isCurrent = rankIdx === currentTitleIdx;
  const metalCol = titleMetalColors[rt.t] || "var(--gold)";
  const statusTxt = isCurrent ? "✦ Titolo Attuale" : "Rango Conquistato";
  const chipCls = isCurrent ? "mk-chip--gold" : "mk-chip--ok";

  const box = document.getElementById("detail-modal-box");
  if (!box) return;

  document.getElementById("detail-modal").classList.add("show");
  box.classList.add("modal-box--rank");
  box.innerHTML = `
  <div class="mk mk-modal">
    <div class="mk-modal-cap">Albo dei Ranghi · Rango ${rt.r}</div>
    <div class="mk-modal-title" style="color:${isCurrent ? "var(--gold-light)" : metalCol};margin:2px 0 4px;">${rt.t}</div>
    <div class="mk-chip ${chipCls}" style="margin:2px auto 10px;">${statusTxt}</div>

    <div style="margin:4px auto 12px;display:flex;justify-content:center;align-items:center;width:100%;max-width:384px;min-height:336px;">
      <div class="hero-avatar-stage hero-avatar-stage--rank" data-spark-stage="rank-detail">
        <div class="hero-sparks" data-spark-layer="back" aria-hidden="true"></div>
        <div class="hero-avatar-viewport hero-avatar-viewport--rank">
          ${heroAvatarHTML(rt.t, "100%", "auto")}
        </div>
        <div class="hero-sparks hero-sparks--front" data-spark-layer="front" aria-hidden="true"></div>
      </div>
    </div>

    <button class="modal-close-btn" style="margin-top:6px;padding:10px;min-height:38px;" onclick="window.__kaizen.closeDetailModal()">CHIUDI</button>
  </div>`;
  setupHeroSparkStage(box.querySelector('[data-spark-stage="rank-detail"]'), sparkColorForTitle(rt.t));
  resolveImgs();
}

export function closeDetailModal() {
  document.getElementById("detail-modal")?.classList.remove("show");
  document.getElementById("detail-modal-box")?.classList.remove("modal-box--rank");
}

/* ══════════════════════════════════════════════════════════
 showAllAreaQuests — Modal con tutte le missioni dell'area
══════════════════════════════════════════════════════════ */
export function showAllAreaQuests() {
  const wp  = ensureAreaQuestsSynced();
  const areaId  = wp.areaCorrente || "foresta";
  const areaCfg = WORLD_AREAS.find(a => a.id === areaId) || WORLD_AREAS[0];
  const poolQ   = AREA_QUESTS[areaId] || [];
  const tracker = wp.missioniPerArea?.[areaId] || {};

  const doneCount = poolQ.filter(q => tracker[q.id]?.completed).length;
  const totalPct  = poolQ.length > 0 ? Math.round(doneCount / poolQ.length * 100) : 0;

  const tiles = poolQ.map((q) => renderAreaQuestCardHTML(q, areaId, tracker)).join("");

  const html = `
    <div id="all-quests-overlay" onclick="if(event.target===this)this.remove()"
      style="position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:9999;backdrop-filter:blur(6px);
        display:flex;align-items:center;justify-content:center;padding:calc(var(--sat) + 16px) calc(16px + var(--sar)) calc(var(--sab) + 16px) calc(16px + var(--sal));">
      <div class="modal-box mk mk-modal" style="margin:auto;max-width:440px;max-height:calc(100dvh - var(--sat) - var(--sab) - 32px);display:flex;flex-direction:column;overflow:hidden;border-color:${areaCfg.color}55;">
        <div class="mk-modal-cap">Registro di Regione · ${doneCount}/${poolQ.length} Compiuti (${totalPct}%)</div>
        <div class="mk-modal-title" style="color:${areaCfg.color};text-shadow:0 0 12px ${areaCfg.color}44;">${areaCfg.name}</div>
        <div class="mk-vital-bar" style="--acc:${areaCfg.color};margin:4px 0 14px;"><i style="width:${totalPct}%;background:${areaCfg.color};"></i></div>
        <div style="overflow-y:auto;padding-right:2px;flex:1;">
          <div class="mk-grid mk-grid--1 mk-grid--world-quests">${tiles}</div>
        </div>
        <button class="modal-close-btn" onclick="document.getElementById('all-quests-overlay').remove()">CHIUDI</button>
      </div>
    </div>`;

  document.getElementById("all-quests-overlay")?.remove();
  document.body.insertAdjacentHTML("beforeend", html);
}

/* ══════════════════════════════════════════════════════════
 showAreaQuestDetail — Finestra top-layer con trama della missione
══════════════════════════════════════════════════════════ */
export function showAreaQuestDetail(areaId, questId) {
  const story = AREA_QUEST_STORIES[questId];
  if (!story) return;
  const wp = ensureAreaQuestsSynced();
  const areaCfg = WORLD_AREAS.find(a => a.id === areaId) || WORLD_AREAS[0];
  const q = (AREA_QUESTS[areaId] || []).find(x => x.id === questId);
  if (!q) return;

  const dialog = document.getElementById("quest-story-dialog");
  if (!dialog) return;

  const t = wp.missioniPerArea?.[areaId]?.[questId] || { progress: 0, completed: false };
  const done = !!t.completed;
  const pct = q.target > 0 ? Math.min(100, Math.round(t.progress / q.target * 100)) : 0;
  const acc = done ? "#4ecca3" : "#df784b";

  const progHTML = done
    ? ""
    : `<div class="mk-quest-story-prog">
        <div class="mk-vital-bar mk-dur"><i style="width:${pct}%;background:${acc}"></i></div>
        <span class="mk-quest-story-cnt">${t.progress}/${q.target}</span>
      </div>`;

  const epilogoHTML = (done && story.outro)
    ? `<div class="mk-quest-metal-sep mk-quest-metal-sep--labeled mk-quest-metal-sep--outro">
         <span>Epilogo</span>
       </div>
       <div class="mk-quest-story-section mk-quest-story-section--outro">
         <div class="mk-quest-story-text">${formatQuestStoryParagraphs(story.outro)}</div>
       </div>`
    : "";

  dialog.innerHTML = `<div class="mk-dialog-box mk-quest-story-box${q.final ? " is-final" : ""}" tabindex="-1" autofocus>
    <div class="mk-quest-story-head">
      <h2 id="quest-story-title" class="mk-quest-story-title">${escapeQuestHtml(q.title)}</h2>
      <div class="mk-quest-story-obj">${formatCoinHTML(q.desc)}</div>
      ${progHTML}
    </div>
    <div class="mk-dialog-list mk-quest-story-scroll">
      <div class="mk-quest-metal-sep mk-quest-metal-sep--labeled">
        <span>Prologo</span>
      </div>
      <div class="mk-quest-story-section">
        <div class="mk-quest-story-text">${formatQuestStoryParagraphs(story.intro)}</div>
      </div>
      ${epilogoHTML}
    </div>
    <button type="button" class="mk-loot-close-btn mk-quest-story-close">CHIUDI</button>
  </div>`;

  if (!dialog.dataset.questStoryDismissBound) {
    dialog.dataset.questStoryDismissBound = "1";
    let downOutside = false;
    const isOutside = (e) => {
      const box = dialog.querySelector(".mk-quest-story-box");
      if (!box) return e.target === dialog;
      const r = box.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener("pointerdown", (e) => {
      downOutside = e.target === dialog && isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (downOutside && e.target === dialog && isOutside(e) && !("closedBy" in dialog)) {
        dialog.close();
      }
      downOutside = false;
    });
  }

  dialog.querySelector(".mk-quest-story-close")?.addEventListener("click", () => {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  });

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}


/* ── Sincronizzazione e Info in Impostazioni ── */
export function renderSettings(state = store.state) {
  const statusCard = document.getElementById("sync-status-card");
  if (!statusCard) return;

  const st = syncState.status;
  const u = syncState.user;

  let badgeLabel = "Connessione...";
  let dotColor = "#f0b429";
  let accColor = "#df784b";
  let cloudShort = "Connessione";

  if (st === "synced") {
    badgeLabel = "Sincronizzato in tempo reale";
    dotColor = "#4ecca3";
    accColor = "#4ecca3";
    cloudShort = "Attivo";
  } else if (st === "syncing") {
    badgeLabel = "Sincronizzazione in corso...";
    dotColor = "#f0b429";
    accColor = "#f0b429";
    cloudShort = "In corso";
  } else if (st === "offline") {
    badgeLabel = u ? "Offline · Salvataggio locale attivo" : "Sessione locale · Non connesso";
    dotColor = "#c4675d";
    accColor = "#8b7b5c";
    cloudShort = "Locale";
  } else if (st === "error") {
    badgeLabel = "Attenzione · Salvataggio locale attivo";
    dotColor = "#e0533d";
    accColor = "#e0533d";
    cloudShort = "Locale";
  }

  statusCard.style.setProperty("--acc", accColor);

  const dotEl = document.getElementById("sync-status-dot");
  if (dotEl) {
    dotEl.style.background = dotColor;
    dotEl.style.boxShadow = `0 0 8px ${dotColor}`;
  }

  const badgeEl = document.getElementById("sync-status-label");
  if (badgeEl) {
    badgeEl.textContent = badgeLabel;
    badgeEl.style.color = dotColor;
  }

  const acctTitleEl = document.getElementById("sync-account-title");
  const acctSubEl = document.getElementById("sync-account-sub");
  if (acctTitleEl && acctSubEl) {
    if (!u) {
      acctTitleEl.textContent = "Nessun profilo attivo";
      acctSubEl.textContent = "Attiva la sessione rapida o accedi con il tuo account per sincronizzare i progressi.";
    } else if (u.isAnonymous) {
      const shortUid = u.uid.slice(0, 6).toUpperCase();
      acctTitleEl.textContent = `Sessione Rapida · #${shortUid}`;
      acctSubEl.textContent = "Sincronizzazione automatica attiva su questo dispositivo. Collega Google o un'Email per usarla su più dispositivi.";
    } else if (u.providerId === "google.com") {
      acctTitleEl.textContent = u.displayName || u.email || "Account Google";
      acctSubEl.textContent = `Profilo Google collegato${u.email ? ` (${u.email})` : ""} · ID #${u.uid.slice(0, 6).toUpperCase()}`;
    } else {
      acctTitleEl.textContent = u.email || "Account Email";
      acctSubEl.textContent = `Profilo Email collegato · ID #${u.uid.slice(0, 6).toUpperCase()}`;
    }
  }

  const lastSyncEl = document.getElementById("sync-last-time");
  if (lastSyncEl) {
    const ts = syncState.lastSyncAt || state?._updatedAt;
    lastSyncEl.textContent = ts ? `Ultimo salvataggio: ${formatDate(ts)}` : "Ultimo salvataggio: in attesa";
  }

  const errBox = document.getElementById("sync-error-box");
  if (errBox) {
    if (syncState.errorMsg) {
      errBox.style.display = "block";
      errBox.textContent = syncState.errorMsg;
    } else {
      errBox.style.display = "none";
      errBox.textContent = "";
    }
  }

  const btnAnon = document.getElementById("sync-btn-anon");
  const btnForce = document.getElementById("sync-btn-force");
  const btnGoogle = document.getElementById("sync-btn-google");
  const btnEmailToggle = document.getElementById("sync-btn-email-toggle");
  const btnLogout = document.getElementById("sync-btn-logout");

  const isPermanentUser = !!(u && !u.isAnonymous);

  if (btnAnon) btnAnon.style.display = !u ? "inline-flex" : "none";
  if (btnForce) btnForce.style.display = u ? "inline-flex" : "none";
  if (btnGoogle) {
    btnGoogle.style.display = isPermanentUser ? "none" : "inline-flex";
    const gSpan = btnGoogle.querySelector("span");
    if (gSpan) gSpan.textContent = u?.isAnonymous ? "G · Collega Account Google" : "G · Accedi con Google";
  }
  if (btnEmailToggle) {
    btnEmailToggle.style.display = isPermanentUser ? "none" : "inline-flex";
    btnEmailToggle.setAttribute("aria-expanded", String(!!syncState.emailPanelOpen));
    const eSpan = btnEmailToggle.querySelector("span");
    if (eSpan) eSpan.textContent = u?.isAnonymous ? "✉ · Collega o Accedi con Email" : "✉ · Accedi / Registrati con Email";
  }
  if (btnLogout) {
    btnLogout.style.display = isPermanentUser ? "inline-flex" : "none";
  }

  const emailPanel = document.getElementById("sync-email-panel");
  if (emailPanel) {
    emailPanel.style.display = (!isPermanentUser && syncState.emailPanelOpen) ? "block" : "none";
  }

  const tabLogin = document.getElementById("sync-tab-login");
  const tabReg = document.getElementById("sync-tab-register");
  const pwdInput = document.getElementById("sync-password-input");
  const submitBtn = document.getElementById("sync-email-submit-btn");

  const isReg = syncState.emailMode === "register";
  if (tabLogin) tabLogin.classList.toggle("is-on", !isReg);
  if (tabReg) tabReg.classList.toggle("is-on", isReg);
  if (pwdInput) pwdInput.setAttribute("autocomplete", isReg ? "new-password" : "current-password");
  if (submitBtn) {
    submitBtn.textContent = isReg
      ? (u?.isAnonymous ? "Registra e Collega Email" : "Crea Account con Email")
      : "Accedi con Email";
  }

  const projEl = document.getElementById("sync-firebase-project-id");
  if (projEl) {
    const cfg = getFirebaseConfig();
    projEl.textContent = `${cfg.projectId || "—"}${hasCustomFirebaseConfig() ? " (Personalizzato)" : ""}`;
  }

  const memEl = document.getElementById("settings-storage-size");
  if (memEl) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || "";
      const kb = (new Blob([raw]).size / 1024).toFixed(1);
      memEl.textContent = `${kb} KB`;
    } catch {
      memEl.textContent = "—";
    }
  }

  const cloudShortEl = document.getElementById("settings-cloud-short");
  if (cloudShortEl) {
    cloudShortEl.textContent = cloudShort;
    cloudShortEl.style.color = dotColor;
  }
}
