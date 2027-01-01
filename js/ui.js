/* ============================================================
 ui.js — utilità UI: toast, timer, particelle, formatDate
 KAIZEN v6.0
 ============================================================ */

export const COIN = `<span class="mk-coin"></span>`;

export function renderDragonVitalsBar(w, heroS, { discountPct = 0 } = {}) {
  const pvCur = Math.floor(w.pvAttuali || 0);
  const pvMax = Math.max(1, heroS.pvMax || 1);
  const paCur = Math.floor(w.paAttuali || 0);
  const paMax = Math.max(1, heroS.paMax || 1);
  const pvPct = Math.max(0, Math.min(100, (w.pvAttuali / pvMax) * 100));
  const paPct = Math.max(0, Math.min(100, (w.paAttuali / paMax) * 100));
  const pvFull = pvCur >= pvMax || pvPct >= 99.5;
  const paFull = paCur >= paMax || paPct >= 99.5;
  const pvCls = pvFull ? " is-full" : pvPct <= 0.1 ? " is-empty" : "";
  const paCls = paFull ? " is-full" : paPct <= 0.1 ? " is-empty" : "";
  const goldTxt = Math.floor(w.denari || 0).toLocaleString("it-IT");
  const discVal = Math.round(discountPct * 100) / 100;
  const discHtml = discountPct > 0
    ? `<div class="wv-disc-note">sconto ${discVal}%</div>`
    : "";

  return `
  <div class="wv-hud">
    <div class="wv-bar-wrap">
      <div class="wv-flat-num wv-flat-num--pv">
        <span class="wv-stat-tag wv-stat-tag--pv">PV</span>
        <span class="wv-stat-val">${pvCur}<small>/${pvMax}</small></span>
      </div>
      <div class="wv-flat-num wv-flat-num--pa">
        <span class="wv-stat-val">${paCur}<small>/${paMax}</small></span>
        <span class="wv-stat-tag wv-stat-tag--pa">PA</span>
      </div>
      <div class="wv-track wv-track--pv">
        <div class="wv-fill wv-fill--pv${pvCls}" style="width:${pvPct.toFixed(1)}%"><span class="wv-body"></span><span class="wv-tip"></span></div>
      </div>
      <div class="wv-track wv-track--pa">
        <div class="wv-fill wv-fill--pa${paCls}" style="width:${paPct.toFixed(1)}%"><span class="wv-body"></span><span class="wv-tip"></span></div>
      </div>
      <div class="wv-orb wv-orb--pv${pvFull ? " is-full" : ""}" aria-hidden="true"></div>
      <div class="wv-orb wv-orb--pa${paFull ? " is-full" : ""}" aria-hidden="true"></div>
      <div class="wv-coin-well" aria-hidden="true">
        <img src="img/coin.png" alt=""/>
      </div>
      <img class="wv-frame-img" src="img/dragon_vitals_bar.png?v=7.81" alt="" aria-hidden="true"/>
    </div>
    <div class="wv-gold-readout">${goldTxt}</div>
    ${discHtml}
  </div>`;
}

export function formatCoinHTML(str) {
 if (!str) return "";
 return String(str)
   .replace(/🪙\s*(?:denari|den)\b/gi, COIN)
   .replace(/(?:denari|den)\s*🪙/gi, COIN)
   .replace(/🪙/g, COIN)
   .replace(/<span class="mk-coin"><\/span>\s*(?:denari|den)\b/gi, COIN)
   .replace(/(?:denari|den)\s*<span class="mk-coin"><\/span>/gi, COIN)
   .replace(/(\d[\d.,]*)\s*(?:denari|den)\b/gi, `$1 ${COIN}`)
   .replace(/\bdenari\b/gi, COIN)
   .replace(/(<span class="mk-coin"><\/span>\s*){2,}/g, `${COIN} `);
}

export function showToast(msg) {
 const t = document.getElementById("toast");
 if (!t) return;
 t.innerHTML = `<span class="toast-text">${formatCoinHTML(msg)}</span>`;
 t.classList.add("show");
 clearTimeout(t._timer);
 t._timer = setTimeout(() => t.classList.remove("show"), 2800);
}

export function formatDate(ts) {
 const d = new Date(ts);
 return (
 `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")} ` +
 `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`
 );
}

export function formatDateFull(ts) {
 const d = new Date(ts);
 return d.toLocaleString("it-IT", {
 day:"2-digit", month:"2-digit", year:"numeric",
 hour:"2-digit", minute:"2-digit"
 });
}

export function updateTimer() {
 const now = new Date();
 const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
 const diff = tomorrow - now;
 const el = document.getElementById("timer");
 if (el) {
 el.innerText =
 `${String(Math.floor(diff / 3600000)).padStart(2,"0")}:` +
 `${String(Math.floor((diff % 3600000) / 60000)).padStart(2,"0")}:` +
 `${String(Math.floor((diff % 60000) / 1000)).padStart(2,"0")}`;
 }
 if (diff <= 1000) location.reload();
}

export function createParticles() {
 const container = document.getElementById("particles");
 if (!container) return;
 for (let i = 0; i < 20; i++) {
 const p = document.createElement("div");
 p.className = "particle";
 p.style.left = Math.random() * 100 + "%";
 p.style.animationDuration = 15 + Math.random() * 25 + "s";
 p.style.animationDelay = Math.random() * 20 + "s";
 p.style.width = p.style.height = 1 + Math.random() * 2 + "px";
 container.appendChild(p);
 }
}

function populateSparkLayer(container, count) {
 if (!container || container.childElementCount > 0) return;
 for (let i = 0; i < count; i++) {
  const s = document.createElement("div");
  s.className = i % 2 === 1 ? "hero-spark hero-spark--alt" : "hero-spark";
  s.style.left = (4 + Math.random() * 92).toFixed(2) + "%";
  s.style.setProperty("--spark-size", (2.2 + Math.random() * 3.0).toFixed(2) + "px");
  // Rallentate del 30% rispetto a 4.4–10.0s (velocità 0.7x -> durata / 0.7)
  s.style.setProperty("--spark-dur", ((4.4 + Math.random() * 5.6) / 0.7).toFixed(2) + "s");
  s.style.setProperty("--spark-delay", (-Math.random() * (10 / 0.7)).toFixed(2) + "s");
  s.style.setProperty("--drift", ((Math.random() - 0.5) * 36).toFixed(1) + "px");
  s.style.setProperty("--spark-alpha", (0.65 + Math.random() * 0.35).toFixed(2));
  s.style.setProperty("--spark-rest-y", (12 + Math.random() * 76).toFixed(1) + "%");
  container.appendChild(s);
 }
}

function ensureSmokeLayer(stageEl) {
 if (!stageEl) return;
 if (!stageEl.querySelector(".hero-smoke:not(.hero-smoke--front)")) {
  const backSmoke = document.createElement("div");
  backSmoke.className = "hero-smoke";
  backSmoke.setAttribute("aria-hidden", "true");
  backSmoke.innerHTML =
   '<div class="hero-smoke-wisp hero-smoke-wisp--1"></div>' +
   '<div class="hero-smoke-wisp hero-smoke-wisp--2"></div>' +
   '<div class="hero-smoke-wisp hero-smoke-wisp--3"></div>' +
   '<div class="hero-smoke-wisp hero-smoke-wisp--4"></div>';
  stageEl.prepend(backSmoke);
 }
 if (!stageEl.querySelector(".hero-smoke--front")) {
  const frontSmoke = document.createElement("div");
  frontSmoke.className = "hero-smoke hero-smoke--front";
  frontSmoke.setAttribute("aria-hidden", "true");
  frontSmoke.innerHTML =
   '<div class="hero-smoke-wisp hero-smoke-wisp--f1"></div>' +
   '<div class="hero-smoke-wisp hero-smoke-wisp--f2"></div>' +
   '<div class="hero-smoke-wisp hero-smoke-wisp--f3"></div>';
  stageEl.appendChild(frontSmoke);
 }
}

/**
 * Inizializza il fumo di fondo, le scintille (16 dietro, 12 davanti) e i colori su uno stage avatar.
 * @param {HTMLElement|null} stageEl
 * @param {string|[string, string]} [sparkColor]
 */
export function setupHeroSparkStage(stageEl, sparkColor) {
 if (!stageEl) return;
 ensureSmokeLayer(stageEl);
 const primary = Array.isArray(sparkColor) ? sparkColor[0] : sparkColor;
 const secondary = Array.isArray(sparkColor) ? (sparkColor[1] || sparkColor[0]) : sparkColor;
 if (primary) {
  stageEl.style.setProperty("--spark-color", primary);
  stageEl.style.setProperty("--spark-glow", `${primary}88`);
 }
 if (secondary) {
  stageEl.style.setProperty("--spark-color-alt", secondary);
  stageEl.style.setProperty("--spark-glow-alt", `${secondary}88`);
 }
 const backLayer = stageEl.querySelector('[data-spark-layer="back"]') || stageEl.querySelector("#hero-sparks");
 const frontLayer = stageEl.querySelector('[data-spark-layer="front"]') || stageEl.querySelector("#hero-sparks-front");
 populateSparkLayer(backLayer, 16);
 populateSparkLayer(frontLayer, 12);
}

export function ensureHeroSparks() {
 setupHeroSparkStage(document.getElementById("hero-avatar-stage"));
}

/** Mostra/nasconde una modal generica */
export function openModal(id) {
 const el = document.getElementById(id);
 if (el) el.classList.add("show");
}
export function closeModal(id) {
 const el = document.getElementById(id);
 if (el) el.classList.remove("show");
}
