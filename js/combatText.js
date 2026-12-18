/* ============================================================
 combatText.js — Narratore del log di combattimento v2.0
 - 50 eventi unici per ciascuno dei 190 nemici (js/combatEvents.js)
 - Gestione grammaticale completa di articoli determinativi,
   preposizioni articolate e genere sia per i nemici che per
   tutti i 300 pezzi di equipaggiamento dell'eroe e del nemico.
 - Varianti dinamiche per arma, scudo, doppia arma, due mani,
   mani nude, parate, schivate, critici, colpi doppi e finali.
 ============================================================ */

import { ENEMY_EVENTS, ENEMY_GRAMMAR } from "./combatEvents.js";

/* ── Genere e numero per la parola iniziale di ogni equipaggiamento ── */
const EQUIP_GENDER = {
  // Maschile singolare
  armet: "ms", arpione: "ms", artiglio: "ms", bacinetto: "ms", bastione: "ms",
  brando: "ms", brocchiere: "ms", cappello: "ms", cappotto: "ms", cappuccio: "ms",
  casco: "ms", cestus: "ms", coltello: "ms", diadema: "ms", elmo: "ms",
  farsetto: "ms", forcone: "ms", gambeson: "ms", giaco: "ms", grande: "ms",
  katar: "ms", khopesh: "ms", kriss: "ms", maglio: "ms", manto: "ms",
  martello: "ms", morione: "ms", muro: "ms", nemes: "ms", pavese: "ms",
  pettorale: "ms", pugnale: "ms", randello: "ms", scettro: "ms", scudo: "ms",
  spadone: "ms", stiletto: "ms", stocco: "ms", teschio: "ms", tricorno: "ms",
  tridente: "ms", "trincia-lame": "ms", turbante: "ms", wakizashi: "ms", "zweihänder": "ms",
  // Femminile singolare
  alabarda: "fs", armatura: "fs", ascia: "fs", aureola: "fs", barbuta: "fs",
  berdica: "fs", borgognotta: "fs", brigantina: "fs", cappa: "fs", celata: "fs",
  cerchiata: "fs", cinquedea: "fs", claymore: "fs", corazza: "fs", corona: "fs",
  cotta: "fs", cuffia: "fs", daga: "fs", egida: "fs", falce: "fs", fascia: "fs",
  giubba: "fs", glaive: "fs", lama: "fs", lancia: "fs", manosinistra: "fs",
  maschera: "fs", mazza: "fs", mezza: "fs", picca: "fs", rapiera: "fs",
  rotella: "fs", sciabola: "fs", scimitarra: "fs", spada: "fs", stretta: "fs",
  targa: "fs", tavola: "fs", tunica: "fs", veste: "fs", zanna: "fs",
  // Maschile plurale
  artigli: "mp", bracciali: "mp", calzari: "mp", cosciali: "mp", gambali: "mp",
  guanti: "mp", parabraccia: "mp", polsini: "mp", pugni: "mp", sabaton: "mp",
  sandali: "mp", schinieri: "mp", stivali: "mp", vambracci: "mp",
  // Femminile plurale
  brache: "fp", catene: "fp", fasce: "fp", manopole: "fp",
  // Nome proprio
  excalibur: "proper",
};

const VOWELS = new Set(["a", "e", "i", "o", "u", "à", "è", "é", "ì", "ò", "ù"]);
const strong = s => `<strong>${s}</strong>`;

function isImpure(w) {
  return (w.startsWith("s") && w.length > 1 && !VOWELS.has(w[1])) ||
    w.startsWith("z") || w.startsWith("ps") || w.startsWith("gn") ||
    w.startsWith("x") || w.startsWith("y");
}

function inferEquipCat(fw) {
  if (EQUIP_GENDER[fw]) return EQUIP_GENDER[fw];
  if (fw.endsWith("a") || fw.endsWith("à")) return "fs";
  if (fw.endsWith("i")) return "mp";
  if (fw.endsWith("e")) return "fp";
  return "ms";
}

function buildForms(name, cat, bold = true) {
  if (!name) {
    return {
      raw: "", the: "", The: "", di: "", a: "", da: "", su: "", con: "", in: "",
      pron: "lo", agg: "o", gender: "m",
    };
  }
  const disp = bold ? strong(name) : name;
  if (cat === "proper") {
    return {
      raw: name,
      the: disp, The: disp,
      di: `di ${disp}`, a: `a ${disp}`, da: `da ${disp}`,
      su: `su ${disp}`, con: `con ${disp}`, in: `in ${disp}`,
      pron: "la", agg: "a", gender: "f",
    };
  }
  const fw = name.split(/\s+/)[0].toLowerCase();
  const v = VOWELS.has(fw[0]);
  const imp = isImpure(fw);

  if (cat === "ms") {
    if (v) return { raw: name, the: `l'${disp}`, The: `L'${disp}`, di: `dell'${disp}`, a: `all'${disp}`, da: `dall'${disp}`, su: `sull'${disp}`, con: `con l'${disp}`, in: `nell'${disp}`, pron: "lo", agg: "o", gender: "m" };
    if (imp) return { raw: name, the: `lo ${disp}`, The: `Lo ${disp}`, di: `dello ${disp}`, a: `allo ${disp}`, da: `dallo ${disp}`, su: `sullo ${disp}`, con: `con lo ${disp}`, in: `nello ${disp}`, pron: "lo", agg: "o", gender: "m" };
    return { raw: name, the: `il ${disp}`, The: `Il ${disp}`, di: `del ${disp}`, a: `al ${disp}`, da: `dal ${disp}`, su: `sul ${disp}`, con: `con il ${disp}`, in: `nel ${disp}`, pron: "lo", agg: "o", gender: "m" };
  }
  if (cat === "fs") {
    if (v) return { raw: name, the: `l'${disp}`, The: `L'${disp}`, di: `dell'${disp}`, a: `all'${disp}`, da: `dall'${disp}`, su: `sull'${disp}`, con: `con l'${disp}`, in: `nell'${disp}`, pron: "la", agg: "a", gender: "f" };
    return { raw: name, the: `la ${disp}`, The: `La ${disp}`, di: `della ${disp}`, a: `alla ${disp}`, da: `dalla ${disp}`, su: `sulla ${disp}`, con: `con la ${disp}`, in: `nella ${disp}`, pron: "la", agg: "a", gender: "f" };
  }
  if (cat === "mp") {
    if (v || imp) return { raw: name, the: `gli ${disp}`, The: `Gli ${disp}`, di: `degli ${disp}`, a: `agli ${disp}`, da: `dagli ${disp}`, su: `sugli ${disp}`, con: `con gli ${disp}`, in: `negli ${disp}`, pron: "li", agg: "i", gender: "m" };
    return { raw: name, the: `i ${disp}`, The: `I ${disp}`, di: `dei ${disp}`, a: `ai ${disp}`, da: `dai ${disp}`, su: `sui ${disp}`, con: `con i ${disp}`, in: `nei ${disp}`, pron: "li", agg: "i", gender: "m" };
  }
  // fp
  return { raw: name, the: `le ${disp}`, The: `Le ${disp}`, di: `delle ${disp}`, a: `alle ${disp}`, da: `dalle ${disp}`, su: `sulle ${disp}`, con: `con le ${disp}`, in: `nelle ${disp}`, pron: "le", agg: "e", gender: "f" };
}

export function equipArticle(name, bold = true) {
  if (!name) return buildForms("", "ms", bold);
  const fw = name.split(/\s+/)[0].toLowerCase();
  return buildForms(name, inferEquipCat(fw), bold);
}

function getEnemyGrammar(enemy) {
  const g = ENEMY_GRAMMAR[enemy?.id];
  if (g) {
    const bare = enemy.id === "e180" && enemy.name.startsWith("Il ")
      ? enemy.name.slice(3)
      : enemy.name;
    const S = strong(bare);
    const wrap = str => str.replace(bare, S);
    const isFem = g.gender === "f";
    return {
      bare,
      gender: g.gender,
      proper: !!g.proper,
      the: wrap(g.the),
      The: wrap(g.The),
      di: wrap(g.di),
      a: wrap(g.a),
      da: wrap(g.da),
      su: wrap(g.su),
      con: wrap(g.con),
      in: wrap(g.in),
      pron: isFem ? "la" : "lo",
      agg: isFem ? "a" : "o",
    };
  }
  const name = enemy?.name || "Nemico";
  const fw = name.split(/\s+/)[0].toLowerCase();
  return buildForms(name, enemy?.isGod ? "proper" : inferEquipCat(fw), true);
}

/* ── Evidenzia in grassetto il nome del nemico nelle frasi dedicate ── */
function highlightEnemy(text, eg) {
  if (!text || !eg?.bare) return text;
  const escaped = eg.bare.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rx = new RegExp(`(?<![A-Za-zÀ-ÖØ-öø-ÿ])${escaped}(?![A-Za-zÀ-ÖØ-öø-ÿ])`, "g");
  return text.replace(rx, strong(eg.bare));
}

/* ── Famiglie d'arma (rilevate dal nome; l'ordine conta) ── */
const WEAPON_FAMILIES = [
  { id: "spadone",     keys: ["spadone", "claymore", "zweih", "excalibur"] },
  { id: "falce",       keys: ["falce"] },
  { id: "asta",        keys: ["picca", "alabarda", "berdica", "lancia", "glaive", "forcone", "tridente", "arpione"] },
  { id: "ascia",       keys: ["ascia"] },
  { id: "contundente", keys: ["maglio", "martello", "mazza", "randello", "scettro", "bastone"] },
  { id: "stocco",      keys: ["stocco", "rapiera"] },
  { id: "curva",       keys: ["sciabola", "scimitarra", "khopesh", "wakizashi"] },
  { id: "artiglio",    keys: ["artiglio", "artigli", "katar", "cestus", "pugni"] },
  { id: "corta",       keys: ["coltello", "pugnale", "daga", "stiletto", "cinquedea", "kriss", "manosinistra", "trincia", "zanna", "costola"] },
  { id: "lama",        keys: ["spada", "brando", "lama"] },
];
function weaponFamily(name) {
  if (!name) return null;
  const n = name.toLowerCase();
  return (WEAPON_FAMILIES.find(f => f.keys.some(k => n.includes(k))) || { id: "lama" }).id;
}
const famPool = (dict, fam) => dict[fam] || dict.lama;

/* ── Colpi dell'eroe per famiglia d'arma (con articoli completi) ── */
const HERO_WEAPON = {
  lama: [
    "Cali {theW} con un fendente deciso {suE}.",
    "Affondi {theW} nel fianco {diE}.",
    "La lama {diW} disegna un arco lucente contro {theE}.",
  ],
  spadone: [
    "{TheW} si abbatte {suE} come una ghigliottina.",
    "Un fendente orizzontale {diW} spazza via la guardia {diE}.",
    "Sollevi {theW} sopra la testa e {pronW} cali con tutto il peso {suE}.",
  ],
  ascia: [
    "Abbatti {theW} {suE} con forza travolgente.",
    "Il filo {diW} morde in profondità contro {theE}.",
    "Agganci la guardia {diE} {conW} e affondi il colpo.",
  ],
  contundente: [
    "Fai roteare {theW} e colpisci {theE} in pieno.",
    "Un colpo sordo {diW} rimbomba {suE}.",
    "{TheW} si schianta sulla guardia {diE} con violenza.",
  ],
  asta: [
    "Tieni a distanza {theE} e affondi {theW}.",
    "La punta {diW} trafigge {theE}.",
    "Fai scorrere {theW} tra le mani e colpisci {theE} di punta.",
  ],
  falce: [
    "Descrivi un arco ampio {conW} e falci {theE}.",
    "La lama ricurva {diW} uncina {theE} e strappa la guardia.",
  ],
  stocco: [
    "Un affondo fulmineo {diW} trova un varco nella difesa {diE}.",
    "Finti alto e colpisci {theE} di punta {conW}.",
    "La punta sottile {diW} trafigge {theE} con precisione chirurgica.",
  ],
  curva: [
    "La lama ricurva {diW} scivola lungo il fianco {diE}.",
    "Un fendente tirato {conW} apre un taglio {suE}.",
    "Fai sibilare {theW} in un arco rapido contro {theE}.",
  ],
  artiglio: [
    "Colpisci {theE} in pieno con un fendente rapido {diW}.",
    "Sferri un colpo ravvicinato {conW} dritto al bersaglio {suE}.",
  ],
  corta: [
    "Ti avvicini e colpisci {theE} {conW}.",
    "Pugnali {theE} con un colpo fulmineo {diW}.",
    "Scivoli sotto la guardia {diE} e affondi {theW}.",
  ],
};
const HERO_WEAPON_CRIT = {
  lama: [
    "Trovi un varco e affondi {theW} fino all'elsa contro {theE}!",
    "Un fendente perfetto {diW} squarcia la difesa {diE}!",
  ],
  spadone: ["{TheW} spezza ogni difesa {diE} con un colpo devastante!"],
  ascia: ["{TheW} si abbatte {suE} con un fendente micidiale!"],
  contundente: ["{TheW} centra {theE} con un impatto che fa tremare l'aria!"],
  asta: ["Impali {theE} con un affondo perfetto {diW}!"],
  falce: ["{TheW} miete {theE} con un colpo letale!"],
  stocco: ["{TheW} penetra nel punto più vulnerabile {diE}!"],
  curva: ["Un fendente ricurvo {diW} apre una ferita profonda {suE}!"],
  artiglio: ["Colpisci {theE} in un punto vitale {conW}!"],
  corta: ["Pianti {theW} nel punto più scoperto {diE}!"],
};

/* ── Colpi del nemico per famiglia d'arma estratta (con articoli) ── */
const ENEMY_WEAPON = {
  lama: [
    "{TheE} mena un fendente deciso {conW}.",
    "{TheE} affonda {theW} verso il tuo fianco.",
  ],
  spadone: [
    "{TheE} cala {theW} su di te con tutto il suo peso.",
    "{TheE} spazza l'aria {conW} e ti travolge.",
  ],
  ascia: [
    "{TheE} abbatte {theW} contro la tua guardia.",
    "{TheE} fa roteare {theW} e ti colpisce.",
  ],
  contundente: [
    "{TheE} ti percuote con violenza {conW}.",
    "{TheE} abbatte {theW} sulla tua spalla.",
  ],
  asta: [
    "{TheE} ti trafigge con un affondo {diW}.",
    "{TheE} ti tiene a distanza e ti colpisce {conW}.",
  ],
  falce: [
    "{TheE} ti falcia {conW}.",
    "La lama ricurva {diW} impugnata {daE} ti raggiunge.",
  ],
  stocco: [
    "{TheE} ti punge con un affondo rapidissimo {diW}.",
    "{TheE} finta e ti colpisce di punta {conW}.",
  ],
  curva: [
    "{TheE} ti taglia con un arco sibilante {diW}.",
    "{TheE} fa scivolare {theW} lungo il tuo braccio.",
  ],
  artiglio: [
    "{TheE} ti lacera {conW}.",
    "{TheE} ti colpisce da vicino {conW}.",
  ],
  corta: [
    "{TheE} ti pugnala {conW}.",
    "{TheE} accorcia le distanze e ti ferisce {conW}.",
  ],
};
const ENEMY_WEAPON_CRIT = {
  lama: ["{TheE} ti squarcia con un fendente perfetto {diW}!"],
  spadone: ["{TheW} {diE} ti travolge con forza spaventosa!"],
  ascia: ["{TheW} {diE} si abbatte su di te con furia brutale!"],
  contundente: ["{TheE} ti centra in pieno {conW}!"],
  asta: ["{TheE} ti trapassa con un affondo {diW}!"],
  falce: ["{TheE} ti miete con un colpo tremendo {diW}!"],
  stocco: ["{TheE} infila {theW} tra le giunture della tua difesa!"],
  curva: ["{TheE} ti apre uno squarcio profondo {conW}!"],
  artiglio: ["{TheE} ti dilania in un punto scoperto {conW}!"],
  corta: ["{TheE} pianta {theW} in un punto vitale!"],
};

/* ── Stili di combattimento (con articoli completi) ── */
const HERO_STANCE_HIT = {
  dual: [
    "Incroci {theW} e {theO} in una forbice d'acciaio {suE}.",
    "Pari {conO} e affondi subito {theW} contro {theE}.",
    "Una raffica alternata {diW} e {diO} travolge {theE}.",
    "Finti {conW} e colpisci {theE} di rovescio {conO}.",
  ],
  shield: [
    "Avanzi copertamente dietro {theS} e colpisci {theE} {conW}.",
    "Spingi {theE} con il bordo {diS} e {pronE} ferisci {conW}.",
    "Da dietro {theS} sferri un colpo secco {diW} contro {theE}.",
    "Urti {theE} {conS} sbilanciando{pronE}, poi affondi {theW}.",
  ],
  twohand: [
    "Stringi {theW} a due mani e {pronW} abbatti {suE}.",
    "Fai roteare {theW} in un ampio arco che investe {theE}.",
    "Carichi tutto il peso {suW} e travolgi {theE}.",
  ],
  single: [
    "Con la mano libera chiudi la distanza e colpisci {theE} {conW}.",
    "Ti muovi agile senza scudo e raggiungi {theE} {conW}.",
    "Bilanci il corpo con il braccio libero e colpisci {theE} {conW}.",
  ],
  shieldOnly: [
    "Senz'arma, colpisci {theE} con il bordo {diS}.",
    "Ti scagli contro {theE} facendo {diS} un ariete.",
  ],
  unarmed: [
    "Colpisci {theE} a mani nude.",
    "Sferri un pugno deciso contro {theE}.",
    "Carichi una gomitata secca {suE}.",
    "Assesti un calcio pesante contro {theE}.",
    "Ti avventi {suE} tempestandol{pronE} di pugni.",
  ],
};
const HERO_STANCE_CRIT = {
  dual: [
    "{TheW} e {theO} colpiscono {theE} nello stesso istante, da due lati!",
    "Blocchi la guardia {diE} {conO} e affondi {theW}!",
  ],
  shield: [
    "Stordisci {theE} con un urto {diS} e affondi {theW}!",
    "{TheE} sbatte contro {theS} e {theW} trova il varco decisivo!",
  ],
  twohand: ["Un colpo a due mani {diW} sfonda ogni difesa {diE}!"],
  single: ["Superi la guardia {diE} e affondi {theW} con precisione letale!"],
  shieldOnly: ["Schianti {theS} contro {theE} con forza devastante!"],
  unarmed: [
    "Un pugno micidiale manda {theE} a barcollare!",
    "Spezzi il ritmo {diE} con un colpo brutale a mani nude!",
  ],
};
const HERO_STANCE_PARRY = {
  dual: [
    "Incroci {theW} e {theO} e blocchi l'attacco {diE} nella forbice delle lame!",
    "Devii il colpo {diE} {conO} e rispondi con una finta {diW}!",
  ],
  shield: [
    "Sollevi {theS} e l'attacco {diE} vi si infrange contro!",
    "Il colpo {diE} rimbomba {suS}: nessun danno!",
  ],
  twohand: [
    "Usi l'impugnatura {diW} per deviare l'assalto {diE}!",
    "Pari il colpo {diE} con il piatto {diW}!",
  ],
  single: [
    "Devii l'attacco {diE} {conW} e ti scosti in tempo!",
    "Pari {conW} e scivoli fuori dalla portata {diE}!",
  ],
  shieldOnly: ["Ti ripari dietro {theS}: {theE} non trova varchi!"],
  unarmed: [
    "Senza armi né scudo, ti affidi ai riflessi e schivi l'assalto {diE}!",
    "Devii l'attacco {diE} con uno scarto fulmineo!",
  ],
};

const ENEMY_STANCE_HIT = {
  dual: [
    "{TheE} ti incalza {conW} e {theO} in una raffica alternata.",
    "{TheE} para {conO} e ti ferisce {conW}.",
    "{TheE} ti stringe tra {theW} e {theO} come una tenaglia.",
  ],
  shield: [
    "{TheE} avanza dietro {theS} e ti colpisce {conW}.",
    "{TheE} ti urta {conS} e affonda {theW}.",
  ],
  twohand: [
    "{TheE} solleva {theW} a due mani e {pronW} cala su di te.",
    "{TheE} fa roteare {theW} in un ampio arco.",
  ],
  single: [
    "{TheE} chiude la distanza e ti colpisce {conW}.",
    "{TheE} avanza con passo sicuro e ti raggiunge {conW}.",
  ],
  shieldOnly: ["{TheE} ti colpisce con il bordo {diS}."],
  unarmed: [
    "{TheE} ti colpisce con un pugno al volto.",
    "{TheE} ti afferra e ti rifila una testata.",
    "{TheE} ti assesta un calcio al fianco.",
  ],
};
const ENEMY_STANCE_CRIT = {
  dual: ["{TheE} ti colpisce {conW} e {theO} insieme!"],
  shield: ["{TheE} ti stordisce {conS} e ti ferisce {conW}!"],
  twohand: ["{TheE} ti investe con un colpo a due mani {diW}!"],
  single: ["{TheE} ti tira a sé e ti trafigge {conW}!"],
  shieldOnly: ["{TheE} ti schianta {theS} sul volto!"],
  unarmed: ["{TheE} ti colpisce alla tempia con un pugno devastante!"],
};
const ENEMY_STANCE_PARRY = {
  dual: [
    "{TheE} incrocia {theW} e {theO} e blocca il tuo colpo!",
    "{TheE} devia il tuo attacco {conO} e ti minaccia {conW}!",
  ],
  shield: [
    "{TheE} alza {theS} e il tuo attacco vi rimbalza contro!",
    "Il tuo colpo si schianta {suS} {diE}!",
  ],
  twohand: ["{TheE} devia il tuo colpo con l'asta {diW}!"],
  single: ["{TheE} para {conW} e scivola di lato!"],
  shieldOnly: ["{TheE} si rannicchia dietro {theS}!"],
  unarmed: [
    "{TheE} si abbassa e il tuo colpo fende l'aria!",
    "{TheE} ti blocca il braccio e devia l'attacco!",
  ],
};

/* ── Scontri tra stili (con articoli completi) ── */
const MATCHUP_HERO_HIT = {
  "twohand>shield": ["{TheW} si abbatte {suS} {diE} facendogliel{pronS} quasi strappare di mano."],
  "any>unarmed":    ["{TheE} è disarmat{aggE} e {theW} trova facilmente un varco."],
  "unarmed>armed":  ["Eviti {theX} {diE} e colpisci a mani nude."],
  "dual>shield":    ["Mentre {theE} si copre {conS}, {theO} aggira la difesa e colpisce."],
};
const MATCHUP_ENEMY_HIT = {
  "twohand>shield": ["{TheE} cala {theW} {suZ} con tanta forza che il braccio ti si intorpidisce."],
  "armed>unarmed":  ["Disarmato, non puoi parare {theW} {diE}."],
  "dual>shield":    ["{TheE} impegna {theZ} {conW} e ti colpisce di lato {conO}."],
};

const HERO_CRIT_GENERIC = [
  "Trovi un varco nella guardia {diE} e colpisci un punto vitale!",
  "Leggi in anticipo la mossa {diE} e punisci l'errore senza pietà!",
  "Un colpo perfetto, nato da anni di disciplina, travolge {theE}!",
];
const HERO_DOUBLE = [
  "Scatti in velocità e colpisci di nuovo {theE}.",
  "Non dai respiro {aE} e incalzi con un secondo colpo.",
  "Approfitti dell'apertura e colpisci ancora {theE}.",
];
const HERO_DOUBLE_DUAL = [
  "Non hai finito: anche {theO} si abbatte {suE}.",
  "Il secondo colpo arriva {daO}, prima che {theE} possa reagire.",
];
const ENEMY_DOUBLE = [
  "{TheE} approfitta della sua rapidità e ti colpisce ancora.",
  "Prima che tu possa reagire, {theE} attacca di nuovo.",
  "{TheE} incalza senza sosta.",
];
const ENEMY_DOUBLE_DUAL = [
  "{TheE} ti colpisce ancora, questa volta {conO}.",
];

function fill(tpl, ctx) {
  return tpl
    .replace(/\{theE\}/g, ctx.theE || "")
    .replace(/\{TheE\}/g, ctx.TheE || "")
    .replace(/\{diE\}/g, ctx.diE || "")
    .replace(/\{aE\}/g, ctx.aE || "")
    .replace(/\{daE\}/g, ctx.daE || "")
    .replace(/\{suE\}/g, ctx.suE || "")
    .replace(/\{conE\}/g, ctx.conE || "")
    .replace(/\{inE\}/g, ctx.inE || "")
    .replace(/\{pronE\}/g, ctx.pronE || "lo")
    .replace(/\{aggE\}/g, ctx.aggE || "o")
    .replace(/\{theW\}/g, ctx.theW || "")
    .replace(/\{TheW\}/g, ctx.TheW || "")
    .replace(/\{diW\}/g, ctx.diW || "")
    .replace(/\{suW\}/g, ctx.suW || "").replace(/\{conW\}/g, ctx.conW || "")
    .replace(/\{pronW\}/g, ctx.pronW || "lo")
    .replace(/\{theO\}/g, ctx.theO || "")
    .replace(/\{TheO\}/g, ctx.TheO || "")
    .replace(/\{diO\}/g, ctx.diO || "")
    .replace(/\{daO\}/g, ctx.daO || "")
    .replace(/\{conO\}/g, ctx.conO || "")
    .replace(/\{theS\}/g, ctx.theS || "")
    .replace(/\{TheS\}/g, ctx.TheS || "")
    .replace(/\{diS\}/g, ctx.diS || "")
    .replace(/\{suS\}/g, ctx.suS || "").replace(/\{conS\}/g, ctx.conS || "")
    .replace(/\{pronS\}/g, ctx.pronS || "lo")
    .replace(/\{theX\}/g, ctx.theX || "")
    .replace(/\{theZ\}/g, ctx.theZ || "").replace(/\{suZ\}/g, ctx.suZ || "");
}

/* ── Ricava la dotazione da un oggetto { slot: piece } ── */
function getLoadout(equip, { isHuman = true } = {}) {
  const lo = { stance: "unarmed", main: null, off: null, shield: null, armor: null };
  if (!equip) {
    lo.stance = isHuman ? "unarmed" : "natural";
    return lo;
  }
  const dx = equip.mano_dx || equip.arma || null;
  const sx = equip.mano_sx || equip.scudo || null;
  let main = dx && dx.handType !== "shield" ? dx : null;
  let off = null, shield = null;
  if (sx) {
    if (sx.handType === "shield" || (!sx.handType && equip.scudo)) shield = sx;
    else off = sx;
  }
  if (main?.handType === "2h") { off = null; shield = null; }
  if (!main && off) { main = off; off = null; }

  lo.main = main; lo.off = off; lo.shield = shield;
  lo.armor = equip.torace || equip.testa || equip.braccia || equip.gambe ||
             equip.corazza || equip.elmo || equip.gambali || equip.bracciali || null;

  if (main?.handType === "2h") lo.stance = "twohand";
  else if (main && off) lo.stance = "dual";
  else if (main && shield) lo.stance = "shield";
  else if (main) lo.stance = "single";
  else if (shield) lo.stance = "shieldOnly";
  else lo.stance = isHuman ? "unarmed" : "natural";
  return lo;
}

const isArmed = lo => !!lo.main;

function capitalizeFirst(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/* ══════════════════════════════════════════════════════════
 Crea un narratore per un singolo combattimento
 opts: { enemy, enemyEquip, heroEquip, heroWeapon, heroArmor }
 ══════════════════════════════════════════════════════════ */
export function createCombatNarrator({ enemy, enemyEquip, heroEquip, heroWeapon, heroArmor }) {
  const eg = getEnemyGrammar(enemy);
  const ev = ENEMY_EVENTS[enemy?.id] || null;

  const hero = heroEquip
    ? getLoadout(heroEquip, { isHuman: true })
    : getLoadout(heroWeapon ? { mano_dx: { name: heroWeapon, handType: "1h" } } : {}, { isHuman: true });
  const ene = getLoadout(enemyEquip, { isHuman: !!enemy?.human });

  const heroWeaponName = hero.main?.name || null;
  const heroFam = heroWeaponName ? weaponFamily(heroWeaponName) : null;
  const heroArmorName = hero.shield?.name || hero.armor?.name || heroArmor || null;
  const eneWeapon = ene.main?.name || null;
  const eneFam = eneWeapon ? weaponFamily(eneWeapon) : null;
  const eneShield = ene.shield?.name || null;
  const eneArmor = ene.armor?.name || null;

  const hW = equipArticle(heroWeaponName);
  const hO = equipArticle(hero.off?.name);
  const hS = equipArticle(hero.shield?.name);
  const eW = equipArticle(eneWeapon);
  const eO = equipArticle(ene.off?.name);
  const eS = equipArticle(eneShield);

  const enemyBaseCtx = {
    theE: eg.the, TheE: eg.The, diE: eg.di, aE: eg.a,
    daE: eg.da, suE: eg.su, conE: eg.con, inE: eg.in,
    pronE: eg.pron, aggE: eg.agg,
  };

  const heroCtx = {
    ...enemyBaseCtx,
    theW: hW.the, TheW: hW.The, diW: hW.di, suW: hW.su, conW: hW.con, pronW: hW.pron,
    theO: hO.the, TheO: hO.The, diO: hO.di, daO: hO.da, conO: hO.con,
    theS: hS.the, TheS: hS.The, diS: hS.di, suS: hS.su, conS: hS.con, pronS: hS.pron,
    theX: eW.the,
  };

  const eneCtx = {
    ...enemyBaseCtx,
    theW: eW.the, TheW: eW.The, diW: eW.di, conW: eW.con, pronW: eW.pron,
    theO: eO.the, TheO: eO.The, diO: eO.di, daO: eO.da, conO: eO.con,
    theS: eS.the, TheS: eS.The, diS: eS.di, suS: eS.su, conS: eS.con, pronS: eS.pron,
    theZ: hS.the, suZ: hS.su,
  };

  const heroVsShieldCtx = {
    ...heroCtx,
    theS: eS.the, TheS: eS.The, diS: eS.di, suS: eS.su, conS: eS.con, pronS: eS.pron,
  };

  const last = {};
  function pick(key, list) {
    if (!list || !list.length) return "";
    const opts = list.length > 1 ? list.filter(p => p !== last[key]) : list;
    const p = opts[Math.floor(Math.random() * opts.length)];
    last[key] = p;
    return p;
  }
  const chance = p => Math.random() < p;

  function heroMatchup() {
    if (hero.stance === "twohand" && ene.stance === "shield") return MATCHUP_HERO_HIT["twohand>shield"];
    if (hero.stance === "dual" && ene.stance === "shield") return MATCHUP_HERO_HIT["dual>shield"];
    if (isArmed(hero) && ene.stance === "unarmed") return MATCHUP_HERO_HIT["any>unarmed"];
    if (hero.stance === "unarmed" && isArmed(ene)) return MATCHUP_HERO_HIT["unarmed>armed"];
    return null;
  }
  function enemyMatchup() {
    if (ene.stance === "twohand" && hero.shield) return MATCHUP_ENEMY_HIT["twohand>shield"];
    if (ene.stance === "dual" && hero.shield) return MATCHUP_ENEMY_HIT["dual>shield"];
    if (isArmed(ene) && hero.stance === "unarmed") return MATCHUP_ENEMY_HIT["armed>unarmed"];
    return null;
  }

  return {
    heroStance: hero.stance,
    enemyStance: ene.stance,

    intro() {
      const parts = [];
      if (ev?.intro?.length) {
        parts.push(highlightEnemy(pick("intro", ev.intro), eg));
      }
      if (ene.stance !== "natural" && ene.stance !== "unarmed") {
        const eneTxt = fill({
          dual:       "In pugno stringe anche {theW} e {theO}.",
          shield:     "Si copre inoltre {conS} e brandisce {theW}.",
          twohand:    "Solleva anche {theW} a due mani.",
          single:     "Impugna anche {theW} contro di te.",
          shieldOnly: "Si ripara inoltre dietro {theS}.",
        }[ene.stance] || "", eneCtx);
        if (eneTxt) parts.push(eneTxt);
      }
      const heroTxt = fill({
        dual:       "Tu sguaini {theW} e {theO}: combatterai a due armi.",
        shield:     "Tu imbracci {theS} e stringi {theW}.",
        twohand:    "Tu afferri {theW} saldamente a due mani.",
        single:     "Tu impugni {theW}, lasciando libera la mano sinistra.",
        shieldOnly: "Tu imbracci {theS}, senza un'arma da impugnare.",
        unarmed:    "Tu non hai armi: combatterai a mani nude.",
      }[hero.stance] || "", heroCtx);
      if (heroTxt) parts.push(heroTxt);

      return parts.join(" ");
    },

    heroHit(turn) {
      if (turn.isCrit) {
        if (ev?.hurtCrit?.length && chance(0.60)) {
          return highlightEnemy(pick("hcrit_ev", ev.hurtCrit), eg);
        }
        const pools = [HERO_CRIT_GENERIC, HERO_STANCE_CRIT[hero.stance]];
        if (heroFam) pools.push(famPool(HERO_WEAPON_CRIT, heroFam));
        return fill(pick("hcrit", pools[Math.floor(Math.random() * pools.length)] || HERO_CRIT_GENERIC), heroCtx);
      }
      if (turn.isDouble) {
        const pool = hero.stance === "dual" && chance(0.6) ? HERO_DOUBLE_DUAL : HERO_DOUBLE;
        return fill(pick("hdbl", pool), heroCtx);
      }
      const mu = heroMatchup();
      if (mu && chance(0.25)) {
        return fill(pick("hmu", mu), heroVsShieldCtx);
      }
      if (ev?.hurt?.length && chance(0.55)) {
        return highlightEnemy(pick("hhit_ev", ev.hurt), eg);
      }
      const r = Math.random();
      const pool = (r < 0.5 || !heroFam) ? HERO_STANCE_HIT[hero.stance] : famPool(HERO_WEAPON, heroFam);
      return fill(pick("hhit", pool || HERO_STANCE_HIT.unarmed), heroCtx);
    },

    enemyHit(turn) {
      const hasStance = ene.stance !== "natural";
      if (turn.isCrit) {
        if (ev?.crit?.length && (!hasStance || chance(0.60))) {
          return highlightEnemy(pick("ecrit_ev", ev.crit), eg);
        }
        const pools = [];
        if (hasStance) pools.push(ENEMY_STANCE_CRIT[ene.stance]);
        if (eneFam) pools.push(famPool(ENEMY_WEAPON_CRIT, eneFam));
        if (ev?.crit?.length) pools.push(ev.crit.map(s => highlightEnemy(s, eg)));
        const chosen = pools[Math.floor(Math.random() * pools.length)] || [];
        const picked = pick("ecrit", chosen);
        return picked.includes("{") ? fill(picked, eneCtx) : picked;
      }
      if (turn.isDouble) {
        const pool = ene.stance === "dual" && chance(0.6) ? ENEMY_DOUBLE_DUAL : ENEMY_DOUBLE;
        return fill(pick("edbl", pool), eneCtx);
      }
      const mu = enemyMatchup();
      if (mu && chance(0.25)) {
        return fill(pick("emu", mu), eneCtx);
      }
      if (ev?.atk?.length && (!hasStance || chance(0.55))) {
        return highlightEnemy(pick("ehit_ev", ev.atk), eg);
      }
      const r = Math.random();
      const pool = (eneFam && r >= 0.5) ? famPool(ENEMY_WEAPON, eneFam) : ENEMY_STANCE_HIT[ene.stance];
      if (pool) return fill(pick("ehit", pool), eneCtx);
      return ev?.atk?.length ? highlightEnemy(pick("ehit_ev", ev.atk), eg) : "";
    },

    enemyDodge() {
      const hasEquipParry = ene.stance !== "natural" && ENEMY_STANCE_PARRY[ene.stance]?.length;
      if (ev?.dodge?.length && (!hasEquipParry || chance(0.60))) {
        return highlightEnemy(pick("edodge_ev", ev.dodge), eg);
      }
      if (hasEquipParry) {
        return fill(pick("edodge", ENEMY_STANCE_PARRY[ene.stance]), eneCtx);
      }
      return ev?.dodge?.length ? highlightEnemy(pick("edodge_ev", ev.dodge), eg) : "";
    },

    heroDodge() {
      const hasEquipParry = hero.stance !== "unarmed" && HERO_STANCE_PARRY[hero.stance]?.length;
      if (ev?.whiff?.length && (!hasEquipParry || chance(0.60))) {
        return highlightEnemy(pick("hdodge_ev", ev.whiff), eg);
      }
      const pool = [...(HERO_STANCE_PARRY[hero.stance] || [])];
      if (eneWeapon) {
        pool.push("{TheW} {diE} fende l'aria: eviti il colpo all'ultimo istante!");
        return fill(pick("hdodge", pool), { ...heroCtx, TheW: eW.The });
      }
      if (pool.length) return fill(pick("hdodge", pool), heroCtx);
      return ev?.whiff?.length ? highlightEnemy(pick("hdodge_ev", ev.whiff), eg) : "";
    },

    enemyDeflect(turn) {
      const n = turn.deflected;
      if (eneShield) {
        const sArt = equipArticle(eneShield, false);
        return `${sArt.The} ${ENEMY_GRAMMAR[enemy?.id]?.di || eg.di.replace(/<[^>]+>/g, "")} para -${n}`;
      }
      if (ene.stance === "dual" && ene.off?.name) {
        const oArt = equipArticle(ene.off.name, false);
        return `${ENEMY_GRAMMAR[enemy?.id]?.The || enemy.name} intercetta ${oArt.con} (-${n})`;
      }
      if (eneArmor) {
        const aArt = equipArticle(eneArmor, false);
        return `${aArt.The} ${ENEMY_GRAMMAR[enemy?.id]?.di || eg.di.replace(/<[^>]+>/g, "")} assorbe -${n}`;
      }
      return `-${n} parati dall'armatura nemica`;
    },

    heroDeflect(turn) {
      const n = turn.deflected;
      if (hero.shield) {
        const sArt = equipArticle(hero.shield.name, false);
        return `${sArt.The} para -${n}`;
      }
      if (hero.stance === "dual" && hero.off?.name) {
        const oArt = equipArticle(hero.off.name, false);
        return `Intercetti ${oArt.con} (-${n})`;
      }
      if (heroArmorName) {
        const aArt = equipArticle(heroArmorName, false);
        return `${aArt.The} assorbe -${n}`;
      }
      return `-${n} assorbiti dalla tua difesa`;
    },

    victory() {
      let txt = ev?.win?.length
        ? highlightEnemy(pick("win", ev.win), eg)
        : fill("{TheE} crolla al suolo, sconfitto.", heroCtx);
      if (chance(0.45)) {
        const tail = fill({
          dual:       " Rinfoderi {theW} e {theO}, ancora gocciolanti.",
          shield:     " Abbassi {theS} dopo l'urto e pulisci {theW}.",
          twohand:    " Pianti {theW} nel terreno e riprendi fiato.",
          single:     " Pulisci {theW} e riprendi fiato.",
          shieldOnly: " Abbassi {theS} e riprendi fiato.",
          unarmed:    " Ti massaggi le nocche sbucciate: hai vinto a mani nude.",
        }[hero.stance] || "", heroCtx);
        if (tail) txt += tail;
      }
      return txt;
    },

    defeat() {
      let txt = ev?.lose?.length
        ? highlightEnemy(pick("lose", ev.lose), eg)
        : fill("{TheE} ha la meglio su di te.", eneCtx);
      if (eneWeapon && chance(0.45)) {
        txt += fill(" {TheW} è l'ultima cosa che vedi.", eneCtx);
      } else if (ene.stance === "unarmed" && chance(0.40)) {
        txt += fill(" {TheE} ti ha battuto a mani nude.", eneCtx);
      }
      return capitalizeFirst(txt);
    },
  };
}
