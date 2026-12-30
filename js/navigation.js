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
    <polygon points="${cx - 5.2},9 ${cx},4.2 ${cx},9" fill="url(#sm-sp-l-${uid})"/>
    <polygon points="${cx},4.2 ${cx + 5.2},9 ${cx},9" fill="url(#sm-sp-r-${uid})"/>
    <line x1="${cx}" y1="4.2" x2="${cx}" y2="9" stroke="#626a78" stroke-width="0.55" opacity="0.7"/>
  `).join("");

  const botSpikes = studsX.map(cx => `
    <polygon points="${cx - 5.2},47 ${cx},51.8 ${cx},47" fill="url(#sm-sp-bl-${uid})"/>
    <polygon points="${cx},51.8 ${cx + 5.2},47 ${cx},47" fill="url(#sm-sp-br-${uid})"/>
    <line x1="${cx}" y1="47" x2="${cx}" y2="51.8" stroke="#535a66" stroke-width="0.55" opacity="0.65"/>
  `).join("");

  const rivetX = [35, 86, 140, 194, 245];
  const rivetsTop = rivetX.map(rx => `
    <circle cx="${rx}" cy="11.9" r="1.15" fill="#08090c"/>
    <circle cx="${rx}" cy="11.7" r="0.82" fill="#464d59"/>
    <circle cx="${rx - 0.25}" cy="11.45" r="0.32" fill="#8b94a6"/>
  `).join("");

  const rivetsBot = rivetX.map(rx => `
    <circle cx="${rx}" cy="44.3" r="1.15" fill="#07080a"/>
    <circle cx="${rx}" cy="44.1" r="0.82" fill="#3a404a"/>
    <circle cx="${rx - 0.25}" cy="43.85" r="0.32" fill="#778091"/>
  `).join("");

  const rivetsSide = [21.5, 34.5].map(ry => `
    <circle cx="13.8" cy="${ry}" r="1.05" fill="#08090c"/>
    <circle cx="13.8" cy="${ry - 0.15}" r="0.72" fill="#404752"/>
    <circle cx="13.55" cy="${ry - 0.35}" r="0.28" fill="#7f8899"/>
    <circle cx="266.2" cy="${ry}" r="1.05" fill="#08090c"/>
    <circle cx="266.2" cy="${ry - 0.15}" r="0.72" fill="#383e48"/>
    <circle cx="265.95" cy="${ry - 0.35}" r="0.28" fill="#6f7887"/>
  `).join("");

  return `
  <svg class="nav-btn-svg" viewBox="0 0 280 56" preserveAspectRatio="none" aria-hidden="true">
    <defs>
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
        <stop offset="0%" stop-color="#080606"/>
        <stop offset="45%" stop-color="#150e0c"/>
        <stop offset="100%" stop-color="#0e0a09"/>
      </linearGradient>
      <linearGradient id="sm-cav-act-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#110705"/>
        <stop offset="45%" stop-color="#2b120c"/>
        <stop offset="100%" stop-color="#1c0b08"/>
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
        <stop offset="0%" stop-color="#261412"/>
        <stop offset="100%" stop-color="#0e1014"/>
      </linearGradient>
    </defs>

    <rect x="15.5" y="13.5" width="249" height="29" fill="url(#sm-cav-idle-${uid})"/>
    <ellipse cx="140" cy="28" rx="92" ry="9" fill="rgba(120, 38, 22, 0.08)"/>
    <g class="nav-cav-active">
      <rect x="15.5" y="13.5" width="249" height="29" fill="url(#sm-cav-act-${uid})"/>
      <ellipse cx="140" cy="28" rx="98" ry="11" fill="rgba(210, 74, 34, 0.24)"/>
    </g>
    <rect x="16.5" y="14.5" width="247" height="27" fill="none" stroke="#050506" stroke-width="2"/>

    ${topSpikes}
    ${botSpikes}

    <polygon points="11,9 269,9 263.5,14.5 16.5,14.5" fill="url(#sm-top-${uid})" stroke="#0b0d10" stroke-width="0.7"/>
    <polygon points="16.5,41.5 263.5,41.5 269,47 11,47" fill="url(#sm-bot-${uid})" stroke="#0b0d10" stroke-width="0.7"/>
    <polygon points="11,9 16.5,14.5 16.5,41.5 11,47" fill="url(#sm-left-${uid})" stroke="#0b0d10" stroke-width="0.7"/>
    <polygon points="269,9 263.5,14.5 263.5,41.5 269,47" fill="url(#sm-right-${uid})" stroke="#0b0d10" stroke-width="0.7"/>

    <line x1="11.5" y1="9.5" x2="268.5" y2="9.5" stroke="#6c7585" stroke-width="0.65" opacity="0.6"/>
    <line x1="16.5" y1="41.2" x2="263.5" y2="41.2" stroke="#535a68" stroke-width="0.55" opacity="0.45"/>
    <rect x="16.5" y="14.5" width="247" height="27" fill="none" stroke="rgba(95, 86, 80, 0.28)" stroke-width="0.85"/>
    <rect class="nav-rim-active" x="16.5" y="14.5" width="247" height="27" fill="none" stroke="rgba(218, 92, 46, 0.58)" stroke-width="0.9"/>

    <polygon points="4.5,3.5 14.5,9 11,9" fill="#636c7d"/>
    <polygon points="4.5,3.5 11,9 11,16.5" fill="#2c313b"/>
    <polygon points="4.5,3.5 16.5,14.5 11,9" fill="#474e5c"/>
    <polygon points="4.5,3.5 11,16.5 16.5,14.5" fill="#171a20"/>
    <line x1="4.5" y1="3.5" x2="16.5" y2="14.5" stroke="#7c8596" stroke-width="0.65" opacity="0.8"/>

    <polygon points="275.5,3.5 265.5,9 269,9" fill="#5b6373"/>
    <polygon points="275.5,3.5 269,9 269,16.5" fill="#1c2027"/>
    <polygon points="275.5,3.5 263.5,14.5 269,9" fill="#404754"/>
    <polygon points="275.5,3.5 269,16.5 263.5,14.5" fill="#121419"/>
    <line x1="275.5" y1="3.5" x2="263.5" y2="14.5" stroke="#727b8c" stroke-width="0.65" opacity="0.75"/>

    <polygon points="4.5,52.5 11,39.5 16.5,41.5" fill="#3a404c"/>
    <polygon points="4.5,52.5 16.5,41.5 11,47" fill="#252931"/>
    <polygon points="4.5,52.5 11,47 14.5,47" fill="#15181e"/>
    <line x1="4.5" y1="52.5" x2="16.5" y2="41.5" stroke="#5d6575" stroke-width="0.6" opacity="0.7"/>

    <polygon points="275.5,52.5 269,39.5 263.5,41.5" fill="#2c313b"/>
    <polygon points="275.5,52.5 263.5,41.5 269,47" fill="#1a1d24"/>
    <polygon points="275.5,52.5 269,47 265.5,47" fill="#101217"/>
    <line x1="275.5" y1="52.5" x2="263.5" y2="41.5" stroke="#555d6b" stroke-width="0.6" opacity="0.65"/>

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
