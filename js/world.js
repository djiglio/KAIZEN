/* ============================================================
 world.js — Mondo Esterno v6.71
 PV/PA, regen, combattimento con schivate e critici,
 fuga basata su furtività, bottini, nemici umanoidi con equip a 6 slot
 ============================================================ */

import { store, save, saveLocalOnly, unlockDiscoveredEquipment, getHeroName } from "./state.js";
import { HABITS, BESTIARY, TREASURES, RELICS,
         EQUIPMENT_POOL, AREA_LOOT_POOL, MATERIALS, getCoatingWearReduction,
         WORLD_AREAS, AREA_QUESTS, EMPIREO_GODS, EMPIREO_LOOT,
         getEnemiesForArea } from "./data.js";
import { showToast, formatDate } from "./ui.js";
import { getHeroStats, addHistory,
         updateWorldQuests,
         checkAllWorldComplete,
         updateAreaQuests,
         beginMissionTrophyCapture,
         endMissionTrophyCapture,
         getHeroRank, getRankTitle } from "./engine.js";
import { enemyImgHTML, enemyImgSmall,
 heroAvatarSmall, heroAvatarHTML, equipImgHTML, treasureImgHTML, trophyImgHTML, resolveImgs } from "./img.js";
import { createCombatNarrator } from "./combatText.js";

/* ── Utility ── */
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const COIN = '<span class="mk-coin"></span>';

/* ── Regen PV ── */
export function regenPV() {
  const w = store.state.world;
  const { pvMax } = getHeroStats();
  const now = Date.now();
  if (w.pvAttuali >= pvMax) {
    const shouldSave = w.pvAttuali !== pvMax || !w.ultimaSessionePV || (now - w.ultimaSessionePV > 30000);
    w.pvAttuali = pvMax;
    w.ultimaSessionePV = now;
    if (shouldSave) saveLocalOnly();
    return;
  }
  let changed = false;
  if (w.ultimaSessionePV) {
    const { guarigione } = getHeroStats();
    const boosted = w.regenBoostExpiry && now < w.regenBoostExpiry;
    const minsPerPV = boosted ? Math.max(0.5, guarigione / 2) : guarigione;
    const mins = (now - w.ultimaSessionePV) / 60000;
    const gained = Math.floor(mins / minsPerPV);
    if (gained > 0) {
      w.pvAttuali = Math.min(pvMax, w.pvAttuali + gained);
      w.ultimaSessionePV = w.pvAttuali >= pvMax ? now : (w.ultimaSessionePV + gained * minsPerPV * 60000);
      changed = true;
    }
  } else {
    w.ultimaSessionePV = now;
    changed = true;
  }
  w.pvAttuali = Math.min(pvMax, Math.max(0, w.pvAttuali));
  if (changed) save();
  else saveLocalOnly();
}

/* ── Regen PA ── */
export function regenPA() {
  const w = store.state.world;
  const { paMax, pianificazione } = getHeroStats();
  const now = Date.now();
  if (w.paAttuali >= paMax) {
    const shouldSave = w.paAttuali !== paMax || !w.ultimaSessionePA || (now - w.ultimaSessionePA > 30000);
    w.paAttuali = paMax;
    w.ultimaSessionePA = now;
    if (shouldSave) saveLocalOnly();
    return;
  }
  let changed = false;
  if (w.ultimaSessionePA) {
    const boosted = w.paRegenBoostExpiry && now < w.paRegenBoostExpiry;
    const minsPerPA = boosted ? Math.max(0.5, pianificazione / 2) : pianificazione;
    const mins = (now - w.ultimaSessionePA) / 60000;
    const gained = Math.floor(mins / minsPerPA);
    if (gained > 0) {
      w.paAttuali = Math.min(paMax, w.paAttuali + gained);
      w.ultimaSessionePA = w.paAttuali >= paMax ? now : (w.ultimaSessionePA + gained * minsPerPA * 60000);
      changed = true;
    }
  } else {
    w.ultimaSessionePA = now;
    changed = true;
  }
  w.paAttuali = Math.min(paMax, Math.max(0, w.paAttuali));
  if (changed) save();
  else saveLocalOnly();
}

export function getMinsPerPV() {
 const { guarigione } = getHeroStats();
 const w = store.state.world;
 const boosted = w.regenBoostExpiry && Date.now() < w.regenBoostExpiry;
 return boosted ? Math.max(0.5, guarigione / 2) : guarigione;
}

export function getMinsPerPA() {
 const { pianificazione } = getHeroStats();
 const w = store.state.world;
 const boosted = w.paRegenBoostExpiry && Date.now() < w.paRegenBoostExpiry;
 return boosted ? Math.max(0.5, pianificazione / 2) : pianificazione;
}

export const AREA_EQUIP_TIERS = {
  foresta:    [1],
  miniere:    [2, 3],
  isole:      [4],
  montagne:   [5, 6],
  deserto:    [7, 8],
  oltretomba: [9],
  empireo:    [10],
};

/* ── Genera equip casuale per nemici umanoidi (strettamente tematico per zona) ── */
export function generateEnemyEquip(enemy, areaId = null) {
  if (!enemy?.human) return null;
  const lvl = enemy.lvl || 1;
  const resolvedArea = areaId || store.state.world.worldProgress?.areaCorrente || "foresta";
  const allowedTiers = AREA_EQUIP_TIERS[resolvedArea] || [1];

  // Tutte le probabilità aumentate del 10%
  // Probabilità base di equipaggiare: aumento di +10% flat (+0.10, da 0.45-0.92 a 0.55-1.0)
  const prob = Math.min(1.0, 0.55 + (lvl / 150) * 0.45);
  if (Math.random() > prob) return null;

  // Numero di pezzi equipaggiati: probabilità di pezzi multipli aumentata del 10%
  let maxPieces = 1;
  let multiPieceChance = 0.10; // +10% anche a livelli bassi (1-34) dove prima era 0%
  if (lvl >= 105) {
    maxPieces = 4;
    multiPieceChance = 0.85; // prima ~75% -> ora 85% (+10%)
  } else if (lvl >= 70) {
    maxPieces = 3;
    multiPieceChance = 0.77; // prima ~67% -> ora 77% (+10%)
  } else if (lvl >= 35) {
    maxPieces = 2;
    multiPieceChance = 0.60; // prima 50% -> ora 60% (+10%)
  } else {
    maxPieces = 2;
    multiPieceChance = 0.10; // prima 0% -> ora 10% (+10%)
  }

  let numPieces = 1;
  if (maxPieces > 1 && Math.random() < multiPieceChance) {
    numPieces = rnd(2, maxPieces);
  }

  const slots = ["testa", "torace", "braccia", "mano_dx", "mano_sx", "gambe"]
    .sort(() => Math.random() - 0.5)
    .slice(0, numPieces);

  // Tier strettamente vincolato alla regione corrente (la fortuna influenza solo la rarità, mai il tier/zona)
  const areaCfg = WORLD_AREAS.find(a => a.id === resolvedArea);
  let eqTier = allowedTiers[0];
  if (allowedTiers.length > 1 && areaCfg) {
    const midLvl = (areaCfg.lvlMin + areaCfg.lvlMax) / 2;
    eqTier = lvl > midLvl ? allowedTiers[1] : allowedTiers[0];
  }

  // Rarità proporzionale al livello del nemico (con concreta possibilità di pezzi leggendari anche a basso livello):
  // A Lvl 1: 20% leggendario, 30% magico, 50% comune (rende i pezzi leggendari di Grado I-II trovabili in avvio)
  // A Lvl 150: 55% leggendario, 35% magico, 10% comune (+ eventuale bonus Fortuna dell'eroe)
  const heroFortuna = (typeof getHeroStats === "function" ? getHeroStats()?.fortuna || 0 : 0);
  const fortunaBonus = Math.min(0.08, heroFortuna * 0.002);

  const pLeg = Math.min(0.60, 0.20 + ((lvl - 1) / 150) * 0.35 + fortunaBonus);
  const pMag = Math.min(0.40, 0.30 + ((lvl - 1) / 150) * 0.05);

  const equip = {};
  for (const slot of slots) {
    // Rimane categoricamente dentro allowedTiers della regione corrente
    let selectedTier = eqTier;
    if (allowedTiers.length > 1 && Math.random() < 0.20) {
      selectedTier = eqTier === allowedTiers[1] ? allowedTiers[0] : allowedTiers[1];
    }

    let basePool = EQUIPMENT_POOL.filter(e => {
      if (e.tier !== selectedTier) return false;
      if (slot === "mano_sx") {
        return e.slot === "mano_sx" || (e.slot === "mano_dx" && e.handType === "1h");
      }
      return e.slot === slot;
    });

    if (!basePool.length) {
      basePool = EQUIPMENT_POOL.filter(e => {
        if (!allowedTiers.includes(e.tier)) return false;
        if (slot === "mano_sx") {
          return e.slot === "mano_sx" || (e.slot === "mano_dx" && e.handType === "1h");
        }
        return e.slot === slot;
      });
    }
    if (!basePool.length) continue;

    // Estrazione rarità proporzionale al livello del nemico
    const rRoll = Math.random();
    let targetRarity = "comune";
    if (rRoll < pLeg) {
      targetRarity = "leggendario";
    } else if (rRoll < pLeg + pMag) {
      targetRarity = "magico";
    } else {
      targetRarity = "comune";
    }

    const rarityPool = basePool.filter(e => e.rarita === targetRarity);
    const chosenPool = rarityPool.length > 0 ? rarityPool : basePool;
    equip[slot] = chosenPool[rnd(0, chosenPool.length - 1)];
  }

  // Se il nemico impugna un'arma a 2 mani in mano_dx, non può usare mano_sx
  if (equip.mano_dx && equip.mano_dx.handType === "2h") {
    delete equip.mano_sx;
  }

  return Object.keys(equip).length ? equip : null;
}

/* ── Statistiche nemico con equip (inclusi bonus e malus) ── */
function getEnemyStats(enemy, equip) {
  let bonusAtk = 0, bonusDef = 0, bonusVel = 0, bonusDes = 0, bonusCrit = 0;
  if (equip) {
    for (const piece of Object.values(equip)) {
      if (piece.bonus.attacco)   bonusAtk  += piece.bonus.attacco;
      if (piece.bonus.difesa)    bonusDef  += piece.bonus.difesa;
      if (piece.bonus.velocita)  bonusVel  += piece.bonus.velocita;
      if (piece.bonus.destrezza) bonusDes  += piece.bonus.destrezza;
      if (piece.bonus.critico)   bonusCrit += piece.bonus.critico;
    }
  }
  return {
    forza: Math.max(1, enemy.forza + bonusAtk),
    velocita: Math.max(1, enemy.velocita + bonusVel),
    destrezza: Math.max(0, Math.min(75, enemy.destrezza + bonusDes)),
    critico: Math.max(0, Math.min(80, enemy.critico + bonusCrit)),
    costituzione: enemy.costituzione,
    bonusDef: Math.max(0, bonusDef),
    bonusAtk,
  };
}

/* ══════════════════════════════════════════════════════════
 SIMULAZIONE COMBATTIMENTO v6.0
 - Iniziativa probabilistica per turno
 - Schivate basate su destrezza
 - Colpi critici basati su critico
 - Turno doppio per il più veloce
══════════════════════════════════════════════════════════ */
const resolveStrike = (atk, critRate, def, targetHP) => {
  const isCrit = Math.random() * 100 < critRate;
  const rawDmg = rnd(Math.max(1, Math.floor(atk * 0.6)), atk);
  const computedDmg = Math.max(1, isCrit ? rawDmg * 2 : rawDmg - def);
  const dmg = Math.min(Math.max(0, targetHP), computedDmg);
  const deflected = isCrit ? 0 : Math.max(0, rawDmg - computedDmg);
  return { dmg, isCrit, deflected };
};

export function simulateCombat(enemy, enemyEquip) {
 const heroS = getHeroStats();
 const eneS = getEnemyStats(enemy, enemyEquip);
 const w = store.state.world;

 let heroHP = Math.min(w.pvAttuali, heroS.pvMax);
 let enemyHP = eneS.costituzione;
 const turns = [];
 const heroHPMax = heroS.pvMax;
 const enemyHPMax = eneS.costituzione;

 const pushStrike = (who, isDouble = false) => {
  if (who === "hero") {
   const { dmg, isCrit, deflected } = resolveStrike(heroS.forza, heroS.critico, eneS.bonusDef, enemyHP);
   enemyHP = Math.max(0, enemyHP - dmg);
   const turn = { who: "hero", dmg, isCrit, deflected, heroHP, enemyHP, heroHPMax, enemyHPMax };
   if (isDouble) turn.isDouble = true;
   turns.push(turn);
  } else {
   const { dmg, isCrit, deflected } = resolveStrike(eneS.forza, eneS.critico, heroS.bonusDifesa, heroHP);
   heroHP = Math.max(0, heroHP - dmg);
   const turn = { who: "enemy", dmg, isCrit, deflected, heroHP, enemyHP, heroHPMax, enemyHPMax };
   if (isDouble) turn.isDouble = true;
   turns.push(turn);
  }
 };

 // Probabilità turno hero
 const totalI = heroS.velocita + eneS.velocita;
 const pHero = heroS.velocita / totalI;

 // Turno doppio
 const iniGap = Math.abs(heroS.velocita - eneS.velocita) /
 Math.max(heroS.velocita, eneS.velocita);
 const pDouble = iniGap > 0.25 ? Math.min(0.45, iniGap * 0.6) : 0;
 const fasterIs = heroS.velocita >= eneS.velocita ? "hero" : "enemy";
 const MAX_TURNS = 80;

 while (heroHP > 0 && enemyHP > 0 && turns.length < MAX_TURNS) {
 const attacker = Math.random() < pHero ? "hero" : "enemy";

 if (attacker === "hero") {
 // Nemico schiva?
 const dodged = Math.random() * 100 < eneS.destrezza;
 if (dodged) {
 turns.push({ who:"hero", dodged:true, heroHP, enemyHP, heroHPMax, enemyHPMax });
 } else {
 pushStrike("hero", false);
 }
 } else {
 // Hero schiva?
 const dodged = Math.random() * 100 < heroS.destrezza;
 if (dodged) {
 turns.push({ who:"enemy", dodged:true, heroHP, enemyHP, heroHPMax, enemyHPMax });
 } else {
 pushStrike("enemy", false);
 }
 }
 if (heroHP <= 0 || enemyHP <= 0) break;

 // Turno doppio (solo se chi ha appena attaccato è il più veloce)
 if (pDouble > 0 && attacker === fasterIs && Math.random() < pDouble) {
 pushStrike(fasterIs, true);
 if (heroHP <= 0 || enemyHP <= 0) break;
 }
 }

 return {
 victory: enemyHP <= 0,
 turns,
 heroHPFinal: Math.max(0, heroHP),
 heroStats: heroS,
 eneStats: eneS,
 pHero: Math.round(pHero * 100),
 };
}

/* ══════════════════════════════════════════════════════════
 MODAL PRE-COMBATTIMENTO (mostra nemico + opzione fuga)
══════════════════════════════════════════════════════════ */
export function showPreCombat(enemy, enemyEquip, onFight, onFlee) {
 const overlay = document.getElementById("combat-overlay");
 const inner = document.getElementById("combat-inner");
 overlay.classList.add("show");
 document.body.style.overflow = "hidden";

 const eneS = getEnemyStats(enemy, enemyEquip);
 const heroS = getHeroStats();
 const heroTitle = getRankTitle(getHeroRank());
 const fleeChance = Math.min(85, heroS.furtivita);

 let equipStr = "";
 if (enemyEquip) {
 const pcs = Object.values(enemyEquip).map(p => p.name).join(", ");
 equipStr = `<div class="combat-enemy-equip">Equipaggiamento: ${pcs}</div>`;
 }

 inner.innerHTML = `
 <div class="combat-pre-wrap">
 <div class="combat-header">${enemy.name}</div>
 <div class="combat-sub">${enemy.trait || ""}</div>

 <!-- Immagine nemico -->
 <div class="combat-pre-portrait">
 ${enemyImgHTML(enemy, '100%', '100%')}
 </div>

 <!-- Statistiche nemico -->
 <div class="detail-stat-grid" style="margin:6px 0 8px">
 <div class="detail-stat-box">
 <div class="detail-stat-val" style="color:var(--stone-text)">${eneS.forza}</div>
 <div class="detail-stat-lbl">FORZA</div>
 </div>
 <div class="detail-stat-box">
 <div class="detail-stat-val" style="color:var(--stone-text)">${eneS.velocita}</div>
 <div class="detail-stat-lbl">VELOCITÀ</div>
 </div>
 <div class="detail-stat-box">
 <div class="detail-stat-val" style="color:var(--stone-text)">${eneS.destrezza}%</div>
 <div class="detail-stat-lbl">DESTREZZA</div>
 </div>
 <div class="detail-stat-box">
 <div class="detail-stat-val" style="color:var(--stone-text)">${eneS.critico}%</div>
 <div class="detail-stat-lbl">CRITICO</div>
 </div>
 <div class="detail-stat-box" style="grid-column:1/-1">
 <div class="detail-stat-val" style="color:var(--danger)">${eneS.costituzione}</div>
 <div class="detail-stat-lbl">PUNTI VITA</div>
 </div>
 </div>

 ${equipStr}

 <div class="flee-panel">
 <div class="flee-title">Incontro ostile</div>
 <div class="flee-text">
 Furtività: <strong style="color:var(--primary)">${heroS.furtivita}%</strong> probabilità di fuga riuscita.<br>
 Sconfiggendo il nemico otterrai bottino e ${COIN}.
 </div>
 <div class="flee-btns">
 <button class="flee-btn flee" id="btn-flee">FUGGI (${fleeChance}%)</button>
 <button class="flee-btn fight" id="btn-fight">COMBATTI</button>
 </div>
 </div>
 </div>
 `;
 resolveImgs(inner);

 inner.querySelector("#btn-fight").onclick = () => { inner.innerHTML = ""; onFight(); };
 inner.querySelector("#btn-flee").onclick = () => { inner.innerHTML = ""; onFlee(fleeChance); };
}

/* ══════════════════════════════════════════════════════════
 MODAL COMBATTIMENTO ANIMATO
══════════════════════════════════════════════════════════ */
function showCombatModal(enemy, result, reward, loot, enemyEquip, areaLootObj, hpBefore) {
 const overlay = document.getElementById("combat-overlay");
 const inner = document.getElementById("combat-inner");

 const hs = result.heroStats;
 const es = result.eneStats;
 const pvMax = hs.pvMax;
 const initialHeroHP = hpBefore !== undefined ? hpBefore : store.state.world.pvAttuali;
 const heroTitle = getRankTitle(getHeroRank());

 let enemyEquipStr = "";
 if (enemyEquip) {
 const pcs = Object.values(enemyEquip).map(p => p.name).join(", ");
 enemyEquipStr = `<div class="combat-enemy-equip">Equip: ${pcs}</div>`;
 }

 const statsGridHTML = s => `
 <div class="combat-stats-grid">
   <div class="combat-stat-cell"><span>ATK</span><strong>${s.forza}</strong></div>
   <div class="combat-stat-cell"><span>VEL</span><strong>${s.velocita}</strong></div>
   <div class="combat-stat-cell"><span>DES</span><strong>${s.destrezza}%</strong></div>
   <div class="combat-stat-cell"><span>CRI</span><strong>${s.critico}%</strong></div>
 </div>`;

 const renderCombatHpFrameSVG = (uid) => `
   <svg class="cb-hp-frame" viewBox="0 0 360 56" preserveAspectRatio="none" aria-hidden="true">
     <defs>
       <filter id="cbhp-soft3d-${uid}" x="-4%" y="-6%" width="108%" height="112%" color-interpolation-filters="sRGB">
         <feTurbulence type="fractalNoise" baseFrequency="0.045 0.18" numOctaves="2" seed="17" result="n"/>
         <feGaussianBlur in="n" stdDeviation="1.05" result="smoothN"/>
         <feDiffuseLighting in="smoothN" lighting-color="#a8a094" surfaceScale="0.58" diffuseConstant="0.48" result="diff">
           <feDistantLight azimuth="230" elevation="50"/>
         </feDiffuseLighting>
         <feComposite in="SourceGraphic" in2="diff" operator="arithmetic" k1="0.42" k2="0.72" k3="0.06" k4="0" result="lit"/>
         <feComposite in="lit" in2="SourceAlpha" operator="in"/>
       </filter>
       <linearGradient id="cbhp-rt-${uid}" x1="0" y1="0" x2="0" y2="1">
         <stop offset="0%" stop-color="#69635a"/>
         <stop offset="24%" stop-color="#433f39"/>
         <stop offset="56%" stop-color="#22201d"/>
         <stop offset="86%" stop-color="#141311"/>
         <stop offset="100%" stop-color="#2e1313"/>
       </linearGradient>
       <linearGradient id="cbhp-rb-${uid}" x1="0" y1="0" x2="0" y2="1">
         <stop offset="0%" stop-color="#2b1212"/>
         <stop offset="18%" stop-color="#161513"/>
         <stop offset="52%" stop-color="#36322d"/>
         <stop offset="82%" stop-color="#1e1c1a"/>
         <stop offset="100%" stop-color="#0b0a09"/>
       </linearGradient>
       <linearGradient id="cbhp-f-lit-${uid}" x1="0" y1="0" x2="1" y2="1">
         <stop offset="0%" stop-color="#70695f"/>
         <stop offset="45%" stop-color="#423e38"/>
         <stop offset="100%" stop-color="#201e1b"/>
       </linearGradient>
       <linearGradient id="cbhp-f-shd-${uid}" x1="0" y1="0" x2="1" y2="1">
         <stop offset="0%" stop-color="#2f2c27"/>
         <stop offset="52%" stop-color="#1a1816"/>
         <stop offset="100%" stop-color="#0b0a09"/>
       </linearGradient>
       <linearGradient id="cbhp-hub-${uid}" x1="0.1" y1="0.1" x2="0.9" y2="0.9">
         <stop offset="0%" stop-color="#686258"/>
         <stop offset="38%" stop-color="#393530"/>
         <stop offset="72%" stop-color="#1c1a17"/>
         <stop offset="100%" stop-color="#0d0c0b"/>
       </linearGradient>
       <linearGradient id="cbhp-blood-lip-${uid}" x1="0" y1="0" x2="1" y2="0">
         <stop offset="0%" stop-color="#7a1418" stop-opacity="0.46"/>
         <stop offset="50%" stop-color="#a81d22" stop-opacity="0.36"/>
         <stop offset="100%" stop-color="#5e1014" stop-opacity="0.24"/>
       </linearGradient>
     </defs>
     <g filter="url(#cbhp-soft3d-${uid})">
       <polygon points="52,16.8 315,16.8 312,21.5 55,21.5" fill="url(#cbhp-rt-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="55,34.5 312,34.5 315,39.2 52,39.2" fill="url(#cbhp-rb-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="2.5,28 24,22.2 27.5,28" fill="url(#cbhp-f-lit-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="2.5,28 27.5,28 24,33.8" fill="url(#cbhp-f-shd-${uid})" stroke="#060505" stroke-width="0.65"/>
       <line x1="17.5" y1="24" x2="17.5" y2="32" stroke="#080707" stroke-width="1"/>
       <line x1="18.6" y1="24.3" x2="18.6" y2="31.7" stroke="#7d766c" stroke-width="0.5" opacity="0.52"/>
       <line x1="21.5" y1="23.1" x2="21.5" y2="32.9" stroke="#080707" stroke-width="1"/>
       <line x1="22.6" y1="23.3" x2="22.6" y2="32.7" stroke="#7d766c" stroke-width="0.5" opacity="0.52"/>
       <polygon points="37,1.8 37,22 29.2,20.4" fill="url(#cbhp-f-lit-${uid})" stroke="#060505" stroke-width="0.7"/>
       <polygon points="37,1.8 44.8,20.4 37,22" fill="url(#cbhp-f-shd-${uid})" stroke="#060505" stroke-width="0.7"/>
       <polygon points="37,54.2 37,34 29.2,35.6" fill="url(#cbhp-f-lit-${uid})" stroke="#060505" stroke-width="0.7"/>
       <polygon points="37,54.2 44.8,35.6 37,34" fill="url(#cbhp-f-shd-${uid})" stroke="#060505" stroke-width="0.7"/>
       <path d="M 26.5,20.2 L 37,16.2 L 58.5,15.8 L 51.5,21.8 L 51.5,34.2 L 58.5,40.2 L 37,39.8 L 26.5,35.8 L 23.8,28 Z"
             fill="url(#cbhp-hub-${uid})" stroke="#060505" stroke-width="0.75" stroke-linejoin="miter"/>
       <path d="M 30.8,28 Q 33,20.8 41.5,21.2 L 50.5,18.4 L 44.8,25.2 L 42.5,28 L 44.8,30.8 L 50.5,37.6 L 41.5,34.8 Q 33,35.2 30.8,28 Z"
             fill="#141311" stroke="#060505" stroke-width="0.65"/>
       <path d="M 32.8,28 Q 34.8,22.8 41.2,23.2 L 45.2,25.8 L 41.2,28 L 45.2,30.2 L 41.2,32.8 Q 34.8,33.2 32.8,28 Z"
             fill="url(#cbhp-f-lit-${uid})" stroke="#060505" stroke-width="0.6"/>
       <path d="M 302,16.0 L 319.5,17.4 L 319.5,38.6 L 302,40.0 L 310.5,34.2 L 310.5,21.8 Z"
             fill="url(#cbhp-hub-${uid})" stroke="#060505" stroke-width="0.75" stroke-linejoin="miter"/>
       <line x1="314.5" y1="17.2" x2="314.5" y2="38.8" stroke="#080707" stroke-width="1"/>
       <line x1="315.7" y1="17.5" x2="315.7" y2="38.5" stroke="#7d766c" stroke-width="0.48" opacity="0.48"/>
       <polygon points="329,11.2 329,28 319,21.5" fill="url(#cbhp-f-lit-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="329,11.2 337.5,21.5 329,28" fill="url(#cbhp-f-shd-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="329,44.8 329,28 319,34.5" fill="url(#cbhp-f-lit-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="329,44.8 337.5,34.5 329,28" fill="url(#cbhp-f-shd-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="323,28 329,21.2 335,28 329,34.8" fill="url(#cbhp-hub-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="357.5,28 336.5,21.6 334,28" fill="url(#cbhp-f-lit-${uid})" stroke="#060505" stroke-width="0.65"/>
       <polygon points="357.5,28 334,28 336.5,34.4" fill="url(#cbhp-f-shd-${uid})" stroke="#060505" stroke-width="0.65"/>
       <line x1="340.5" y1="23" x2="340.5" y2="33" stroke="#080707" stroke-width="1"/>
       <line x1="339.4" y1="23.2" x2="339.4" y2="32.8" stroke="#7d766c" stroke-width="0.48" opacity="0.48"/>
       <line x1="344.2" y1="24.2" x2="344.2" y2="31.8" stroke="#080707" stroke-width="0.95"/>
     </g>
     <line x1="54" y1="17.4" x2="312" y2="17.4" stroke="#999184" stroke-width="0.55" opacity="0.48"/>
     <line x1="55" y1="38.5" x2="312" y2="38.5" stroke="#050404" stroke-width="0.65" opacity="0.82"/>
     <line x1="53" y1="21.4" x2="311" y2="21.4" stroke="url(#cbhp-blood-lip-${uid})" stroke-width="0.7"/>
     <line x1="53" y1="34.6" x2="311" y2="34.6" stroke="url(#cbhp-blood-lip-${uid})" stroke-width="0.7"/>
     <line x1="37" y1="2.4" x2="37" y2="21.6" stroke="#a0978a" stroke-width="0.6" opacity="0.58"/>
     <line x1="37" y1="34.4" x2="37" y2="53.6" stroke="#6f685f" stroke-width="0.55" opacity="0.48"/>
     <line x1="3.4" y1="28" x2="25.5" y2="28" stroke="#968e82" stroke-width="0.55" opacity="0.52"/>
     <line x1="329" y1="12" x2="329" y2="28" stroke="#968e82" stroke-width="0.55" opacity="0.5"/>
     <line x1="335.5" y1="28" x2="356.5" y2="28" stroke="#948c80" stroke-width="0.55" opacity="0.52"/>
     <line x1="52.5" y1="17" x2="52.5" y2="39" stroke="#040303" stroke-width="1.2" opacity="0.68"/>
     <line x1="310.5" y1="17" x2="310.5" y2="39" stroke="#040303" stroke-width="1.2" opacity="0.68"/>
   </svg>`;
 const initialHeroPct = Math.max(0, Math.min(100, initialHeroHP / pvMax * 100));
 const initialHeroStateCls = initialHeroPct >= 99.5 ? " is-full" : initialHeroPct <= 0.1 ? " is-empty" : "";

 inner.innerHTML = `
 <div class="combat-header">${enemy.name}</div>
 <div class="combat-sub">${enemy.trait || ""}</div>

 <!-- Palco duello non incorniciato: miniature + VS + barre PV + stats 2x2 -->
 <div class="combat-duel">
   <div class="combat-fighters">
     <div class="combat-fighter-slot combat-fighter-slot--hero">
       ${heroAvatarHTML(heroTitle, "100%", "100%")}
     </div>
     <div class="combat-vs">VS</div>
     <div class="combat-fighter-slot combat-fighter-slot--enemy">
       ${enemyImgHTML(enemy, "100%", "100%")}
     </div>
   </div>

   <div class="combat-hp-panel">
     <!-- EROE: barra PV gotica rosso sangue + griglia 2x2 -->
     <div class="combat-hp-block">
       <div class="combat-hp-label">
         <span style="color:var(--primary)">${escapeLootHtml(getHeroName())}</span>
         <span class="combat-hp-nums" id="hero-hp-nums">${initialHeroHP}/${pvMax}</span>
       </div>
       <div class="cb-hp-wrap">
         <div class="cb-hp-track">
           <div class="cb-hp-fill${initialHeroStateCls}" id="hero-hp-bar" style="width:${initialHeroPct}%"><span class="cb-hp-body"></span><span class="cb-hp-tip"></span></div>
         </div>
         ${renderCombatHpFrameSVG("hero")}
       </div>
       ${statsGridHTML(hs)}
     </div>

     <!-- NEMICO: barra PV specchiata rosso sangue + griglia 2x2 -->
     <div class="combat-hp-block">
       <div class="combat-hp-label" style="flex-direction:row-reverse">
         <span style="color:var(--danger);font-size:9px;text-align:right">${enemy.name}</span>
         <span class="combat-hp-nums" id="enemy-hp-nums">${es.costituzione}/${es.costituzione}</span>
       </div>
       <div class="cb-hp-wrap cb-hp-wrap--enemy">
         <div class="cb-hp-track">
           <div class="cb-hp-fill is-full" id="enemy-hp-bar" style="width:100%"><span class="cb-hp-body"></span><span class="cb-hp-tip"></span></div>
         </div>
         ${renderCombatHpFrameSVG("enemy")}
       </div>
       ${statsGridHTML(es)}
     </div>
   </div>
 </div>

 ${enemyEquipStr}

 <div class="combat-log" id="combat-log-lines"></div>
 `;
 resolveImgs(inner);

 const logEl = inner.querySelector("#combat-log-lines");
 const heroBarEl = inner.querySelector("#hero-hp-bar");
 const enemyBarEl = inner.querySelector("#enemy-hp-bar");
 const heroNumEl = inner.querySelector("#hero-hp-nums");
 const enemyNumEl = inner.querySelector("#enemy-hp-nums");

 function updateBars(turn) {
 const hp = Math.max(0, Math.min(100, turn.heroHP / pvMax * 100));
 const ep = Math.max(0, Math.min(100, turn.enemyHP / es.costituzione * 100));
 heroBarEl.style.width = hp + "%";
 enemyBarEl.style.width = ep + "%";
 heroBarEl.classList.toggle("is-full", hp >= 99.5);
 heroBarEl.classList.toggle("is-empty", hp <= 0.1);
 enemyBarEl.classList.toggle("is-full", ep >= 99.5);
 enemyBarEl.classList.toggle("is-empty", ep <= 0.1);
 heroNumEl.textContent = `${turn.heroHP}/${pvMax}`;
 enemyNumEl.textContent = `${turn.enemyHP}/${es.costituzione}`;
 }

 const eqOf = slot => {
   const o = store.state.equipment?.equipped?.[slot];
   const id = typeof o === "string" ? o : o?.id;
   return id ? EQUIPMENT_POOL.find(e => e.id === id) || null : null;
 };
 // Dotazione completa dell'eroe (per narrare due armi / scudo / due mani / mani nude)
 const heroEquip = {};
 for (const s of ["testa", "torace", "braccia", "mano_dx", "mano_sx", "gambe"]) {
   const p = eqOf(s);
   if (p) heroEquip[s] = p;
 }
 const narrator = createCombatNarrator({ enemy, enemyEquip, heroEquip });

 // Riga introduttiva sugli stili di combattimento
 const introTxt = narrator.intro();
 if (introTxt) {
   logEl.innerHTML += `
   <div class="combat-line system">
     <div class="combat-line-sys-cap">CRONACA DI BATTAGLIA</div>
     <div class="combat-line-sys-txt">${introTxt}</div>
   </div>`;
 }

 let i = 0;
 function showNextTurn() {
 if (i >= result.turns.length) {
 // Risultato finale
 if (result.victory) {
 logEl.innerHTML += `
 <div class="combat-line result-win">
   <div class="combat-result-badge">VITTORIA</div>
   <div class="combat-result-text">${narrator.victory()}</div>
 </div>`;
 } else {
 logEl.innerHTML += `
 <div class="combat-line result-lose">
   <div class="combat-result-badge">SCONFITTA</div>
   <div class="combat-result-text">${narrator.defeat()}</div>
 </div>`;
 }
 appendCloseBtn();
 logEl.scrollTop = logEl.scrollHeight;
 return;
 }

 const turn = result.turns[i];
 updateBars(turn);

 const tNum = i + 1;
 const buildDefFooter = txt => `<div class="combat-line-footer"><div class="combat-def-row"><span class="combat-def">${txt}</span></div></div>`;
 const buildTurnCard = (cardCls, metaCls, actor, rightHtml, bodyHtml, footerHtml = "") => `
 <div class="combat-line ${cardCls}">
   <div class="combat-line-head">
     <span class="combat-turn-meta ${metaCls}">
       <span class="combat-turn-num">TURNO ${tNum}</span>
       <span class="combat-turn-actor">${actor}</span>
     </span>
     <div class="combat-head-right">${rightHtml}</div>
   </div>
   <div class="combat-line-body">${bodyHtml}</div>
   ${footerHtml}
 </div>`;

 const isHero = turn.who === "hero";
 const metaCls = isHero ? "hero-meta" : "enemy-meta";
 const actorName = isHero ? escapeLootHtml(getHeroName()) : enemy.name;
 let line = "";
 if (turn.dodged) {
 const cls = isHero ? "dodge dodge-hero" : "dodge dodge-enemy";
 const dodgeLbl = isHero ? "SCHIVATO" : "SCHIVATA";
 const dodgeTxt = isHero ? narrator.enemyDodge() : narrator.heroDodge();
 line = buildTurnCard(cls, metaCls, actorName, `<span class="combat-tag tag-dodge">${dodgeLbl}</span>`, dodgeTxt);
 } else {
 const critCls = isHero ? "tag-crit" : "tag-crit-enemy";
 const critLbl = isHero ? "CRITICO" : "CRITICO NEMICO";
 const critTag = turn.isCrit ? `<span class="combat-tag ${critCls}">${critLbl}</span>` : "";
 const dblTag = turn.isDouble ? `<span class="combat-tag tag-double">RAPIDO</span>` : "";
 const dmgCls = (isHero ? "dmg-hero" : "dmg-enemy") + (turn.isCrit ? " is-crit" : "");
 const dmgVal = `<span class="combat-dmg-val ${dmgCls}">-${turn.dmg} <small>PV</small></span>`;
 const bodyTxt = isHero ? narrator.heroHit(turn) : narrator.enemyHit(turn);
 const defTxt = turn.deflected > 0 ? (isHero ? narrator.enemyDeflect(turn) : narrator.heroDeflect(turn)) : "";
 const defFooter = defTxt ? buildDefFooter(defTxt) : "";
 const cls = (isHero ? "hero" : "enemy") + (turn.isCrit ? " critical" : "");
 line = buildTurnCard(cls, metaCls, actorName, `${dblTag}${critTag}${dmgVal}`, bodyTxt, defFooter);
 }
 logEl.innerHTML += line;
 logEl.scrollTop = logEl.scrollHeight;
 i++;

 const delay = result.turns.length > 30 ? 320 : 480;
 setTimeout(showNextTurn, delay);
 }

 setTimeout(showNextTurn, 400);
}

function appendCloseBtn() {
 const inner = document.getElementById("combat-inner");
 const btn = document.createElement("button");
 btn.className = "combat-close-btn";
 btn.textContent = "CHIUDI";
 btn.onclick = closeCombatModal;
 inner.appendChild(btn);
}

let pendingLootPreview = null;

function escapeLootHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLootImgHTML(entry) {
  if (entry.kind === "denari") {
    return `<img src="img/coin.png" alt="Denari" class="mk-loot-coin-img" width="136" height="136">`;
  }
  if (entry.kind === "trophy" && entry.id) {
    return trophyImgHTML(entry.id, 168, 168);
  }
  if (entry.kind === "equip" && entry.item) {
    return equipImgHTML(entry.item, 168, 168);
  }
  if (entry.item) {
    return treasureImgHTML(entry.item, 168, 168);
  }
  return "";
}

function steelArrowImg(direction) {
  const src = direction === "previous" ? "img/freccia_sinistra.png" : "img/freccia_destra.png";
  return `<img src="${src}" alt="" width="52" height="30" aria-hidden="true" draggable="false">`;
}

function getEquipmentSellValue(piece) {
  return Math.floor((piece?.prezzo || 0) * 0.30);
}

function sellLootEquipEntry(entry) {
  if (!entry || entry.kind !== "equip" || entry.sold || !entry.item) return null;
  const zaino = store.state.equipment?.zaino;
  if (!Array.isArray(zaino)) return null;

  let idx = entry.zainoRef ? zaino.indexOf(entry.zainoRef) : -1;
  if (idx < 0) {
    idx = zaino.findLastIndex(z => z && z.type === "equip" && z.id === entry.item.id && !z.rivestimento);
    if (idx < 0) idx = zaino.findLastIndex(z => z && z.type === "equip" && z.id === entry.item.id);
  }
  if (idx < 0) return null;

  const piece = EQUIPMENT_POOL.find(e => e.id === entry.item.id) || entry.item;
  const refund = getEquipmentSellValue(piece);
  zaino.splice(idx, 1);
  if (refund > 0) store.state.world.denari += refund;
  entry.sold = true;
  save();

  const refundStr = Number(refund).toLocaleString("it-IT");
  const toastMsg = piece.icon
    ? `${piece.icon} ${piece.name} venduto${refund > 0 ? ` +${refundStr} ${COIN}` : ""}`
    : `${piece.name} venduto (+${refundStr} ${COIN})`;
  showToast(toastMsg);
  if (typeof window.__kaizen?.onAfterUpdate === "function") window.__kaizen.onAfterUpdate();
  return refund;
}

function formatStoryParagraphsHTML(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => `<p>${escapeLootHtml(p)}</p>`)
    .join("");
}

export function openLootPreviewModal(items) {
  if (!Array.isArray(items) || items.length === 0) return;
  const dialog = document.getElementById("loot-preview-dialog");
  if (!dialog) return;

  const isMulti = items.length > 1;
  const slidesHTML = items.map((entry, idx) => {
    if (entry.kind === "quest_story") {
      const badge = entry.isFinal
        ? "⚜ Epilogo · KAIZEN Completato ⚜"
        : `Incarico Compiuto${entry.areaName ? ` · ${entry.areaName}` : ""}`;
      const rewardParts = [];
      if (entry.xpBonus) rewardParts.push(`+${entry.xpBonus} XP`);
      if (entry.goldBonus) rewardParts.push(`+${Number(entry.goldBonus).toLocaleString("it-IT")} ${COIN}`);
      const rewardHTML = rewardParts.length
        ? `<div class="mk-loot-story-reward-wrap">
             <div class="mk-quest-metal-sep" aria-hidden="true"></div>
             <span class="mk-loot-story-reward-cap">Ricompensa</span>
             <div class="mk-loot-story-reward">${rewardParts.join(" · ")}</div>
           </div>`
        : "";
      const introHTML = entry.intro
        ? `<div class="mk-quest-metal-sep mk-quest-metal-sep--labeled">
             <span>Prologo</span>
           </div>
           <div class="mk-loot-story-body mk-loot-story-body--intro">${formatStoryParagraphsHTML(entry.intro)}</div>`
        : "";
      return `<div class="mk-loot-slide mk-loot-slide--story${entry.isFinal ? " is-final" : ""}" role="group" aria-roledescription="slide" aria-label="${idx + 1} di ${items.length}">
        <div class="mk-loot-story-cap">${escapeLootHtml(badge)}</div>
        <h2 class="mk-loot-name mk-loot-name--story">${escapeLootHtml(entry.name)}</h2>
        <div class="mk-loot-story-scroll">
          ${introHTML}
          <div class="mk-quest-metal-sep mk-quest-metal-sep--labeled mk-quest-metal-sep--outro">
            <span>Epilogo</span>
          </div>
          <div class="mk-loot-story-body mk-loot-story-body--outro">${formatStoryParagraphsHTML(entry.outro)}</div>
        </div>
        ${rewardHTML}
      </div>`;
    }
    const isEquip = entry.kind === "equip";
    const isTrophy = entry.kind === "trophy";
    const displayValue = isEquip && entry.item ? getEquipmentSellValue(entry.item) : (entry.value || 0);
    const valStr = Number(displayValue).toLocaleString("it-IT");
    const milestoneHTML = entry.milestone
      ? `<span class="mk-loot-milestone mk-loot-milestone--${escapeLootHtml(entry.milestone.tierName.toLowerCase())}">· ${escapeLootHtml(entry.milestone.tierName)} +${entry.milestone.xp} XP</span>`
      : "";
    let detailHTML;
    if (entry.kind === "relic") {
      detailHTML = `${escapeLootHtml(entry.desc || "Reliquia")}${milestoneHTML}`;
    } else if (isTrophy) {
      const rewardParts = [];
      if (displayValue > 0) rewardParts.push(`<span>+${valStr} ${COIN}</span>`);
      if (entry.xp > 0) rewardParts.push(`<span class="mk-loot-xp">+${Number(entry.xp).toLocaleString("it-IT")} XP</span>`);
      detailHTML = rewardParts.length
        ? rewardParts.join(`<span class="mk-loot-sep" aria-hidden="true">·</span>`)
        : `${valStr} ${COIN}`;
    } else if (isEquip) {
      detailHTML = `<span class="mk-loot-sell-cap">Valore vendita:</span> <span>${valStr} ${COIN}</span>`;
    } else {
      detailHTML = `${valStr} ${COIN}${milestoneHTML}`;
    }
    const sellBtnHTML = isEquip
      ? `<button type="button" class="mk-loot-sell-btn${entry.sold ? " is-sold" : ""}" data-loot-sell-idx="${idx}"${entry.sold ? " disabled" : ""}>${entry.sold ? "Venduto" : "Vendi"}</button>`
      : "";
    return `<div class="mk-loot-slide${entry.sold ? " is-sold" : ""}" role="group" aria-roledescription="slide" aria-label="${idx + 1} di ${items.length}">
      <h2 class="mk-loot-name">${escapeLootHtml(entry.name)}</h2>
      <div class="mk-loot-img">${renderLootImgHTML(entry)}</div>
      <div class="mk-loot-val">${detailHTML}</div>
      ${sellBtnHTML}
    </div>`;
  }).join("");

  const controlsHTML = isMulti
    ? `<div class="mk-loot-controls">
        <button type="button" class="mk-loot-arrow" data-direction="previous" aria-label="Bottino precedente" disabled>${steelArrowImg("previous")}</button>
        <button type="button" class="mk-loot-arrow" data-direction="next" aria-label="Bottino successivo">${steelArrowImg("next")}</button>
      </div>`
    : "";

  dialog.innerHTML = `<div class="mk-loot-box" tabindex="-1" autofocus>
    <section class="mk-loot-carousel${isMulti ? "" : " is-single"}" aria-roledescription="carousel" aria-label="Bottino ottenuto">
      ${controlsHTML}
      <div class="mk-loot-track"${isMulti ? ' tabindex="0"' : ""} role="group" aria-label="Oggetti del bottino">
        ${slidesHTML}
      </div>
      <p class="sr-only" role="status" aria-live="polite"></p>
    </section>
    <button type="button" class="mk-loot-close-btn">CHIUDI</button>
  </div>`;

  resolveImgs(dialog);

  // Safari fallback per closedby="any" (backdrop light-dismiss)
  if (!dialog.dataset.lootDismissBound) {
    dialog.dataset.lootDismissBound = "1";
    let downOutside = false;
    const isOutside = (e) => {
      const box = dialog.querySelector(".mk-loot-box");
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

  const closeBtn = dialog.querySelector(".mk-loot-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    });
  }

  dialog.querySelectorAll(".mk-loot-sell-btn[data-loot-sell-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.lootSellIdx);
      const entry = items[idx];
      const refund = sellLootEquipEntry(entry);
      if (refund === null) return;
      btn.disabled = true;
      btn.classList.add("is-sold");
      btn.textContent = "Venduto";
      const slide = btn.closest(".mk-loot-slide");
      if (slide) slide.classList.add("is-sold");
      const statusEl = dialog.querySelector('[role="status"]');
      if (statusEl) {
        statusEl.textContent = `${entry.name} venduto per ${Number(refund).toLocaleString("it-IT")} denari`;
      }
      if (!isMulti && closeBtn) closeBtn.focus();
    });
  });

  if (isMulti) {
    const track = dialog.querySelector(".mk-loot-track");
    const slides = Array.from(dialog.querySelectorAll(".mk-loot-slide"));
    const prevBtn = dialog.querySelector('.mk-loot-arrow[data-direction="previous"]');
    const nextBtn = dialog.querySelector('.mk-loot-arrow[data-direction="next"]');
    const statusEl = dialog.querySelector('[role="status"]');

    let settledIndex = 0;
    let pendingTarget = null;
    let pendingStartScroll = null;
    let fallbackTimer = null;

    const getNearestIndex = () => {
      const trackCenter = track.scrollLeft + (track.clientWidth / 2);
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < slides.length; i++) {
        const s = slides[i];
        const center = s.offsetLeft + (s.offsetWidth / 2);
        const dist = Math.abs(center - trackCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    };

    const syncButtons = (idx) => {
      const active = document.activeElement;
      const prevDisabled = idx <= 0;
      const nextDisabled = idx >= slides.length - 1;
      prevBtn.disabled = prevDisabled;
      nextBtn.disabled = nextDisabled;
      prevBtn.setAttribute("aria-hidden", String(prevDisabled));
      nextBtn.setAttribute("aria-hidden", String(nextDisabled));
      if (prevDisabled && active === prevBtn && !nextDisabled) {
        nextBtn.focus();
      } else if (nextDisabled && active === nextBtn && !prevDisabled) {
        prevBtn.focus();
      }
    };

    const onSettled = () => {
      if (pendingTarget !== null && pendingStartScroll !== null && track.scrollLeft === pendingStartScroll) {
        return;
      }
      const idx = pendingTarget !== null && track.clientWidth === 0 ? pendingTarget : getNearestIndex();
      pendingTarget = null;
      pendingStartScroll = null;
      syncButtons(idx);
      if (idx !== settledIndex) {
        settledIndex = idx;
        if (statusEl) {
          statusEl.textContent = `Bottino ${idx + 1} di ${slides.length}: ${items[idx].name}`;
        }
      }
    };

    const scrollToIndex = (targetIdx) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
      const slide = slides[clamped];
      if (!slide) return;
      pendingTarget = clamped;
      pendingStartScroll = track.scrollLeft;
      const delta = (slide.offsetLeft + (slide.offsetWidth / 2)) - (track.scrollLeft + (track.clientWidth / 2));
      if (typeof track.scrollBy === "function") {
        track.scrollBy({ left: delta });
      } else {
        track.scrollLeft += delta;
      }
      syncButtons(clamped);
    };

    prevBtn.addEventListener("click", () => {
      const base = pendingTarget !== null ? pendingTarget : getNearestIndex();
      scrollToIndex(base - 1);
    });
    nextBtn.addEventListener("click", () => {
      const base = pendingTarget !== null ? pendingTarget : getNearestIndex();
      scrollToIndex(base + 1);
    });

    if ("onscrollend" in window) {
      track.addEventListener("scrollend", onSettled);
      track.addEventListener("scroll", () => {
        if (pendingTarget === null) syncButtons(getNearestIndex());
      }, { passive: true });
    } else {
      track.addEventListener("scroll", () => {
        if (pendingTarget === null) syncButtons(getNearestIndex());
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(onSettled, 120);
      }, { passive: true });
    }

    dialog.addEventListener("close", () => {
      clearTimeout(fallbackTimer);
    }, { once: true });

    syncButtons(0);
  }

  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function closeCombatModal() {
 document.getElementById("combat-overlay").classList.remove("show");
 document.body.style.overflow = "";
 if (typeof window.__kaizen?.onAfterUpdate === "function") {
 window.__kaizen.onAfterUpdate();
 }
 if (pendingLootPreview && pendingLootPreview.length > 0) {
  const items = pendingLootPreview;
  pendingLootPreview = null;
  openLootPreviewModal(items);
 }
}
window.__closeCombat = closeCombatModal;

/* ── Pick random (area-aware, anti-sfortuna + piccolo bonus missioni incomplete) ── */
export function pickEnemyForArea(areaId) {
  const w = store.state.world;
  const wp = w.worldProgress || {};
  let pool = getEnemiesForArea(areaId);
  if (areaId === "empireo") {
    pool = pool.filter(g => !(wp.deiSconfitti || []).includes(g.id));
    if (!pool.length) return null;
    return pool[rnd(0, pool.length - 1)];
  }
  if (!pool.length) return null;

  // 1. Conteggio incontri per bilanciamento anti-sfortuna
  const seenCounts = pool.map(e => Math.max(w.nemiciIncontrati?.[e.id] || 0, w.nemiciAbbattuti?.[e.id] || 0));
  const avgSeen = seenCounts.reduce((acc, n) => acc + n, 0) / pool.length;

  // 2. Piccolo bonus (+10%) per nemici richiesti da missioni d'area non ancora completate
  const areaQuests = AREA_QUESTS[areaId] || [];
  const tracker = wp.missioniPerArea?.[areaId] || {};
  const neededNames = new Set();
  let bestiaryIncomplete = false;
  for (const q of areaQuests) {
    if (tracker[q.id]?.completed) continue;
    if (q.type === "kills_name" && q.enemy) neededNames.add(q.enemy);
    else if (q.type === "bestiary_area") bestiaryIncomplete = true;
  }

  let totalWeight = 0;
  const weights = pool.map((e, idx) => {
    const deficit = Math.max(-6, Math.min(8, avgSeen - seenCounts[idx]));
    let weight = Math.pow(1.22, deficit);
    const needsKill = neededNames.has(e.name) || (bestiaryIncomplete && !(w.nemiciAbbattuti?.[e.id] > 0));
    if (needsKill) weight *= 1.10;
    totalWeight += weight;
    return weight;
  });

  let roll = Math.random() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}
/** @deprecated usa pickEnemyForArea */
function pickEnemy() { return BESTIARY[rnd(0, BESTIARY.length - 1)]; }
function pickTreasure() { return TREASURES[rnd(0, TREASURES.length - 1)]; }
function pickRelic() { return RELICS[rnd(0, RELICS.length - 1)]; }

function consumeRelicMissionCharge() {
  const w = store.state.world;
  const now = Date.now();
  const active = (w.reliquieAttive || []).filter(ra =>
    ra && (typeof ra.remaining === "number" ? ra.remaining > 0 : (ra.expiry && now < ra.expiry))
  );
  if (!active.length) {
    w.reliquieAttive = [];
    return;
  }
  const ra = active[0];
  const rem = (typeof ra.remaining === "number" ? ra.remaining : 5) - 1;
  if (rem > 0) {
    w.reliquieAttive = [{ id: ra.id, remaining: rem }];
  } else {
    w.reliquieAttive = [];
    const rel = RELICS.find(r => r.id === ra.id);
    const heroS = getHeroStats();
    if (w.pvAttuali > heroS.pvMax) w.pvAttuali = heroS.pvMax;
    if (rel) {
      addHistory(`🔮 L'effetto di ${rel.name} si è esaurito`, "world");
    }
  }
}

/* ══════════════════════════════════════════════════════════
 ESEGUI MISSIONE (entry point)
══════════════════════════════════════════════════════════ */
export function runMission() {
  regenPV();
  regenPA();
  const state = store.state;
  const w = state.world;
  const wp = w.worldProgress || {};
  const heroS = getHeroStats();

  if (!w.worldProgress) {
    w.worldProgress = {
      areaCorrente: "foresta", areeSbloccate: ["foresta"],
      missioniPerArea: {}, deniariPerArea: {}, spedizioniPerArea: {},
      uccisioniPerAreaEnemyName: {}, lottiPerArea: {},
      deiSconfitti: [], bottiniDivini: [], trofeiEmpirei: [], gameCompleted: false,
    };
  }
  const areaId  = wp.areaCorrente || "foresta";
  const areaCfg = WORLD_AREAS.find(a => a.id === areaId) || WORLD_AREAS[0];
  const costoOro = areaCfg.costoOro;
  const costoPA  = areaCfg.costoPA;

  if (w.denari < costoOro) { showToast(`${COIN} insufficienti (${costoOro} ${COIN})!`); return; }
  if (w.pvAttuali < heroS.pvMax * 0.5) { showToast("⚠️ Recupera le forze! (50% HP)"); return; }
  if (w.paAttuali < costoPA) { showToast(`⚡ Punti Azione insufficienti (${costoPA})!`); return; }

  if (areaId === "empireo") {
    const deiRimasti = EMPIREO_GODS.filter(g => !(wp.deiSconfitti || []).includes(g.id));
    if (!deiRimasti.length) { showToast("✨ Tutti gli dei sono stati sconfitti!"); return; }
  }

  const wasFullPA = w.paAttuali >= heroS.paMax;
  w.denari    -= costoOro;
  w.paAttuali -= costoPA;
  if (wasFullPA || !w.ultimaSessionePA) {
    w.ultimaSessionePA = Date.now();
  }

  const activeMissionTrophies = [];
  beginMissionTrophyCapture(activeMissionTrophies);
  updateAreaQuests([{ type: "spedizione", areaId }]);
  updateWorldQuests("mission", {});

  const roll = Math.random();
  if (roll < 0.50) {
    // COMBATTIMENTO
    const enemy = pickEnemyForArea(areaId);
    if (!enemy) {
      const unlockedTrophies = endMissionTrophyCapture() || [];
      showToast("Non ci sono più nemici in questa zona!");
      save();
      if (unlockedTrophies.length > 0) openLootPreviewModal(unlockedTrophies);
      return;
    }
    const enemyEquip = generateEnemyEquip(enemy, areaId);
    w.nemiciIncontrati[enemy.id] = (w.nemiciIncontrati[enemy.id] || 0) + 1;

    if (!state.world.wq) state.world.wq = {};
    if (!Array.isArray(state.world.wq.unique_enemies)) state.world.wq.unique_enemies = [];
    if (!state.world.wq.unique_enemies.includes(enemy.id)) {
      state.world.wq.unique_enemies.push(enemy.id);
    }
    updateWorldQuests("unique_enemy", { id: enemy.id });
    save();

    showPreCombat(
      enemy, enemyEquip,
      /* onFight */ () => executeCombat(enemy, enemyEquip),
      /* onFlee */ (fleeChance) => executeFlee(enemy, fleeChance)
    );

  } else if (roll < 0.90) {
    // SCOPERTA
    executeDiscovery();
  } else {
    // ZONA DESERTA
    updateWorldQuests("no_damage", {});
    const unlockedTrophies = endMissionTrophyCapture() || [];
    w.missioniLog.unshift({ tipo:"empty", nome:"Zona deserta", denari:0, t:Date.now() });
    addHistory(" Zona deserta, risorse sprecate.", "world");
    consumeRelicMissionCharge();
    if (w.missioniLog.length > 5) w.missioniLog = w.missioniLog.slice(0,5);
    save();
    showToast(" Zona deserta...");
    if (typeof window.__kaizen?.onAfterUpdate === "function") window.__kaizen.onAfterUpdate();
    if (unlockedTrophies.length > 0) openLootPreviewModal(unlockedTrophies);
  }
}

/* ── Fuga ── */
function executeFlee(enemy, fleeChance) {
  const overlay = document.getElementById("combat-overlay");
  const inner = document.getElementById("combat-inner");
  const w = store.state.world;

  const success = Math.random() * 100 < fleeChance;

  if (success) {
    updateWorldQuests("fled", {});
    updateWorldQuests("no_damage", {});
    const unlockedTrophies = endMissionTrophyCapture() || [];
    pendingLootPreview = unlockedTrophies.length > 0 ? unlockedTrophies : null;
    w.wq.current_streak = 0;
    updateWorldQuests("win_streak", { count: 0, reset: true });
    inner.innerHTML = `
    <div class="combat-header">FUGA RIUSCITA</div>
    <div class="combat-sub">Ritirata sul sentiero</div>
    <div class="combat-line result-fled">Sei riuscito a fuggire da ${enemy.name}.</div>
    `;
    resolveImgs(inner);
    w.missioniLog.unshift({ tipo:"fled", nome:enemy.name, denari:0, t:Date.now() });
    addHistory(` Fuggito da ${enemy.name}`, "combat");
    consumeRelicMissionCharge();
  } else {
    inner.innerHTML = `
    <div class="combat-header">FUGA FALLITA</div>
    <div class="combat-sub">${enemy.name} ti blocca la via.</div>
    `;
    resolveImgs(inner);
    setTimeout(() => {
      inner.innerHTML = "";
      executeCombat(enemy, generateEnemyEquip(enemy));
    }, 1200);
    return;
  }

  if (w.missioniLog.length > 5) w.missioniLog = w.missioniLog.slice(0,5);
  save();
  appendCloseBtn();
}


/* ── Avanzamento collezione e traguardi XP (5, 10, 15 pezzi) ── */
function onTreasureFound(state, item) {
  const id = item.id;
  const w = state.world;
  if (!w.tesoriScoperti) w.tesoriScoperti = {};
  if (!w.tesoriMilestones) w.tesoriMilestones = {};

  const count = (w.tesoriScoperti[id] || 0) + 1;
  w.tesoriScoperti[id] = count;

  let lastM = w.tesoriMilestones[id] || 0;
  const rarity = item.rarity || item.tier || 1;
  const name = item.name || "Tesoro";

  let unlockedMilestone = null;
  for (const m of [5, 10, 15]) {
    if (count >= m && lastM < m) {
      for (const hd of HABITS) {
        if (state.habits[hd.id]) {
          state.habits[hd.id].xp += rarity;
        }
      }
      lastM = m;
      w.tesoriMilestones[id] = m;
      const tierName = m === 5 ? "Bronzo" : m === 10 ? "Argento" : "Oro";
      unlockedMilestone = { tierName, m, xp: rarity };
      addHistory(`🏆 Collezione ${tierName} (${m}× ${name}): +${rarity} XP a tutte le abitudini`, "world");
    }
  }
  return unlockedMilestone;
}

/* ── Pick area-specific loot (from AREA_LOOT_POOL) ── */
function pickAreaLoot(areaId, fortunaStat) {
  const pool = AREA_LOOT_POOL[areaId];
  if (!pool || !pool.length) return null;
  const chance = Math.min(0.35, 0.15 + fortunaStat * 0.005);
  if (Math.random() > chance) return null;
  const weights = pool.map(item => 6 - item.rarity);
  const total = weights.reduce((a,b) => a+b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

const WEAR_PER_DMG_BY_TIER = [0, 0.35, 0.20, 0.11, 0.07, 0.045, 0.030, 0.022, 0.016, 0.012, 0.008]; // Indice = Tier (1..10)

/**
 * Applica l'usura all'equipaggiamento indossato in base all'esito del combattimento:
 * - Armi (1h/2h): proporzionale ai danni inflitti per la sola quota attribuibile alle armi (escluso il danno disarmato).
 * - Altri pezzi (armature e scudi): proporzionale ai danni assorbiti, divisi equamente tra tutti i pezzi non-arma indossati.
 */
export function applyEquipmentWear(equipped, turns, heroS, randFn = Math.random) {
  if (!equipped || !Array.isArray(turns) || !heroS) return;

  let totalHeroDmg = 0;
  let totalAbsorbed = 0;
  for (const t of turns) {
    if (t.dodged) continue;
    if (t.who === "hero") totalHeroDmg += (t.dmg || 0);
    else if (t.who === "enemy") totalAbsorbed += (t.deflected || 0);
  }

  const dxObj = equipped.mano_dx;
  const dxPiece = dxObj ? EQUIPMENT_POOL.find(e => e.id === (typeof dxObj === "string" ? dxObj : dxObj.id)) : null;
  const isTwoHanded = dxPiece?.handType === "2h";

  const weaponEntries = [];
  const armorEntries = [];

  for (const slot of ["testa", "torace", "braccia", "mano_dx", "mano_sx", "gambe"]) {
    if (slot === "mano_sx" && isTwoHanded) continue;
    let eqObj = equipped[slot];
    if (!eqObj) continue;
    if (typeof eqObj === "string") {
      eqObj = { id: eqObj, dur: 100 };
      equipped[slot] = eqObj;
    }
    const piece = EQUIPMENT_POOL.find(e => e.id === eqObj.id);
    if (!piece) continue;

    if (piece.handType === "1h" || piece.handType === "2h") {
      const atkContrib = Math.max(0, heroS.weaponAtkBySlot?.[slot] || 0);
      weaponEntries.push({ eqObj, piece, atkContrib });
    } else {
      armorEntries.push({ eqObj, piece });
    }
  }

  const applyWear = (eqObj, piece, dmgShare) => {
    if (dmgShare <= 0) return;
    const baseRate = WEAR_PER_DMG_BY_TIER[piece.tier] || 0.008;
    const res = eqObj.rivestimento ? getCoatingWearReduction(eqObj.rivestimento) : 0;
    const effWear = dmgShare * baseRate * (1 - res);
    let wearLoss = Math.floor(effWear);
    if (randFn() < (effWear - wearLoss)) wearLoss++;
    if (wearLoss > 0) {
      eqObj.dur = Math.max(0, (eqObj.dur !== undefined ? eqObj.dur : 100) - wearLoss);
    }
  };

  // Quota di danno imputabile alle armi (escludendo la forza disarmata)
  const weaponForzaGain = Math.max(0, (heroS.forza || 0) - (heroS.forzaDisarmato ?? heroS.forza ?? 0));
  const totalWeaponDmg = heroS.forza > 0 ? totalHeroDmg * (weaponForzaGain / heroS.forza) : 0;
  const totalWeaponAtk = weaponEntries.reduce((s, w) => s + w.atkContrib, 0);
  if (totalWeaponDmg > 0 && totalWeaponAtk > 0) {
    for (const { eqObj, piece, atkContrib } of weaponEntries) {
      if (atkContrib > 0) applyWear(eqObj, piece, totalWeaponDmg * (atkContrib / totalWeaponAtk));
    }
  }

  // Danni assorbiti divisi equamente tra tutti i pezzi indossati escluse le armi 1h/2h
  if (totalAbsorbed > 0 && armorEntries.length > 0) {
    const absorbedPerArmor = totalAbsorbed / armorEntries.length;
    for (const { eqObj, piece } of armorEntries) {
      applyWear(eqObj, piece, absorbedPerArmor);
    }
  }
}

/* ── Combattimento ── */
function executeCombat(enemy, enemyEquip) {
  regenPV();
  const state = store.state;
  const w = state.world;
  const heroS = getHeroStats();
  const hpBefore = w.pvAttuali;
  const result = simulateCombat(enemy, enemyEquip);

  updateWorldQuests("combat", {});
  updateWorldQuests("unique_enemy", { id: enemy.id });

  w.nemiciIncontrati[enemy.id] = (w.nemiciIncontrati[enemy.id] || 0);
  w.pvAttuali = result.heroHPFinal;
  if (result.heroHPFinal < hpBefore) {
    if (hpBefore >= heroS.pvMax || result.heroHPFinal <= 0 || !w.ultimaSessionePV) {
      w.ultimaSessionePV = Date.now();
    }
  }

  applyEquipmentWear(state.equipment.equipped, result.turns, heroS);

  let reward = 0, loot = null, areaLootObj = null;
  const combatLootItems = [];

  if (result.victory) {
    const lvl = enemy.lvl || 1;
    const _areaId = store.state.world.worldProgress?.areaCorrente || "foresta";
    reward = rnd(Math.max(4, Math.round(4 + lvl * 0.55)), Math.max(10, Math.round(8 + lvl * 0.80)));
    w.denari += reward;
    w.deniariTotaliGuadagnati += reward;
    if (reward > 0) {
      combatLootItems.push({ kind: "denari", name: "Denari", value: reward });
    }
    w.nemiciAbbattuti[enemy.id] = (w.nemiciAbbattuti[enemy.id] || 0) + 1;

    updateWorldQuests("kill", { tags: enemy.tags || [], lvl: enemy.lvl, human: enemy.human });
    updateWorldQuests("denari", { value: reward });

    let _areaLootItemsCount = 0;

    // Razzia equip nemico umanoide sconfitto (unico modo per ottenere armi/armature in missione)
    const enemyEquipPieces = enemyEquip ? Object.values(enemyEquip) : [];
    if (enemyEquipPieces.length > 0 && result.victory) {
      for (const piece of enemyEquipPieces) {
        const zObj = { id: piece.id, type: "equip", dur: 100 };
        state.equipment.zaino.push(zObj);
        unlockDiscoveredEquipment(piece.id, state);
        combatLootItems.push({ kind: "equip", name: piece.name, item: piece, value: getEquipmentSellValue(piece), zainoRef: zObj });
        _areaLootItemsCount++;
        if (piece.prezzo) updateWorldQuests("loot", { value: piece.prezzo });
        if ((piece.tier || 0) >= 4 || piece.rarita !== "comune") updateWorldQuests("rare_find", {});
        if (!state.world.wq.unique_finds.includes(piece.id)) {
          state.world.wq.unique_finds.push(piece.id);
        }
        updateWorldQuests("unique_find", { id: piece.id });
      }
      const names = enemyEquipPieces.map(p => p.name).join(", ");
      addHistory(` Razziato da ${enemy.name}: ${names}`, "world");
      updateWorldQuests("equip_loot", { count: 1 });
    }

    // Bottino area specifico
    let _areaLootDenari = reward;
    areaLootObj = pickAreaLoot(_areaId, heroS.fortuna);
    if (areaLootObj) {
      const val = areaLootObj.value;
      w.denari += val;
      w.deniariTotaliGuadagnati += val;
      _areaLootDenari += val;
      _areaLootItemsCount++;
      const milestone = onTreasureFound(store.state, areaLootObj);
      combatLootItems.push({ kind: "treasure", name: areaLootObj.name, item: areaLootObj, value: val, milestone });
      updateWorldQuests("loot", { value: val });
      updateWorldQuests("denari", { value: val });
      if ((areaLootObj.rarity || 1) >= 4) updateWorldQuests("rare_find", {});
      if (!state.world.wq.unique_finds.includes(areaLootObj.id)) {
        state.world.wq.unique_finds.push(areaLootObj.id);
      }
      updateWorldQuests("unique_find", { id: areaLootObj.id });
      addHistory(` Trovato: ${areaLootObj.icon} ${areaLootObj.name} +${val} ${COIN}`, "world");
    }

    // Tracker streak vittorie
    w.wq.current_streak = (w.wq.current_streak || 0) + 1;
    updateWorldQuests("win_streak", { count: w.wq.current_streak });

    // Spedizione senza perdere PV
    if (result.heroHPFinal >= hpBefore) {
      updateWorldQuests("no_damage", {});
    }

    // Sopravvissuto con HP bassi (< 20% PV max)
    if (result.heroHPFinal > 0 && result.heroHPFinal / heroS.pvMax < 0.20) {
      updateWorldQuests("survived_low", {});
    }

    // Missioni area — kill & loot/denari
    const _killEvts = [
      { type: "kill", areaId: _areaId, enemyName: enemy.name, tags: enemy.tags || [] },
      { type: "loot", areaId: _areaId, lootCount: _areaLootItemsCount, denari: _areaLootDenari }
    ];
    if (enemy.isGod) {
      const _wp = store.state.world.worldProgress;
      if (!(_wp.deiSconfitti || []).includes(enemy.id)) {
        _killEvts.push({ type: "kill_god", areaId: "empireo", godId: enemy.id, enemyName: enemy.name });
        const _dl = EMPIREO_LOOT.find(l => l.godId === enemy.id);
        if (_dl && !(_wp.bottiniDivini || []).includes(_dl.id)) {
          _killEvts.push({ type: "loot_god", areaId: "empireo", lootId: _dl.id });
          combatLootItems.push({ kind: "treasure", name: _dl.name, item: _dl, value: _dl.value || 0 });
          if (_dl.value) updateWorldQuests("loot", { value: _dl.value });
          updateWorldQuests("rare_find", {});
          updateWorldQuests("unique_find", { id: _dl.id });
          addHistory(`✨ Bottino divino: ${_dl.name}`, "world");
        }
      }
    }
    updateAreaQuests(_killEvts);

    w.missioniLog.unshift({ tipo:"win", nome:enemy.name, denari:reward, t:Date.now() });
    addHistory(` Sconfitto ${enemy.name} +${reward} ${COIN}`, "combat");
  } else {
    w.wq.current_streak = 0;
    updateWorldQuests("win_streak", { count: 0, reset: true });
    w.missioniLog.unshift({ tipo:"lose", nome:enemy.name, denari:0, t:Date.now() });
    addHistory(` Sconfitto da ${enemy.name}`, "combat");
  }

  const unlockedTrophies = endMissionTrophyCapture() || [];
  if (unlockedTrophies.length > 0) combatLootItems.push(...unlockedTrophies);
  pendingLootPreview = combatLootItems.length > 0 ? combatLootItems : null;

  consumeRelicMissionCharge();
  if (state.history.length > 200) state.history = state.history.slice(0,200);
  if (w.missioniLog.length > 5) w.missioniLog = w.missioniLog.slice(0,5);
  save();

  showCombatModal(enemy, result, reward, loot, result.victory ? enemyEquip : null, areaLootObj, hpBefore);
}

/* ── Scoperta ── */
function executeDiscovery() {
  const state = store.state;
  const w = state.world;
  const heroS = getHeroStats();
  const tr = Math.random();
  const currentArea = w.worldProgress?.areaCorrente || "foresta";
  const discoveryLootItems = [];

  updateWorldQuests("discovery", {});
  updateWorldQuests("no_damage", {});

  if (tr < 0.20) {
    // Reliquia (20%)
    const rel = pickRelic();
    state.equipment.zaino.push({ id: rel.id, type: "relic" });
    discoveryLootItems.push({ kind: "relic", name: rel.name, item: rel, desc: rel.desc, value: 0 });
    updateWorldQuests("relic", {});
    if (rel.prezzo) updateWorldQuests("loot", { value: rel.prezzo });
    updateWorldQuests("rare_find", {});
    if (!state.world.wq.unique_finds.includes(rel.id)) {
      state.world.wq.unique_finds.push(rel.id);
    }
    updateWorldQuests("unique_find", { id: rel.id });
    updateAreaQuests([{ type: "loot", areaId: currentArea, lootCount: 1, denari: 0 }]);
    w.missioniLog.unshift({ tipo: "relic", nome: rel.name, denari: 0, t: Date.now() });
    addHistory(` Reliquia: ${rel.icon} ${rel.name} — ${rel.desc}`, "world");
  } else if (tr < 0.65) {
    // Bottino d'area / tesoro (45%)
    const aLoot = pickAreaLoot(currentArea, heroS.fortuna);
    if (aLoot) {
      const val = aLoot.value;
      w.denari += val;
      w.deniariTotaliGuadagnati += val;
      const milestone = onTreasureFound(state, aLoot);
      discoveryLootItems.push({ kind: "treasure", name: aLoot.name, item: aLoot, value: val, milestone });
      updateWorldQuests("loot", { value: val });
      updateWorldQuests("denari", { value: val });
      if ((aLoot.rarity || 1) >= 4) updateWorldQuests("rare_find", {});
      updateAreaQuests([{ type: "loot", areaId: currentArea, lootCount: 1, denari: val }]);
      if (!state.world.wq.unique_finds.includes(aLoot.id)) {
        state.world.wq.unique_finds.push(aLoot.id);
      }
      updateWorldQuests("unique_find", { id: aLoot.id });
      w.missioniLog.unshift({ tipo: "treasure", nome: aLoot.name, denari: val, t: Date.now() });
      addHistory(`Trovato: ${aLoot.name} +${val} ${COIN}`, "world");
    } else {
      const fallback = pickTreasureReward();
      if (fallback) discoveryLootItems.push(fallback);
    }
  } else {
    // Materiali per il Fabbro e la Forgia (35%)
    const areaMats = MATERIALS.filter(m => m.areaId === currentArea);
    if (areaMats.length > 0) {
      areaMats.sort((a, b) => a.rarity - b.rarity);
      const rareChance = Math.min(0.50, 0.35 + (heroS.fortuna || 0) * 0.003);
      const mat = (Math.random() < rareChance) ? areaMats[1] : areaMats[0];

      state.equipment.zaino.push({ id: mat.id, type: "material" });
      discoveryLootItems.push({ kind: "material", name: mat.name, item: mat, value: mat.value || 0 });
      updateWorldQuests("loot", { value: mat.value });
      if ((mat.rarity || 1) >= 4) updateWorldQuests("rare_find", {});
      if (!state.world.wq.unique_finds.includes(mat.id)) {
        state.world.wq.unique_finds.push(mat.id);
      }
      updateWorldQuests("unique_find", { id: mat.id });
      updateAreaQuests([{ type: "loot", areaId: currentArea, lootCount: 1, denari: 0 }]);
      w.missioniLog.unshift({ tipo: "material", nome: mat.name, denari: 0, t: Date.now() });
      addHistory(`Materiale trovato: ${mat.name} (${mat.value} ${COIN}) → zaino`, "world");
    } else {
      const fallback = pickTreasureReward();
      if (fallback) discoveryLootItems.push(fallback);
    }
  }

  const unlockedTrophies = endMissionTrophyCapture() || [];
  if (unlockedTrophies.length > 0) discoveryLootItems.push(...unlockedTrophies);

  consumeRelicMissionCharge();
  if (state.history.length > 200) state.history = state.history.slice(0,200);
  if (w.missioniLog.length > 5) w.missioniLog = w.missioniLog.slice(0,5);
  save();
  if (typeof window.__kaizen?.onAfterUpdate === "function") window.__kaizen.onAfterUpdate();
  if (discoveryLootItems.length > 0) {
    openLootPreviewModal(discoveryLootItems);
  }
}

function pickTreasureReward() {
  const state = store.state;
  const w = state.world;
  const heroS = getHeroStats();
  const t = pickTreasure();
  const fortunaBonus = 1 + (heroS.fortuna * 0.008);
  const v = Math.round(rnd(t.minV, t.maxV) * fortunaBonus);
  w.denari += v;
  w.deniariTotaliGuadagnati += v;
  const milestone = onTreasureFound(state, t);

  updateWorldQuests("loot", { value: v });
  updateWorldQuests("denari", { value: v });
  if ((t.rarity || 1) >= 4) updateWorldQuests("rare_find", {});
  const _areaLoot = store.state.world.worldProgress?.areaCorrente || "foresta";
  updateAreaQuests([{ type: "loot", areaId: _areaLoot, lootCount: 1, denari: v }]);

  if (!state.world.wq.unique_finds.includes(t.id)) {
    state.world.wq.unique_finds.push(t.id);
  }
  updateWorldQuests("unique_find", { id: t.id });

  w.missioniLog.unshift({ tipo:"treasure", nome:t.name, denari:v, t:Date.now() });
  addHistory(` ${t.name} +${v} ${COIN}`, "world");
  return { kind: "treasure", name: t.name, item: t, value: v, milestone };
}
