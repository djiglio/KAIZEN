/* ============================================================
 navigation.js — sidebar, cambio pagina, rank page, tab
 KAIZEN v6.37
 ============================================================ */

import { store } from "./state.js";
import { rankTitles, titleMetalColors } from "./data.js";
import { getHeroRank } from "./engine.js";
import { render } from "./render.js";

export function renderSpikedNavSVG(uid) {
  const studsX = [60, 113, 167, 220];
  const topSpikes = studsX.map(cx => `
    <polygon points="${cx - 3.2},7.5 ${cx},4.8 ${cx},7.5" fill="url(#sm-sp-l-${uid})"/>
    <polygon points="${cx},4.8 ${cx + 3.2},7.5 ${cx},7.5" fill="url(#sm-sp-r-${uid})"/>
    <line x1="${cx}" y1="4.8" x2="${cx}" y2="7.5" stroke="#626a78" stroke-width="0.45" opacity="0.65"/>
  `).join("");

  const botSpikes = studsX.map(cx => `
    <polygon points="${cx - 3.2},48.5 ${cx},51.2 ${cx},48.5" fill="url(#sm-sp-bl-${uid})"/>
    <polygon points="${cx},51.2 ${cx + 3.2},48.5 ${cx},48.5" fill="url(#sm-sp-br-${uid})"/>
    <line x1="${cx}" y1="48.5" x2="${cx}" y2="51.2" stroke="#535a66" stroke-width="0.45" opacity="0.6"/>
  `).join("");

  const rivetX = [35, 86, 140, 194, 245];
  const rivetsTop = rivetX.map(rx => `
    <circle cx="${rx}" cy="9.95" r="0.95" fill="#08090c"/>
    <circle cx="${rx}" cy="9.8" r="0.68" fill="#464d59"/>
    <circle cx="${rx - 0.2}" cy="9.6" r="0.26" fill="#8b94a6"/>
  `).join("");

  const rivetsBot = rivetX.map(rx => `
    <circle cx="${rx}" cy="46.2" r="0.95" fill="#07080a"/>
    <circle cx="${rx}" cy="46.05" r="0.68" fill="#3a404a"/>
    <circle cx="${rx - 0.2}" cy="45.85" r="0.26" fill="#778091"/>
  `).join("");

  const rivetsSide = [21.5, 34.5].map(ry => `
    <circle cx="11.4" cy="${ry}" r="0.88" fill="#08090c"/>
    <circle cx="11.4" cy="${ry - 0.12}" r="0.6" fill="#404752"/>
    <circle cx="11.2" cy="${ry - 0.3}" r="0.22" fill="#7f8899"/>
    <circle cx="268.6" cy="${ry}" r="0.88" fill="#08090c"/>
    <circle cx="268.6" cy="${ry - 0.12}" r="0.6" fill="#383e48"/>
    <circle cx="268.4" cy="${ry - 0.3}" r="0.22" fill="#6f7887"/>
  `).join("");

  return `
  <svg class="nav-btn-svg" viewBox="0 0 280 56" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id="sm-cloth-${uid}" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 1h4 M0 3h4" stroke="rgba(255,244,232,0.032)" stroke-width="0.55"/>
        <path d="M1 0v4 M3 0v4" stroke="rgba(0,0,0,0.28)" stroke-width="0.55"/>
        <path d="M0 0L4 4 M4 0L0 4" stroke="rgba(255,235,215,0.018)" stroke-width="0.4"/>
      </pattern>
      <radialGradient id="sm-halo-idle-${uid}" cx="50%" cy="50%" rx="68%" ry="88%" fx="50%" fy="50%">
        <stop offset="0%" stop-color="#7a3220" stop-opacity="0.11"/>
        <stop offset="40%" stop-color="#451c14" stop-opacity="0.05"/>
        <stop offset="78%" stop-color="#1b0d0b" stop-opacity="0.015"/>
        <stop offset="100%" stop-color="#090707" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="sm-halo-act-${uid}" cx="50%" cy="50%" rx="68%" ry="88%" fx="50%" fy="50%">
        <stop offset="0%" stop-color="#c94b22" stop-opacity="0.34"/>
        <stop offset="28%" stop-color="#9e3518" stop-opacity="0.22"/>
        <stop offset="58%" stop-color="#5c1d0e" stop-opacity="0.10"/>
        <stop offset="82%" stop-color="#2a0d08" stop-opacity="0.03"/>
        <stop offset="100%" stop-color="#0b0807" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="sm-vig-v-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.58"/>
        <stop offset="22%" stop-color="#000000" stop-opacity="0"/>
        <stop offset="78%" stop-color="#000000" stop-opacity="0"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.52"/>
      </linearGradient>
      <linearGradient id="sm-top-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4e5563"/>
        <stop offset="48%" stop-color="#2c313b"/>
        <stop offset="100%" stop-color="#15181e"/>
      </linearGradient>
      <linearGradient id="sm-bot-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#181b21"/>
        <stop offset="55%" stop-color="#292e37"/>
        <stop offset="100%" stop-color="#111318"/>
      </linearGradient>
      <linearGradient id="sm-left-${uid}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#464d59"/>
        <stop offset="50%" stop-color="#252931"/>
        <stop offset="100%" stop-color="#13161b"/>
      </linearGradient>
      <linearGradient id="sm-right-${uid}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#14171c"/>
        <stop offset="50%" stop-color="#242830"/>
        <stop offset="100%" stop-color="#3c424d"/>
      </linearGradient>
      <linearGradient id="sm-cav-idle-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#090707"/>
        <stop offset="50%" stop-color="#100c0b"/>
        <stop offset="100%" stop-color="#080606"/>
      </linearGradient>
      <linearGradient id="sm-cav-act-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#120907"/>
        <stop offset="50%" stop-color="#1b0d0a"/>
        <stop offset="100%" stop-color="#0f0706"/>
      </linearGradient>
      <linearGradient id="sm-sp-l-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#606878"/>
        <stop offset="100%" stop-color="#2c313b"/>
      </linearGradient>
      <linearGradient id="sm-sp-r-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#242830"/>
        <stop offset="100%" stop-color="#101217"/>
      </linearGradient>
      <linearGradient id="sm-sp-bl-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#353b47"/>
        <stop offset="100%" stop-color="#1c2027"/>
      </linearGradient>
      <linearGradient id="sm-sp-br-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#221210"/>
        <stop offset="100%" stop-color="#0e1014"/>
      </linearGradient>
    </defs>

    <rect x="13" y="11.5" width="254" height="33" fill="url(#sm-cav-idle-${uid})"/>
    <rect x="13" y="11.5" width="254" height="33" fill="url(#sm-halo-idle-${uid})"/>
    <g class="nav-cav-active">
      <rect x="13" y="11.5" width="254" height="33" fill="url(#sm-cav-act-${uid})"/>
      <rect x="13" y="11.5" width="254" height="33" fill="url(#sm-halo-act-${uid})"/>
    </g>
    <rect x="13" y="11.5" width="254" height="33" fill="url(#sm-cloth-${uid})"/>
    <rect x="13" y="11.5" width="254" height="33" fill="url(#sm-vig-v-${uid})"/>

    ${topSpikes}
    ${botSpikes}

    <polygon points="9,7.5 271,7.5 266.2,12.3 13.8,12.3" fill="url(#sm-top-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="13.8,43.7 266.2,43.7 271,48.5 9,48.5" fill="url(#sm-bot-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="9,7.5 13.8,12.3 13.8,43.7 9,48.5" fill="url(#sm-left-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="271,7.5 266.2,12.3 266.2,43.7 271,48.5" fill="url(#sm-right-${uid})" stroke="#0b0d10" stroke-width="0.65"/>

    <line x1="9.5" y1="8" x2="270.5" y2="8" stroke="#6c7585" stroke-width="0.6" opacity="0.58"/>
    <line x1="13.8" y1="43.4" x2="266.2" y2="43.4" stroke="#535a68" stroke-width="0.5" opacity="0.42"/>
    <rect x="13.8" y="12.3" width="252.4" height="31.4" fill="none" stroke="rgba(95, 86, 80, 0.25)" stroke-width="0.8"/>
    <rect class="nav-rim-active" x="13.8" y="12.3" width="252.4" height="31.4" fill="none" stroke="rgba(218, 96, 48, 0.48)" stroke-width="0.85"/>

    <polygon points="5.5,4.2 12,7.5 9,7.5" fill="#636c7d"/>
    <polygon points="5.5,4.2 9,7.5 9,12.5" fill="#2c313b"/>
    <polygon points="5.5,4.2 13.8,12.3 9,7.5" fill="#474e5c"/>
    <polygon points="5.5,4.2 9,12.5 13.8,12.3" fill="#171a20"/>
    <line x1="5.5" y1="4.2" x2="13.8" y2="12.3" stroke="#7c8596" stroke-width="0.55" opacity="0.78"/>

    <polygon points="274.5,4.2 268,7.5 271,7.5" fill="#5b6373"/>
    <polygon points="274.5,4.2 271,7.5 271,12.5" fill="#1c2027"/>
    <polygon points="274.5,4.2 266.2,12.3 271,7.5" fill="#404754"/>
    <polygon points="274.5,4.2 271,12.5 266.2,12.3" fill="#121419"/>
    <line x1="274.5" y1="4.2" x2="266.2" y2="12.3" stroke="#727b8c" stroke-width="0.55" opacity="0.72"/>

    <polygon points="5.5,51.8 9,43.5 13.8,43.7" fill="#3a404c"/>
    <polygon points="5.5,51.8 13.8,43.7 9,48.5" fill="#252931"/>
    <polygon points="5.5,51.8 9,48.5 12,48.5" fill="#15181e"/>
    <line x1="5.5" y1="51.8" x2="13.8" y2="43.7" stroke="#5d6575" stroke-width="0.5" opacity="0.68"/>

    <polygon points="274.5,51.8 271,43.5 266.2,43.7" fill="#2c313b"/>
    <polygon points="274.5,51.8 266.2,43.7 271,48.5" fill="#1a1d24"/>
    <polygon points="274.5,51.8 271,48.5 268,48.5" fill="#101217"/>
    <line x1="274.5" y1="51.8" x2="266.2" y2="43.7" stroke="#555d6b" stroke-width="0.5" opacity="0.62"/>

    ${rivetsTop}
    ${rivetsBot}
    ${rivetsSide}
  </svg>`;
}

export function initSidebarFrames() {
  document.querySelectorAll("#sidebar .nav-btn").forEach((btn, idx) => {
    if (btn.querySelector(".nav-btn-svg")) return;
    const label = btn.textContent.trim();
    btn.innerHTML = `${renderSpikedNavSVG("nav-" + idx)}<span class="nav-btn-label">${label}</span>`;
  });
}

export function toggleSidebar() {
 const isOpen = document.getElementById("sidebar").classList.toggle("open");
 document.getElementById("sidebar-overlay").style.display = isOpen ? "block" : "none";
}

export function showPage(id, el) {
  document.querySelectorAll(".page, #p-ranks")
    .forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-btn")
    .forEach(n => n.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  if (el) el.classList.add("active");
  const sidebar = document.getElementById("sidebar");
  if (sidebar?.classList.contains("open")) toggleSidebar();
  try { render(); } catch (e) { console.error("render error in showPage:", e); }
  try {
    window.scrollTo({ top: 0, behavior: "instant" });
  } catch {
    window.scrollTo(0, 0);
  }
}

export function showRankPage() {
 const rank = getHeroRank();
 let currentTitleIdx = 0;
 rankTitles.forEach((rt, i) => { if (rank >= rt.r) currentTitleIdx = i; });

 const listEl = document.getElementById("rank-list");
 if (!listEl) return;

 const cardsHTML = rankTitles.map((rt, i) => {
   const isPast = i < currentTitleIdx;
   const isCurrent = i === currentTitleIdx;
   const isConquered = i <= currentTitleIdx;
   const metalCol = titleMetalColors[rt.t] || "var(--gold)";
   const acc = isCurrent ? "var(--gold-light)" : isPast ? "#4ecca3" : "rgba(255,255,255,0.12)";
   const chipCls = isCurrent ? "mk-chip--gold" : isPast ? "mk-chip--ok" : "";
   const statusTxt = isCurrent ? "✦ Titolo Attuale" : isPast ? "Conquistato" : "Da Conquistare";

   return `
   <div class="mk-tile rank-entry ${isCurrent ? "is-active rank-current" : isPast ? "rank-past" : "is-off rank-future"}"
        style="--acc:${acc};padding-bottom:12px;cursor:${isConquered ? "pointer" : "default"};"
        ${isConquered ? `onclick="window.__kaizen.showRankDetail('${rt.t}')"` : ""}>
     <div class="mk-tile-cap">Soglia · Rango ${rt.r}</div>
     <div class="mk-tile-name" style="font-size:13px;color:${isCurrent ? "var(--gold-light)" : isPast ? metalCol : "#6f6656"};min-height:1.8em;">
       ${rt.t}
     </div>
     <div class="mk-chip ${chipCls}" style="margin-bottom:0;">${statusTxt}</div>
     ${isConquered ? `<div class="mk-tile-desc" style="margin-top:4px;margin-bottom:0;">tocca per consultare</div>` : ""}
   </div>`;
 }).join("");

 listEl.innerHTML = `<div class="mk"><div class="mk-grid">${cardsHTML}</div></div>`;

 document.querySelectorAll(".page, #p-ranks")
 .forEach(p => p.classList.remove("active"));
 document.querySelectorAll(".nav-btn")
 .forEach(n => n.classList.remove("active"));
 document.getElementById("p-ranks").classList.add("active");
 window.scrollTo({ top:0, behavior:"instant" });

 setTimeout(() => {
 const entries = listEl.querySelectorAll(".rank-entry");
 if (entries[currentTitleIdx]) {
 entries[currentTitleIdx].scrollIntoView({ behavior:"smooth", block:"center" });
 }
 }, 120);
}

export function switchTab(panelId, btn) {
 document.querySelectorAll(".tab-panel")
 .forEach(p => p.classList.remove("active"));
 document.querySelectorAll(".tab-btn")
 .forEach(b => b.classList.remove("active"));
 const panel = document.getElementById(panelId);
 if (panel) panel.classList.add("active");
 if (btn) btn.classList.add("active");
}
