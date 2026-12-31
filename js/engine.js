/* ============================================================
 engine.js — logica XP, livelli, statistiche, reset,
 aggiornamento quest evoluzione
 KAIZEN v6.0
 ============================================================ */

import { store, save } from "./state.js";
import { HABITS, STAT_DEFS, rankTitles,
 QUEST_POOL_EVO, QUEST_POOL_WORLD,
 EQUIPMENT_POOL, RELICS,
 WORLD_AREAS, AREA_QUESTS, EMPIREO_GODS, EMPIREO_LOOT,
 getEnemiesForArea, getCoatingBonus } from "./data.js";
import { showToast, COIN } from "./ui.js";
import { AREA_QUEST_STORIES } from "./questStories.js";

/* ── Utility ── */
export function isDone(last) {
 return !!last && new Date().toDateString() === new Date(last).toDateString();
}

export function getWeekNumber(d) {
 const dc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
 dc.setUTCDate(dc.getUTCDate() + 4 - (dc.getUTCDay() || 7));
 const yearStart = new Date(Date.UTC(dc.getUTCFullYear(), 0, 1));
 return Math.ceil(((dc - yearStart) / 86400000 + 1) / 7);
}

export function habitLevel(hab) {
 return Math.floor((store.state.habits[hab]?.xp || 0) / 100);
}

export function habitXpInLevel(hab) {
 return (store.state.habits[hab]?.xp || 0) % 100;
}

/* ── Statistiche eroe calcolate ── */
export function getHeroStats() {
 const h = store.state.habits;
 const eq = store.state.equipment;
 const w = store.state.world;
 const now = Date.now();

 // Livelli base da abitudini
 const lvls = {};
 for (const hd of HABITS) lvls[hd.id] = habitLevel(hd.id);

 // Valori base
 let stats = {};
 for (const sd of STAT_DEFS) {
 stats[sd.id] = sd.formula(lvls[sd.habit] || 0);
 }

 // Bonus equipaggiamento (separando la quota attacco delle armi per calcolare la forza disarmata)
 const eqBonus = { attacco:0, difesa:0, velocita:0, destrezza:0, critico:0 };
 const weaponAtkBySlot = {};
 let armorAtk = 0;
 const dxObj = eq.equipped.mano_dx;
 const dxPiece = dxObj ? EQUIPMENT_POOL.find(e => e.id === (typeof dxObj === "string" ? dxObj : dxObj.id)) : null;
 const isTwoHanded = dxPiece?.handType === "2h";
 for (const slot of ["testa","torace","braccia","mano_dx","mano_sx","gambe"]) {
 if (slot === "mano_sx" && isTwoHanded) continue;
 const eqObj = eq.equipped[slot];
 if (!eqObj) continue;
 const id = typeof eqObj === "string" ? eqObj : eqObj.id;
 const dur = typeof eqObj === "string" ? 100 : (eqObj.dur !== undefined ? eqObj.dur : 100);
 const piece = EQUIPMENT_POOL.find(e => e.id === id);
 if (!piece) continue;
 const isWeapon = piece.handType === "1h" || piece.handType === "2h";
 let slotAtk = 0;
 for (const [k,v] of Object.entries(piece.bonus)) {
 const scaled = v >= 0 ? Math.ceil(v * (dur / 100)) : v;
 eqBonus[k] = (eqBonus[k] || 0) + scaled;
 if (k === "attacco") slotAtk += scaled;
 }
 if (eqObj.rivestimento) {
 const cBonus = getCoatingBonus(eqObj.rivestimento, slot, piece);
 if (cBonus) {
 for (const [k, v] of Object.entries(cBonus)) {
 eqBonus[k] = (eqBonus[k] || 0) + v;
 if (k === "attacco") slotAtk += v;
 }
 }
 }
 if (isWeapon) {
 weaponAtkBySlot[slot] = slotAtk;
 } else {
 armorAtk += slotAtk;
 }
 }

 // Bonus reliquie attive
 const relBonus = {};
 for (const ra of (w.reliquieAttive || [])) {
 if (!(typeof ra.remaining === "number" ? ra.remaining > 0 : (ra.expiry && now < ra.expiry))) continue;
 const rel = RELICS.find(r => r.id === ra.id);
 if (!rel) continue;
 relBonus[rel.stat] = (relBonus[rel.stat] || 0) + rel.bonus; break;
 }

 // Applica bonus equipaggiamento
 let forzaDisarmato = Math.max(1, stats.forza + armorAtk);
 stats.forza = Math.max(1, stats.forza + (eqBonus.attacco || 0));
 stats.velocita = Math.max(1, stats.velocita + (eqBonus.velocita || 0)); stats.destrezza = Math.max(0, Math.min(75, stats.destrezza + (eqBonus.destrezza || 0)));
 stats.critico = Math.max(0, Math.min(80, stats.critico + (eqBonus.critico || 0)));
 let bonusDifesa = Math.max(0, eqBonus.difesa || 0);

  // Applica bonus reliquie
  for (const [stat, mult] of Object.entries(relBonus)) {
    if (stat === "difesa") { bonusDifesa = Math.floor(bonusDifesa * (1 + mult)); } else if (stats[stat] !== undefined) {
      if (stat === "forza") {
        forzaDisarmato = Math.floor(forzaDisarmato * (1 + mult));
      }
      const newVal = stats[stat] * (1 + mult);
      if (stat === "destrezza" || stat === "critico") {
        stats[stat] = newVal; // I decimali verranno arrotondati dopo
      } else {
        stats[stat] = Math.floor(newVal);
      }
    }
  }

 // Sconto carisma (%)
 const shopDiscount = Math.min(60, stats.carisma);

 // Arrotonda destrezza e critico alla prima cifra decimale
 if (stats.destrezza !== undefined) stats.destrezza = Math.round(stats.destrezza * 10) / 10;
 if (stats.critico !== undefined) stats.critico = Math.round(stats.critico * 10) / 10;

 return {
 ...stats,
 forzaDisarmato,
 weaponAtkBySlot,
 bonusDifesa,
 eqBonus,
 relBonus,
 shopDiscount,
 pvMax: stats.costituzione,
 paMax: stats.sopravvivenza,
 };
}

/* ── Rango dell'eroe (media livelli abitudini) ── */
export function getHeroRank() {
 let total = 0;
 for (const hd of HABITS) total += habitLevel(hd.id);
 return Math.floor(total / HABITS.length);
}

/* ── Avanzamento continuo dal grado attuale al successivo [0 .. 0.999] ── */
export function getHeroRankProgress() {
 let totalLevels = 0;
 let fracSum = 0;
 for (const hd of HABITS) {
   const xp = Math.max(0, store.state.habits[hd.id]?.xp || 0);
   totalLevels += Math.floor(xp / 100);
   fracSum += (xp % 100) / 100;
 }
 const rank = Math.floor(totalLevels / HABITS.length);
 const step = totalLevels - rank * HABITS.length;
 const avgFrac = fracSum / HABITS.length;
 const progress = Math.max(0, Math.min(0.999, (step + avgFrac) / HABITS.length));
 return { rank, progress, step, total: HABITS.length };
}

/* ── Giorni trascorsi dall'inizio della run ── */
export function getRunDays() {
 const startMs = store.state.runStartDate || Date.now();
 const s = new Date(startMs);
 const startMid = new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime();
 const now = new Date();
 const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
 const diffDays = Math.floor((todayMid - startMid) / 86400000);
 return Math.max(1, diffDays + 1);
}

export function getRankTitle(rank) {
 let title = rankTitles[0].t;
 for (const rt of rankTitles) { if (rank >= rt.r) title = rt.t; }
 return title;
}

/* ── Disciplina (streak giornaliera che modifica XP e malus dal giorno successivo) ── */
export function getDisciplinaModifier() {
 const s = store.state.disciplina?.streak || 0;
 return Math.max(-5, Math.min(5, s));
}

export function isDisciplinaFailedToday() {
 const today = new Date().toDateString();
 return store.state.disciplina?.failedDate === today;
}

export function failDisciplina() {
 checkEndOfDay();
 const state = store.state;
 if (!state.disciplina) {
   state.disciplina = { streak: 0, failedDate: null, sinceDate: new Date().toDateString() };
 }
 const today = new Date().toDateString();
 if (state.disciplina.failedDate === today) return;
 state.disciplina.failedDate = today;

 showToast("✕ Disciplina mancata");
 addHistory("✕ DISCIPLINA mancata", "habit");
 if (state.history.length > 200) state.history = state.history.slice(0, 200);
 save();

 if (typeof window.__kaizen?.onAfterUpdate === "function") {
   window.__kaizen.onAfterUpdate();
 }
}

/* ── Reset fine giornata ── */
export function checkEndOfDay() {
 const state = store.state;
 if (!state.disciplina || typeof state.disciplina !== "object") {
   state.disciplina = { streak: 0, failedDate: null, sinceDate: new Date().toDateString() };
 }
 const today = new Date().toDateString();
 if (state.lastDayCheck && state.lastDayCheck !== today) {
 const discModYesterday = getDisciplinaModifier();
 const oblioLoss = Math.max(0, 5 - discModYesterday);
 let missed = 0;
 for (const hd of HABITS) {
 const h = state.habits[hd.id];
 if (!h) continue;
 const lastDay = h.last ? new Date(h.last).toDateString() : null;
 if (lastDay !== state.lastDayCheck) {
 h.xp = Math.max(0, h.xp - oblioLoss);
 h.streak = 0;
 h.result = null;
 missed++;
 } else {
 h.result = null; // reset per nuovo giorno
 }
 }
 if (missed > 0) {
 addHistory(` OBLIO: ${missed} abitudini dimenticate. -${missed * oblioLoss}XP totali`, "system");
 }

 // Valuta l'esito di DISCIPLINA del giorno appena concluso: l'effetto vale da oggi
 if (state.disciplina.sinceDate !== today) {
   const prevStreak = state.disciplina.streak || 0;
   const failedYesterday = state.disciplina.failedDate === state.lastDayCheck;
   if (failedYesterday) {
     state.disciplina.streak = prevStreak < 0 ? prevStreak - 1 : -1;
   } else {
     state.disciplina.streak = prevStreak > 0 ? prevStreak + 1 : 1;
   }
 }
 if (state.disciplina.failedDate && state.disciplina.failedDate !== today) {
   state.disciplina.failedDate = null;
 }
 }
 state.lastDayCheck = today;
 save();
}

const QUEST_DIFFICULTY_ORDER = ["facile", "medio", "difficile"];
export const QUEST_REWARD_BY_DIFFICULTY = {
  facile:    { xp: 10, denari: 40 },
  medio:     { xp: 15, denari: 75 },
  difficile: { xp: 25, denari: 125 },
};

/**
 * Verifica se una quest settimanale del Mondo Esterno è completabile nelle aree attualmente sbloccate.
 */
export function isWorldQuestEligibleForAreas(q, unlockedAreaIds = ["foresta"]) {
  const areas = Array.isArray(unlockedAreaIds) && unlockedAreaIds.length ? unlockedAreaIds : ["foresta"];
  const enemies = areas.flatMap(a => getEnemiesForArea(a));
  if (q.type === "kills_tag") {
    return enemies.some(e => {
      const et = e.tags || [];
      return (q.tag && et.includes(q.tag)) || (q.tags && q.tags.some(t => et.includes(t)));
    });
  }
  if (q.type === "kills_lvl") {
    return enemies.some(e => (e.lvl || 0) >= (q.minLvl || 0));
  }
  if (q.type === "kills_human") {
    return enemies.some(e => !!e.human);
  }
  if (q.type === "unique_enemies") {
    return new Set(enemies.map(e => e.id)).size >= (q.target || 1);
  }
  return true;
}

/**
 * Estrae 3 quest settimanali in ordine fisso: 1 facile, 1 media, 1 difficile.
 */
export function pickWeeklyQuestsByDifficulty(pool, randFn = Math.random) {
  const picked = [];
  const usedIds = new Set();
  for (const diff of QUEST_DIFFICULTY_ORDER) {
    const candidates = pool.filter(q => q.difficulty === diff && !usedIds.has(q.id));
    const source = candidates.length ? candidates : pool.filter(q => !usedIds.has(q.id));
    if (!source.length) continue;
    const chosen = source[Math.floor(randFn() * source.length)];
    picked.push(chosen);
    usedIds.add(chosen.id);
  }
  return picked;
}

/* ── Refresh missioni settimanali ── */
export function refreshQuests() {
  const state = store.state;
  const curWeek = getWeekNumber(new Date());
  if (state.lastQuestWeek === curWeek) {
    // Sincronizza definizioni testuali e parametri con il pool aggiornato
    if (Array.isArray(state.activeQuestsEvo)) {
      state.activeQuestsEvo = state.activeQuestsEvo.map(q => {
        const def = QUEST_POOL_EVO.find(p => p.id === q.id);
        if (!def) return q;
        const merged = { ...q, ...def };
        if (merged.completed) merged.progress = merged.target;
        else merged.progress = Math.min(merged.target, merged.progress || 0);
        return merged;
      });
    }
    if (Array.isArray(state.activeQuestsWorld)) {
      state.activeQuestsWorld = state.activeQuestsWorld.map(q => {
        const def = QUEST_POOL_WORLD.find(p => p.id === q.id);
        if (!def) return q;
        const merged = { ...q, ...def };
        if (merged.type === "unique_enemies" || merged.type === "unique_finds") {
          if (!Array.isArray(merged.seenIds)) merged.seenIds = [];
        }
        if (merged.type === "unique_enemies" && Array.isArray(state.world?.wq?.unique_enemies)) {
          for (const eid of state.world.wq.unique_enemies) {
            if (!merged.seenIds.includes(eid)) merged.seenIds.push(eid);
          }
        }
        if ((merged.type === "unique_enemies" || merged.type === "unique_finds") && Array.isArray(merged.seenIds) && merged.seenIds.length > (merged.progress || 0)) {
          merged.progress = Math.min(merged.target, merged.seenIds.length);
        }
        if (merged.completed) merged.progress = merged.target;
        else merged.progress = Math.min(merged.target, merged.progress || 0);
        return merged;
      });
      save();
    }
    return;
  }

  // Reset flag bonus settimanali e tracker settimanali mondo
  state._evoAllDone = false;
  state._worldAllDone = false;
  if (state.world?.wq) {
    state.world.wq.unique_finds = [];
    state.world.wq.unique_enemies = [];
    state.world.wq.current_streak = 0;
  }

  // Evoluzione: 1 facile, 1 media, 1 difficile in quest'ordine
  state.activeQuestsEvo = pickWeeklyQuestsByDifficulty(QUEST_POOL_EVO)
    .map(q => ({ ...q, progress: 0, completed: false, habitCounts: {} }));

  // Mondo: filtrate sulle aree sbloccate, 1 facile, 1 media, 1 difficile in quest'ordine
  const unlockedAreas = state.world?.worldProgress?.areeSbloccate || ["foresta"];
  const eligibleWorldPool = QUEST_POOL_WORLD.filter(q => isWorldQuestEligibleForAreas(q, unlockedAreas));
  state.activeQuestsWorld = pickWeeklyQuestsByDifficulty(eligibleWorldPool)
    .map(q => ({ ...q, progress: 0, completed: false, seenIds: [] }));

  state.lastQuestWeek = curWeek;
  addHistory(" Nuove Quest Settimanali Disponibili!", "system");
  save();
}

/* ── Aggiorna progresso quest evoluzione ── */
export function updateEvoQuests(habitId, count = 1) {
  const state = store.state;
  let anyCompleted = false;

  for (const q of state.activeQuestsEvo) {
    if (q.completed) continue;
    if (!q.habitCounts) q.habitCounts = {};

    let updated = false;

    if (q.type === "total") {
      q.progress = Math.min(q.target, (q.progress || 0) + count);
      updated = true;
    } else if (q.type === "habit" && q.habit === habitId) {
      q.progress = Math.min(q.target, (q.progress || 0) + count);
      updated = true;
    } else if (q.type === "multi" && q.habits?.includes(habitId)) {
      q.habitCounts[habitId] = (q.habitCounts[habitId] || 0) + count;
      if (q.each) {
        let sum = 0;
        for (const hid of q.habits) {
          sum += Math.min(q.each, q.habitCounts[hid] || 0);
        }
        q.progress = Math.min(q.target, sum);
      } else {
        q.progress = Math.min(q.target, (q.progress || 0) + count);
      }
      updated = true;
    } else if (q.type === "all_once" || q.type === "all_twice" || q.type === "all_three" || q.type === "all_five") {
      const cap = q.type === "all_once" ? 1 : (q.type === "all_twice" ? 2 : (q.type === "all_three" ? 3 : 5));
      q.habitCounts[habitId] = (q.habitCounts[habitId] || 0) + count;
      let sum = 0;
      for (const hd of HABITS) {
        sum += Math.min(cap, q.habitCounts[hd.id] || 0);
      }
      q.progress = Math.min(q.target, sum);
      updated = true;
    } else if (q.type === "variety5") {
      const minHabits = q.minHabits || 6;
      const minEach = q.minEach || 3;
      q.habitCounts[habitId] = (q.habitCounts[habitId] || 0) + count;
      const topCounts = HABITS
        .map(hd => Math.min(minEach, q.habitCounts[hd.id] || 0))
        .sort((a, b) => b - a)
        .slice(0, minHabits);
      q.progress = Math.min(q.target, topCounts.reduce((s, v) => s + v, 0));
      updated = true;
    } else if (q.type === "perfect_day") {
      /* gestito separatamente in completePerfectDayQuests */
    }

    if (updated && q.progress >= q.target && !q.completed) {
      q.completed = true;
      anyCompleted = true;
      grantQuestReward(q, "evo");
    }
  }

  // Controlla se tutte e 3 le evo sono completate
  checkAllEvoComplete();
  return anyCompleted;
}

function revertEvoQuests(habitId) {
  const state = store.state;
  for (const q of state.activeQuestsEvo || []) {
    if (q.completed) continue;
    if (!q.habitCounts) q.habitCounts = {};
    if (q.type === "total") {
      q.progress = Math.max(0, (q.progress || 0) - 1);
    } else if (q.type === "habit" && q.habit === habitId) {
      q.progress = Math.max(0, (q.progress || 0) - 1);
    } else if (q.type === "multi" && q.habits?.includes(habitId)) {
      q.habitCounts[habitId] = Math.max(0, (q.habitCounts[habitId] || 0) - 1);
      if (q.each) {
        let sum = 0;
        for (const hid of q.habits) sum += Math.min(q.each, q.habitCounts[hid] || 0);
        q.progress = Math.min(q.target, sum);
      } else {
        q.progress = Math.max(0, (q.progress || 0) - 1);
      }
    } else if (q.type === "all_once" || q.type === "all_twice" || q.type === "all_three" || q.type === "all_five") {
      const cap = q.type === "all_once" ? 1 : (q.type === "all_twice" ? 2 : (q.type === "all_three" ? 3 : 5));
      q.habitCounts[habitId] = Math.max(0, (q.habitCounts[habitId] || 0) - 1);
      let sum = 0;
      for (const hd of HABITS) sum += Math.min(cap, q.habitCounts[hd.id] || 0);
      q.progress = Math.min(q.target, sum);
    } else if (q.type === "variety5") {
      const minHabits = q.minHabits || 6;
      const minEach = q.minEach || 3;
      q.habitCounts[habitId] = Math.max(0, (q.habitCounts[habitId] || 0) - 1);
      const topCounts = HABITS
        .map(hd => Math.min(minEach, q.habitCounts[hd.id] || 0))
        .sort((a, b) => b - a)
        .slice(0, minHabits);
      q.progress = Math.min(q.target, topCounts.reduce((s, v) => s + v, 0));
    }
  }
}

export function completePerfectDayQuests() {
  const state = store.state;
  for (const q of state.activeQuestsEvo) {
    if (q.completed || q.type !== "perfect_day") continue;
    q.progress = Math.min(q.target, q.progress + 1);
    if (q.progress >= q.target) {
      q.completed = true;
      grantQuestReward(q, "evo");
    }
  }
  checkAllEvoComplete();
}

function checkAllEvoComplete() {
  const state = store.state;
  if (state.activeQuestsEvo.length > 0 &&
    state.activeQuestsEvo.every(q => q.completed) &&
    !state._evoAllDone) {
    state._evoAllDone = true;
    // +20 XP a tutte le abitudini
    for (const hd of HABITS) {
      if (state.habits[hd.id]) state.habits[hd.id].xp += 20;
    }
    addHistory(" TUTTE LE QUEST EVOLUZIONE COMPLETATE! +20 XP", "quest");
    showToast(" Tutte le Quest Evoluzione! +20 XP");
  }
}

export function checkAllWorldComplete() {
  const state = store.state;
  if (state.activeQuestsWorld.length > 0 &&
    state.activeQuestsWorld.every(q => q.completed) &&
    !state._worldAllDone) {
    state._worldAllDone = true;
    for (const hd of HABITS) {
      if (state.habits[hd.id]) state.habits[hd.id].xp += 20;
    }
    addHistory(" TUTTE LE QUEST ESPLORAZIONE COMPLETATE! +20 XP", "quest");
    showToast(" Tutte le Quest Esplorazione! +20 XP");
  }
}

let _missionTrophyCollector = null;

export function beginMissionTrophyCapture(targetArr) {
  _missionTrophyCollector = targetArr;
}

export function endMissionTrophyCapture() {
  const res = _missionTrophyCollector;
  _missionTrophyCollector = null;
  if (!Array.isArray(res) || res.length <= 1) return res;
  const regular = res.filter(x => x?.kind !== "quest_story");
  const stories = res
    .filter(x => x?.kind === "quest_story")
    .sort((a, b) => (a.isFinal ? 1 : 0) - (b.isFinal ? 1 : 0));
  return [...regular, ...stories];
}

function grantQuestReward(q, type) {
  const state = store.state;
  // Incrementa contatore trofeo
  const newCount = (state.trophies[q.id] || 0) + 1;
  state.trophies[q.id] = newCount;

  // Ricompensa base scalata sulla difficoltà (non mostrata in UI) + bonus trofeo
  const rewardCfg = QUEST_REWARD_BY_DIFFICULTY[q.difficulty] || QUEST_REWARD_BY_DIFFICULTY.medio;
  const trophyXpBonus = (q.id !== "day_perfect") ? newCount : 0;
  const totalXpPerHabit = rewardCfg.xp + trophyXpBonus;
  const denariReward = rewardCfg.denari;

  // XP base + bonus trofeo a tutte le abitudini
  for (const hd of HABITS) {
    if (state.habits[hd.id]) state.habits[hd.id].xp += totalXpPerHabit;
  }
  // Denari
  state.world.denari += denariReward;

  addHistory(`🏆 Quest completata: ${q.text} — +${totalXpPerHabit} XP, +${denariReward} ${COIN}`, "quest");
  if (_missionTrophyCollector) {
    _missionTrophyCollector.push({
      kind: "trophy",
      id: q.id,
      name: q.text,
      value: denariReward,
      xp: totalXpPerHabit
    });
  } else {
    showToast(`🏆 ${q.text}! +${totalXpPerHabit} XP, +${denariReward} ${COIN}`);
  }
}

/* ── Aggiorna progresso quest mondo esterno ── */
export function updateWorldQuests(type, payload = {}) {
  const state = store.state;
  for (const q of state.activeQuestsWorld) {
    if (q.completed) continue;
    let hit = false;
    let inc = payload.count || 1;

    switch (q.type) {
      case "kills_any":
        if (type === "kill") hit = true;
        break;
      case "kills_tag":
        if (type === "kill") {
          const eTags = payload.tags || [];
          if ((q.tag && eTags.includes(q.tag)) || (q.tags && q.tags.some(t => eTags.includes(t)))) {
            hit = true;
          }
        }
        break;
      case "kills_lvl":
        if (type === "kill" && payload.lvl >= (q.minLvl || 0)) hit = true;
        break;
      case "kills_human":
        if (type === "kill" && payload.human) hit = true;
        break;
      case "loot_value":
        if (type === "loot" && (payload.value || 0) > 0) {
          inc = payload.value;
          hit = true;
        }
        break;
      case "missions_total":
        if (type === "mission") hit = true;
        break;
      case "discoveries":
        if (type === "discovery") hit = true;
        break;
      case "relics_found":
        if (type === "relic") hit = true;
        break;
      case "fled":
        if (type === "fled") hit = true;
        break;
      case "denari_earned":
        if (type === "denari" && (payload.value || 0) > 0) {
          inc = payload.value;
          hit = true;
        }
        break;
      case "combats_total":
        if (type === "combat") hit = true;
        break;
      case "equip_looted":
        if (type === "equip_loot") hit = true;
        break;
      case "win_streak":
        if (type === "win_streak") {
          if (payload.reset) {
            q.progress = 0;
          } else {
            q.progress = Math.min(q.target, payload.count || 0);
            if (q.progress >= q.target && !q.completed) {
              q.completed = true;
              grantQuestReward(q, "world");
              checkAllWorldComplete();
            }
          }
        }
        break;
      case "survived_low_hp":
        if (type === "survived_low") hit = true;
        break;
      case "no_damage_missions":
        if (type === "no_damage") hit = true;
        break;
      case "rare_finds":
        if (type === "rare_find") hit = true;
        break;
      case "unique_finds":
        if (type === "unique_find") {
          if (payload.id) {
            if (!q.seenIds) q.seenIds = [];
            if (!q.seenIds.includes(payload.id)) {
              q.seenIds.push(payload.id);
              inc = 1;
              hit = true;
            }
          } else {
            inc = 1;
            hit = true;
          }
        }
        break;
      case "unique_enemies":
        if (type === "unique_enemy" || type === "unique_enemies") {
          const eId = payload.id || payload.enemyId;
          if (!Array.isArray(q.seenIds)) q.seenIds = [];
          if (eId) {
            if (!q.seenIds.includes(eId)) {
              q.seenIds.push(eId);
              inc = 1;
              hit = true;
            }
          } else {
            inc = 1;
            hit = true;
          }
        }
        break;
    }

    if (hit) {
      q.progress = Math.min(q.target, (q.progress || 0) + inc);
      if ((q.type === "unique_enemies" || q.type === "unique_finds") && Array.isArray(q.seenIds) && q.seenIds.length > q.progress) {
        q.progress = Math.min(q.target, q.seenIds.length);
      }
      if (q.progress >= q.target && !q.completed) {
        q.completed = true;
        grantQuestReward(q, "world");
        checkAllWorldComplete();
      }
      save();
    }
  }
}

/* ── updateXP: click abitudine ── */
export function updateXP(habitId, isPos) {
 checkEndOfDay();
 const state = store.state;
 const h = state.habits[habitId];
 if (!h) return;
 const now = new Date();
 const prevLast = h.last ?? null;
 const prevResult = h.result ?? null;
 const prevStreak = h.streak || 0;
 const prevXp = h.xp || 0;
 const discMod = getDisciplinaModifier();
 let xpGain = 10;

 if (isPos && h.last) {
 // Streak: abitudine completata il giorno precedente
 const yest = new Date(); yest.setDate(yest.getDate() - 1);
 if (new Date(h.last).toDateString() === yest.toDateString()) {
 xpGain = 15;
 h.streak = (h.streak || 0) + 1;
 } else {
 h.streak = 1;
 }
 }

 xpGain = Math.max(0, xpGain + discMod);

 if (isPos) {
 const lvlBefore = habitLevel(habitId);
 h.xp += xpGain;
 h.last = now.getTime();
 h.result = "done";
 h._todayUndo = {
  day: now.toDateString(),
  prevLast,
  prevResult,
  prevStreak,
  xpDelta: h.xp - prevXp,
  goldDelta: 2,
  evoQuestInc: 1,
 };
 const lvlAfter = habitLevel(habitId);
 state.world.denari += 2;

 showToast(`+${xpGain} XP — ${HABITS.find(x=>x.id===habitId)?.label}`);

 if (lvlAfter > lvlBefore) {
 showToast(`${HABITS.find(x=>x.id===habitId)?.label} — Livello ${lvlAfter}!`);
 addHistory(`${HABITS.find(x=>x.id===habitId)?.label} sale al Livello ${lvlAfter}!`, "habit");
 }

 // Aggiorna quest evoluzione
 updateEvoQuests(habitId, 1);

 // Controlla giornata perfetta:
 // TUTTE le abitudini devono essere completate oggi con result="done"
 // Se anche solo una è "failed" oggi, il trofeo non si vince
 const allMarkedToday = HABITS.every(hd => isDone(state.habits[hd.id]?.last));
 const anyFailed = isDisciplinaFailedToday() || HABITS.some(hd => {
 const hx = state.habits[hd.id];
 return isDone(hx?.last) && hx?.result === "failed";
 });
 if (allMarkedToday && !anyFailed) {
 // Evita di assegnare il trofeo più volte nella stessa giornata
 const todayStr = new Date().toDateString();
 if (state._lastPerfectDayStr !== todayStr) {
 state._lastPerfectDayStr = todayStr;
 state.trophies["day_perfect"] = (state.trophies["day_perfect"] || 0) + 1;
 state.lastPerfectDate = Date.now();
 for (const hd of HABITS) state.habits[hd.id].xp += 5;
 state.world.denari += 8;
 addHistory(`GIORNATA PERFETTA! +5 XP +8 ${COIN}`, "habit");
 showToast("Giornata Perfetta! +5 XP!");
 completePerfectDayQuests();
 }
 }

 addHistory(`+${xpGain}XP: ${HABITS.find(x=>x.id===habitId)?.label}`, "habit");
 } else {
 const xpLoss = Math.max(0, 5 - discMod);
 h.xp = Math.max(0, h.xp - xpLoss);
 h.last = now.getTime();
 h.result = "failed";
 h.streak = 0;
 h._todayUndo = {
  day: now.toDateString(),
  prevLast,
  prevResult,
  prevStreak,
  xpDelta: h.xp - prevXp,
  goldDelta: 0,
  evoQuestInc: 0,
 };
 showToast(`-${xpLoss} XP — ${HABITS.find(x=>x.id===habitId)?.label}`);
 addHistory(`-${xpLoss}XP: ${HABITS.find(x=>x.id===habitId)?.label}`, "habit");
 }

 if (state.history.length > 200) state.history = state.history.slice(0, 200);
 save();

 if (typeof window.__kaizen?.onAfterUpdate === "function") {
 window.__kaizen.onAfterUpdate();
 }
}

/** Resetta un'abitudine già marcata oggi (toccando il suo rombo verde/rosso) */
export function resetHabitToday(habitId) {
 const state = store.state;
 const h = state.habits[habitId];
 if (!h || !isDone(h.last)) return;
 if (h.result !== "done" && h.result !== "failed") return;

 const todayStr = new Date().toDateString();
 const undo = h._todayUndo && h._todayUndo.day === todayStr ? h._todayUndo : null;
 const label = HABITS.find(x => x.id === habitId)?.label || habitId;

 if (undo) {
  h.xp = Math.max(0, (h.xp || 0) - (undo.xpDelta || 0));
  if (undo.goldDelta) {
   state.world.denari = Math.max(0, (state.world.denari || 0) - undo.goldDelta);
  }
  if (undo.evoQuestInc) revertEvoQuests(habitId);
  h.last = undo.prevLast ?? null;
  h.result = undo.prevResult ?? null;
  h.streak = undo.prevStreak || 0;
  delete h._todayUndo;
 } else {
  const discMod = getDisciplinaModifier();
  if (h.result === "done") {
   const xpRev = Math.max(0, 10 + discMod);
   h.xp = Math.max(0, (h.xp || 0) - xpRev);
   state.world.denari = Math.max(0, (state.world.denari || 0) - 2);
   h.streak = Math.max(0, (h.streak || 0) - 1);
   revertEvoQuests(habitId);
  } else {
   const xpRev = Math.max(0, 5 - discMod);
   h.xp = (h.xp || 0) + xpRev;
  }
  h.last = null;
  h.result = null;
 }

 showToast(`↺ ${label} resettata`);
 addHistory(`Reset abitudine: ${label}`, "habit");
 if (state.history.length > 200) state.history = state.history.slice(0, 200);
 save();

 if (typeof window.__kaizen?.onAfterUpdate === "function") {
  window.__kaizen.onAfterUpdate();
 }
}


/* ══════════════════════════════════════════════════════════
 AREA QUESTS — Missioni permanenti per area
══════════════════════════════════════════════════════════ */

/** Restituisce (o inizializza) il tracker missioni di un'area */
function getAreaMissions(wp, areaId) {
  if (!wp.missioniPerArea[areaId]) wp.missioniPerArea[areaId] = {};
  const pool = AREA_QUESTS[areaId] || [];
  for (const q of pool) {
    if (!wp.missioniPerArea[areaId][q.id]) {
      wp.missioniPerArea[areaId][q.id] = { progress: 0, completed: false };
    }
  }
  return wp.missioniPerArea[areaId];
}

/** Controlla se tutte le missioni di un'area sono completate e sblocca la successiva */
function checkAreaUnlock(wp, areaId) {
  const pool = AREA_QUESTS[areaId] || [];
  const tracker = wp.missioniPerArea[areaId] || {};
  const allDone = pool.every(q => tracker[q.id]?.completed);
  if (!allDone) return;
  const area = WORLD_AREAS.find(a => a.id === areaId);
  if (!area?.sblocca) return;
  if (!wp.areeSbloccate.includes(area.sblocca)) {
    wp.areeSbloccate.push(area.sblocca);
    addHistory(`Nuova zona sbloccata: ${WORLD_AREAS.find(a=>a.id===area.sblocca)?.name}!`, "quest");
    showToast(`✨ Zona sbloccata: ${WORLD_AREAS.find(a=>a.id===area.sblocca)?.name}!`);
  }
}

/** Aggiorna una singola missione area e completa se raggiunge il target */
function tickAreaQuest(wp, areaId, questId, inc) {
  const missions = getAreaMissions(wp, areaId);
  const q = (AREA_QUESTS[areaId] || []).find(x => x.id === questId);
  if (!q) return;
  const t = missions[questId];
  if (t.completed) return;
  t.progress = Math.min(q.target, t.progress + inc);
  if (t.progress >= q.target) {
    t.completed = true;
    grantAreaQuestReward(q, areaId);
    checkAreaUnlock(wp, areaId);
  }
}

function grantAreaQuestReward(q, areaId) {
  const state = store.state;
  // Ricompense base per missione area
  const xpBonus = areaId === "empireo" ? 50 : 20;
  const goldBonus = areaId === "empireo" ? 500 : 100;
  for (const hd of HABITS) {
    if (state.habits[hd.id]) state.habits[hd.id].xp += xpBonus;
  }
  state.world.denari += goldBonus;
  if (q.trophy) {
    state.world.worldProgress.trofeiEmpirei.push(q.id);
    addHistory(`🏆 TROFEO: ${q.title}! +${xpBonus} XP +${goldBonus} ${COIN}`, "quest");
    showToast(`🏆 ${q.title}!`);
    if (q.final) {
      state.world.worldProgress.gameCompleted = true;
      addHistory("⚜️ KAIZEN COMPLETATO — Mortale Asceso!", "quest");
      showToast("⚜️ KAIZEN COMPLETATO!");
    }
  } else {
    addHistory(`✅ Missione: ${q.title} — +${xpBonus} XP +${goldBonus} ${COIN}`, "quest");
    showToast(`✅ ${q.title}! +${xpBonus} XP`);
  }

  const story = AREA_QUEST_STORIES[q.id];
  if (_missionTrophyCollector && story?.outro) {
    const areaCfg = WORLD_AREAS.find(a => a.id === areaId);
    _missionTrophyCollector.push({
      kind: "quest_story",
      id: q.id,
      areaId,
      areaName: areaCfg?.name || "",
      areaColor: areaCfg?.color || "",
      name: q.title,
      intro: story.intro || "",
      outro: story.outro,
      xpBonus,
      goldBonus,
      isFinal: !!q.final,
    });
  }
}

function ensureWorldProgress(state) {
  if (!state.world.worldProgress) {
    state.world.worldProgress = {
      areaCorrente: "foresta",
      areeSbloccate: ["foresta"],
      missioniPerArea: {},
      deniariPerArea: {},
      spedizioniPerArea: {},
      uccisioniPerAreaEnemyName: {},
      lottiPerArea: {},
      deiSconfitti: [],
      bottiniDivini: [],
      trofeiEmpirei: [],
      gameCompleted: false,
    };
  }
  const wp = state.world.worldProgress;
  if (!wp.missioniPerArea)           wp.missioniPerArea = {};
  if (!wp.deniariPerArea)            wp.deniariPerArea = {};
  if (!wp.spedizioniPerArea)         wp.spedizioniPerArea = {};
  if (!wp.uccisioniPerAreaEnemyName) wp.uccisioniPerAreaEnemyName = {};
  if (!wp.lottiPerArea)              wp.lottiPerArea = {};
  if (!wp.deiSconfitti)              wp.deiSconfitti = [];
  if (!wp.bottiniDivini)             wp.bottiniDivini = [];
  if (!wp.trofeiEmpirei)             wp.trofeiEmpirei = [];
  return wp;
}

function countDefeatedInArea(state, wp, areaId) {
  const areaEnemies = getEnemiesForArea(areaId);
  const abbattuti = state.world?.nemiciAbbattuti || {};
  const byName = wp.uccisioniPerAreaEnemyName?.[areaId] || {};
  let count = 0;
  for (const e of areaEnemies) {
    if ((abbattuti[e.id] || 0) > 0 || (byName[e.name] || 0) > 0) {
      count++;
    }
  }
  return count;
}

function setAreaQuestProgress(wp, areaId, q, value, grantReward = true) {
  const missions = getAreaMissions(wp, areaId);
  const t = missions[q.id];
  if (!t || t.completed) return;
  t.progress = Math.min(q.target, Math.max(0, value));
  if (t.progress >= q.target) {
    t.completed = true;
    if (grantReward) grantAreaQuestReward(q, areaId);
    checkAreaUnlock(wp, areaId);
  }
}

/**
 * Allinea le missioni di area alle definizioni correnti (v2) e sincronizza il bestiario.
 */
export function ensureAreaQuestsSynced() {
  const state = store.state;
  const wp = ensureWorldProgress(state);
  let dirty = false;

  if (wp.areaQuestsVersion !== 2) {
    wp.areaQuestsVersion = 2;
    for (const area of WORLD_AREAS) {
      if (area.id === "empireo") continue;
      const pool = AREA_QUESTS[area.id] || [];
      const alreadyPassed = Boolean(area.sblocca && (wp.areeSbloccate || []).includes(area.sblocca));
      wp.missioniPerArea[area.id] = {};
      const missions = getAreaMissions(wp, area.id);
      for (const q of pool) {
        if (alreadyPassed) {
          missions[q.id] = { progress: q.target, completed: true };
          continue;
        }
        let val = 0;
        if (q.type === "denari_area") val = wp.deniariPerArea[area.id] || 0;
        else if (q.type === "loot_area") val = wp.lottiPerArea[area.id] || 0;
        else if (q.type === "kills_name") val = wp.uccisioniPerAreaEnemyName[area.id]?.[q.enemy] || 0;
        else if (q.type === "bestiary_area") val = countDefeatedInArea(state, wp, area.id);
        setAreaQuestProgress(wp, area.id, q, val, false);
      }
    }
    dirty = true;
  } else {
    for (const area of WORLD_AREAS) {
      if (area.id === "empireo") continue;
      const pool = AREA_QUESTS[area.id] || [];
      const bQuest = pool.find(q => q.type === "bestiary_area");
      if (!bQuest) continue;
      const missions = getAreaMissions(wp, area.id);
      const t = missions[bQuest.id];
      if (!t || t.completed) continue;
      const defeated = Math.min(bQuest.target, countDefeatedInArea(state, wp, area.id));
      if (defeated > t.progress) {
        setAreaQuestProgress(wp, area.id, bQuest, defeated, false);
        dirty = true;
      }
    }
  }

  if (dirty) save();
  return wp;
}

/**
 * Punto centrale di aggiornamento missioni area.
 * Chiamata da world.js dopo ogni spedizione.
 *
 * events: array di oggetti { type, areaId, enemyName, godId, lootId, denari, lootCount }
 */
export function updateAreaQuests(events) {
  const state = store.state;
  const wp = ensureAreaQuestsSynced();

  for (const ev of events) {
    const aid = ev.areaId;
    const pool = AREA_QUESTS[aid] || [];

    // --- Aggiorna contatori cumulativi ---
    if (ev.type === "spedizione") {
      wp.spedizioniPerArea[aid] = (wp.spedizioniPerArea[aid] || 0) + 1;
    }
    if (ev.type === "kill") {
      if (!wp.uccisioniPerAreaEnemyName[aid]) wp.uccisioniPerAreaEnemyName[aid] = {};
      const n = ev.enemyName;
      wp.uccisioniPerAreaEnemyName[aid][n] = (wp.uccisioniPerAreaEnemyName[aid][n] || 0) + 1;
    }
    if (ev.type === "loot") {
      wp.lottiPerArea[aid] = (wp.lottiPerArea[aid] || 0) + (ev.lootCount !== undefined ? ev.lootCount : 1);
      wp.deniariPerArea[aid] = (wp.deniariPerArea[aid] || 0) + (ev.denari || 0);
    }
    if (ev.type === "kill_god") {
      if (!wp.deiSconfitti.includes(ev.godId)) {
        wp.deiSconfitti.push(ev.godId);
      }
    }
    if (ev.type === "loot_god") {
      if (!wp.bottiniDivini.includes(ev.lootId)) {
        wp.bottiniDivini.push(ev.lootId);
      }
    }

    // --- Valuta ogni missione dell'area ---
    for (const q of pool) {
      const missions = getAreaMissions(wp, aid);
      if (missions[q.id]?.completed) continue;

      let inc = 0;

      switch (q.type) {
        case "spedizioni":
          if (ev.type === "spedizione") {
            setAreaQuestProgress(wp, aid, q, wp.spedizioniPerArea[aid] || 0);
          }
          break;

        case "kills_name":
          if (ev.type === "kill" && ev.enemyName === q.enemy) inc = 1;
          if (inc > 0) tickAreaQuest(wp, aid, q.id, inc);
          break;

        case "kills_tag":
          if (ev.type === "kill" && ev.tags?.includes(q.tag)) inc = 1;
          if (inc > 0) tickAreaQuest(wp, aid, q.id, inc);
          break;

        case "kills_area":
          if (ev.type === "kill") inc = 1;
          if (inc > 0) tickAreaQuest(wp, aid, q.id, inc);
          break;

        case "bestiary_area":
          if (ev.type === "kill") {
            setAreaQuestProgress(wp, aid, q, countDefeatedInArea(state, wp, aid));
          }
          break;

        case "loot_area":
          if (ev.type === "loot") {
            setAreaQuestProgress(wp, aid, q, wp.lottiPerArea[aid] || 0);
          }
          break;

        case "denari_area":
          if (ev.type === "loot") {
            setAreaQuestProgress(wp, aid, q, wp.deniariPerArea[aid] || 0);
          }
          break;

        case "kills_god":
          if (ev.type === "kill_god" && ev.godId === q.godId) {
            setAreaQuestProgress(wp, aid, q, 1);
          }
          break;

        case "kills_all_gods":
          if (ev.type === "kill_god") {
            setAreaQuestProgress(wp, aid, q, wp.deiSconfitti.length);
          }
          break;

        case "loot_god":
          if (ev.type === "loot_god" && ev.lootId === q.lootId) {
            setAreaQuestProgress(wp, aid, q, 1);
          }
          break;
      }
    }
  }

  save();
}

/* ── Helper: aggiungi alla cronologia ── */
export function addHistory(msg, cat) {
 const state = store.state;
 state.history.unshift({ t: Date.now(), msg, cat: cat || "system" });
 if (state.history.length > 200) state.history = state.history.slice(0, 200);
}
