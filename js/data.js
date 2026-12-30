/* ============================================================
 data.js — costanti statiche v6.3
 Abitudini, statistiche, ranghi, quest pool, bestiario (190),
 equipaggiamento (30x6 slot), reliquie/tesori (100), negozio
 ============================================================ */

/* ── App info ── */
export const APP_VERSION = "7.80";
export const APP_RELEASE = "30/12/2026";
export const APP_DEV = "djiglio.ai";

/* ── Abitudini (11) ── */
export const HABITS = [
 { id:"allenamento", label:"Allenamento", icon:"", stat:"forza", color:"#dc2626" },
 { id:"passi", label:"7000 Passi", icon:"", stat:"velocita", color:"#0ea5e9" },
 { id:"stretching", label:"Stretching", icon:"", stat:"destrezza", color:"#10b981" },
 { id:"piegamenti", label:"Piegamenti", icon:"", stat:"critico", color:"#f97316" },
 { id:"enigmistica", label:"Enigmistica", icon:"", stat:"furtivita", color:"#8b5cf6" },
 { id:"dieta", label:"Dieta", icon:"", stat:"costituzione", color:"#84cc16" },
 { id:"meditazione", label:"Meditazione", icon:"", stat:"guarigione", color:"#06b6d4" },
 { id:"lettura", label:"Lettura", icon:"", stat:"fortuna", color:"#d97706" },
 { id:"sonno", label:"8 Ore di Sonno", icon:"", stat:"sopravvivenza",color:"#4f46e5" },
 { id:"studio", label:"Studio", icon:"", stat:"pianificazione",color:"#0891b2" },
 { id:"lingue", label:"Lingue", icon:"", stat:"carisma", color:"#be185d" },
];

/* ── Statistiche dell'eroe ── */
export const STAT_DEFS = [
  { id:"forza",         icon:"FOR", label:"FORZA",         habit:"allenamento",  desc:"Danno per colpo",             formula: lv => lv*4+5 },
  { id:"velocita",      icon:"VEL", label:"VELOCITÀ",      habit:"passi",        desc:"Iniziativa in combattimento",  formula: lv => lv*3+5 },
  { id:"destrezza",     icon:"DES", label:"DESTREZZA",     habit:"stretching",   desc:"% schivata colpi",             formula: lv => lv <= 1 ? 0 : Math.min(65, (65/139)*(lv-1)) },
  { id:"critico",       icon:"CRI", label:"CRITICO",       habit:"piegamenti",   desc:"% colpi critici (x2)",         formula: lv => lv <= 1 ? 0 : Math.min(50, (50/139)*(lv-1)) },
  { id:"furtivita",     icon:"FUR", label:"FURTIVITÀ",     habit:"enigmistica",  desc:"% riuscita fuga",              formula: lv => Math.min(80, Math.floor(lv*0.5)+10) },
  { id:"costituzione",  icon:"COS", label:"COSTITUZIONE",  habit:"dieta",        desc:"PV massimi",           formula: lv => 50+lv*12 },
  { id:"guarigione",    icon:"GUA", label:"GUARIGIONE",    habit:"meditazione",  desc:"Minuti per +1 PV",             formula: lv => Math.max(0.3, 8-(17/86)*(lv-1)) },
  { id:"fortuna",       icon:"LUC", label:"FORTUNA",       habit:"lettura",      desc:"Bonus bottino missioni",       formula: lv => lv },
  { id:"sopravvivenza", icon:"SOP", label:"SOPRAVVIVENZA", habit:"sonno",        desc:"PA massimi",         formula: lv => 5+lv*2 },
  { id:"pianificazione",icon:"PIA", label:"PIANIFICAZIONE",habit:"studio",       desc:"Minuti per +1 PA",                formula: lv => Math.max(0.5, 10-(19/260)*lv) },
  { id:"carisma",       icon:"CAR", label:"CARISMA",       habit:"lingue",       desc:"% sconto al mercato",          formula: lv => Math.min(60,(6/13)*lv) },
];

/* ── Ranghi ── */
export const rankTitles = [
 { r:0, t:"MENDICANTE" }, { r:2, t:"VAGABONDO" }, { r:5, t:"PASTORE" },
 { r:8, t:"CONTADINO" }, { r:11, t:"FABBRO" }, { r:14, t:"RECLUTA" },
 { r:18, t:"RAMINGO" }, { r:22, t:"MERCENARIO" }, { r:26, t:"SCUDIERO" },
 { r:30, t:"SPADACCINO" }, { r:35, t:"GLADIATORE" }, { r:40, t:"VETERANO" },
 { r:45, t:"PALADINO" }, { r:50, t:"CAVALIERE" }, { r:55, t:"CAMPIONE" },
 { r:60, t:"GENERALE" }, { r:65, t:"BARONE" }, { r:70, t:"VISCONTE" },
 { r:75, t:"CONTE" }, { r:80, t:"MARCHESE" }, { r:85, t:"DUCA" },
 { r:90, t:"ARCIDUCA" }, { r:95, t:"PRINCIPE" }, { r:100, t:"RE" },
 { r:110, t:"IMPERATORE" }, { r:120, t:"SEMIDIO" }, { r:140, t:"ASCESO" },
];

export const titleMetalColors = {
 "MENDICANTE":"#6b6b78","VAGABONDO":"#7a6e5a","PASTORE":"#7d8c72","CONTADINO":"#8c7e62",
 "FABBRO":"#9e6840","RECLUTA":"#7090a8","RAMINGO":"#707e90","MERCENARIO":"#b09030",
 "SCUDIERO":"#8098b8","SPADACCINO":"#b89858","GLADIATORE":"#c07828","VETERANO":"#9098a0",
 "PALADINO":"#c0b090","CAVALIERE":"#a0b8cc","CAMPIONE":"#c8a828","GENERALE":"#c09040",
 "BARONE":"#a08868","VISCONTE":"#9878b8","CONTE":"#a09050","MARCHESE":"#7888a8",
 "DUCA":"#c0a870","ARCIDUCA":"#c8b840","PRINCIPE":"#d0b040","RE":"#d8c060",
 "IMPERATORE":"#e0d090","SEMIDIO":"#b8d8e8","ASCESO":"#e8e8f0",
};

export const avatarPalettes = {
 "MENDICANTE":"#5a5a6a","VAGABONDO":"#6b5e4a","PASTORE":"#7a8c6e","CONTADINO":"#8c7a5a",
 "FABBRO":"#a0522d","RECLUTA":"#7a9aaa","RAMINGO":"#6e7a8a","MERCENARIO":"#b8860b",
 "SCUDIERO":"#8faacc","SPADACCINO":"#c0a060","GLADIATORE":"#cc7722","VETERANO":"#9aaba8",
 "PALADINO":"#d4c5a9","CAVALIERE":"#b0c4de","CAMPIONE":"#d4af37","GENERALE":"#c8a050",
 "BARONE":"#a09070","VISCONTE":"#b8a0d0","CONTE":"#c0b080","MARCHESE":"#90a0b8",
 "DUCA":"#d8c090","ARCIDUCA":"#e8d080","PRINCIPE":"#f0d890","RE":"#f5e0a0",
 "IMPERATORE":"#f8ead0","SEMIDIO":"#e8f4f8","ASCESO":"#ffffff",
};

export const rankSparkColors = {
 "MENDICANTE": ["#787680", "#9c94a6"],
 "VAGABONDO":  ["#8a735c", "#b08c68"],
 "PASTORE":    ["#7a9668", "#a4b878"],
 "CONTADINO":  ["#928858", "#b8a468"],
 "FABBRO":     ["#c86438", "#f0a048"],
 "RECLUTA":    ["#6e94b0", "#8cb8cc"],
 "RAMINGO":    ["#5c8498", "#74a4a8"],
 "MERCENARIO": ["#c49a34", "#df7838"],
 "SCUDIERO":   ["#82a4cc", "#a8bce0"],
 "SPADACCINO": ["#c8a65a", "#e4c878"],
 "GLADIATORE": ["#df7438", "#f2a840"],
 "VETERANO":   ["#94a8b0", "#bcc8c8"],
 "PALADINO":   ["#dcd0b4", "#f4e2a0"],
 "CAVALIERE":  ["#b4cce4", "#d8e4f4"],
 "CAMPIONE":   ["#d8b028", "#f4d458"],
 "GENERALE":   ["#c88c38", "#e8b454"],
 "BARONE":     ["#a85c74", "#cc7c84"],
 "VISCONTE":   ["#a478d4", "#7484e8"],
 "CONTE":      ["#54a474", "#88d494"],
 "MARCHESE":   ["#6484c4", "#78ace0"],
 "DUCA":       ["#8878dc", "#b084e8"],
 "ARCIDUCA":   ["#c864b8", "#e87c9c"],
 "PRINCIPE":   ["#dc4858", "#f07c48"],
 "RE":         ["#f0c848", "#e89624"],
 "IMPERATORE": ["#ffe47a", "#f5a623"],
 "SEMIDIO":    ["#9ee0f8", "#b4b8ff"],
 "ASCESO":     ["#eef8ff", "#b8dcff"],
};

export const nobleMantle = {
 "BARONE": {base:"#3a1520",hi:"#6a2838",trim:"#8a3a50"},
 "VISCONTE": {base:"#20103a",hi:"#482070",trim:"#7040a0"},
 "CONTE": {base:"#0a2414",hi:"#165030",trim:"#2a7848"},
 "MARCHESE": {base:"#0c1830",hi:"#1a3460",trim:"#2a5090"},
 "DUCA": {base:"#080c24",hi:"#101850",trim:"#1c2e80"},
 "ARCIDUCA": {base:"#180828",hi:"#3a1060",trim:"#6020a0"},
 "PRINCIPE": {base:"#280808",hi:"#601010",trim:"#901a1a"},
 "RE": {base:"#140520",hi:"#300c50",trim:"#5a1888"},
 "IMPERATORE":{base:"#04040c",hi:"#181830",trim:"#303060"},
};

/* ══════════════════════════════════════════════════════════
 POOL MISSIONI SETTIMANALI — 50 evoluzione + 50 mondo
══════════════════════════════════════════════════════════ */
export const QUEST_POOL_EVO = [
 // Abitudini singole
 {id:"e01",text:"Atleta Instancabile",     desc:"Completa Allenamento 4 volte",                                           target:4,  type:"habit", habit:"allenamento", difficulty:"facile"},
 {id:"e02",text:"Maratoneta",              desc:"Completa 7000 Passi 5 volte",                                            target:5,  type:"habit", habit:"passi",       difficulty:"facile"},
 {id:"e03",text:"Corpo Flessibile",        desc:"Completa Stretching 6 volte",                                            target:6,  type:"habit", habit:"stretching",  difficulty:"facile"},
 {id:"e04",text:"Guerriero di Ferro",      desc:"Completa Piegamenti 6 volte",                                            target:6,  type:"habit", habit:"piegamenti",  difficulty:"facile"},
 {id:"e05",text:"Mente Acuta",             desc:"Completa Enigmistica 6 volte",                                           target:6,  type:"habit", habit:"enigmistica", difficulty:"facile"},
 {id:"e06",text:"Nutrizione Reale",        desc:"Completa Dieta 6 volte",                                                 target:6,  type:"habit", habit:"dieta",       difficulty:"facile"},
 {id:"e07",text:"Monaco Zen",              desc:"Completa Meditazione 6 volte",                                           target:6,  type:"habit", habit:"meditazione", difficulty:"facile"},
 {id:"e08",text:"Topo di Biblioteca",      desc:"Completa Lettura 6 volte",                                               target:6,  type:"habit", habit:"lettura",     difficulty:"facile"},
 {id:"e09",text:"Letargo Profondo",        desc:"Completa 8 Ore di Sonno 5 volte",                                        target:5,  type:"habit", habit:"sonno",       difficulty:"facile"},
 {id:"e10",text:"Studioso Erudito",        desc:"Completa Studio 4 volte",                                                target:4,  type:"habit", habit:"studio",      difficulty:"facile"},
 {id:"e11",text:"Poliglotta",              desc:"Completa Lingue 6 volte",                                                target:6,  type:"habit", habit:"lingue",      difficulty:"facile"},
 // Totali e coppie bilanciate
 {id:"e12",text:"Mente e Corpo",           desc:"Completa 35 abitudini totali",                                           target:35, type:"total", difficulty:"medio"},
 {id:"e13",text:"Costanza Eterna",         desc:"Completa 42 abitudini totali",                                           target:42, type:"total", difficulty:"medio"},
 {id:"e14",text:"Maestro Kaizen",          desc:"Completa 50 abitudini totali",                                           target:50, type:"total", difficulty:"difficile"},
 {id:"e15",text:"Atleta Completo",         desc:"Completa Allenamento (4) e 7000 Passi (4) — 8 totali",                   target:8,  type:"multi", each:4, habits:["allenamento","passi"], difficulty:"facile"},
 {id:"e16",text:"Corpo Perfetto",          desc:"Completa Piegamenti (5) e Stretching (5) — 10 totali",                   target:10, type:"multi", each:5, habits:["piegamenti","stretching"], difficulty:"medio"},
 {id:"e17",text:"Mente Sana",              desc:"Completa Studio (5) ed Enigmistica (5) — 10 totali",                     target:10, type:"multi", each:5, habits:["studio","enigmistica"], difficulty:"medio"},
 {id:"e18",text:"Anima Pura",              desc:"Completa Meditazione (5) e Lettura (5) — 10 totali",                     target:10, type:"multi", each:5, habits:["meditazione","lettura"], difficulty:"medio"},
 {id:"e19",text:"Ritmo Perfetto",          desc:"Completa 8 Ore di Sonno (5) e Dieta (5) — 10 totali",                    target:10, type:"multi", each:5, habits:["sonno","dieta"], difficulty:"medio"},
 {id:"e20",text:"Tuttofare",               desc:"Completa ciascuna delle 11 abitudini almeno 1 volta",                    target:11, type:"all_once", difficulty:"facile"},
 {id:"e21",text:"Giornata Perfetta",       desc:"Ottieni 2 giornate perfette nella settimana",                            target:2,  type:"perfect_day", difficulty:"difficile"},
 {id:"e22",text:"Settimana Impeccabile",   desc:"Ottieni 4 giornate perfette nella settimana",                            target:4,  type:"perfect_day", difficulty:"difficile"},
 {id:"e23",text:"Campione Mattutino",      desc:"Completa Allenamento 6 volte",                                           target:6,  type:"habit", habit:"allenamento", difficulty:"facile"},
 {id:"e24",text:"Nomade Instancabile",     desc:"Completa 7000 Passi 6 volte",                                            target:6,  type:"habit", habit:"passi",       difficulty:"facile"},
 {id:"e25",text:"Ginnasta",                desc:"Completa Stretching 7 volte",                                            target:7,  type:"habit", habit:"stretching",  difficulty:"medio"},
 {id:"e26",text:"100 Piegamenti al Giorno",desc:"Completa Piegamenti 7 volte",                                            target:7,  type:"habit", habit:"piegamenti",  difficulty:"medio"},
 {id:"e27",text:"Enigmista Professionista",desc:"Completa Enigmistica 7 volte",                                           target:7,  type:"habit", habit:"enigmistica", difficulty:"medio"},
 {id:"e28",text:"Nutrizionista Rigoroso",  desc:"Completa Dieta 7 volte",                                                 target:7,  type:"habit", habit:"dieta",       difficulty:"difficile"},
 {id:"e29",text:"Guru della Pace",         desc:"Completa Meditazione 7 volte",                                           target:7,  type:"habit", habit:"meditazione", difficulty:"difficile"},
 {id:"e30",text:"Lettore Vorace",          desc:"Completa Lettura 7 volte",                                               target:7,  type:"habit", habit:"lettura",     difficulty:"difficile"},
 {id:"e31",text:"Ipnos Benedetto",         desc:"Completa 8 Ore di Sonno 7 volte",                                        target:7,  type:"habit", habit:"sonno",       difficulty:"difficile"},
 {id:"e32",text:"Accademico",              desc:"Completa Studio 7 volte",                                                target:7,  type:"habit", habit:"studio",      difficulty:"difficile"},
 {id:"e33",text:"Ambasciatore",            desc:"Completa Lingue 7 volte",                                                target:7,  type:"habit", habit:"lingue",      difficulty:"difficile"},
 {id:"e34",text:"Settimana di Fuoco",      desc:"Completa 60 abitudini questa settimana",                                 target:60, type:"total", difficulty:"difficile"},
 {id:"e35",text:"Leggenda Vivente",        desc:"Completa 70 abitudini questa settimana",                                 target:70, type:"total", difficulty:"difficile"},
 {id:"e36",text:"Forza Bruta",             desc:"Completa Allenamento 5 volte",                                           target:5,  type:"habit", habit:"allenamento", difficulty:"facile"},
 {id:"e37",text:"Corridore Solitario",     desc:"Completa 7000 Passi 7 volte",                                            target:7,  type:"habit", habit:"passi",       difficulty:"difficile"},
 {id:"e38",text:"Mente di Cristallo",      desc:"Completa 6 diverse abitudini almeno 3 volte ciascuna (18 tot.)",         target:18, type:"variety5", minHabits:6, minEach:3, difficulty:"medio"},
 {id:"e39",text:"Equilibrio Cosmico",      desc:"Completa ciascuna delle 11 abitudini 3 volte (33 tot.)",                 target:33, type:"all_three", difficulty:"difficile"},
 {id:"e40",text:"Guerriero Olistico",      desc:"Completa 22 abitudini fisiche (Allenamento, Passi, Piegamenti, Stretching)", target:22, type:"multi", habits:["allenamento","passi","piegamenti","stretching"], difficulty:"difficile"},
 {id:"e41",text:"Studioso Completo",       desc:"Completa 22 abitudini mentali (Studio, Enigmistica, Lettura, Lingue)",   target:22, type:"multi", habits:["studio","enigmistica","lettura","lingue"], difficulty:"difficile"},
 {id:"e42",text:"Corpo Sano",              desc:"Completa 15 volte tra Dieta, Meditazione e 8 Ore di Sonno",              target:15, type:"multi", habits:["dieta","meditazione","sonno"], difficulty:"medio"},
 {id:"e43",text:"Primo Passo",             desc:"Completa 25 abitudini totali",                                           target:25, type:"total", difficulty:"facile"},
 {id:"e44",text:"Inizio Promettente",      desc:"Completa 30 abitudini totali",                                           target:30, type:"total", difficulty:"medio"},
 {id:"e45",text:"Disciplina di Acciaio",   desc:"Completa Allenamento (5) e Piegamenti (5) — 10 totali",                  target:10, type:"multi", each:5, habits:["allenamento","piegamenti"], difficulty:"medio"},
 {id:"e46",text:"Mente Lucida",            desc:"Completa Studio (6) e Lettura (6) — 12 totali",                          target:12, type:"multi", each:6, habits:["studio","lettura"], difficulty:"medio"},
 {id:"e47",text:"Spirito Libero",          desc:"Completa Meditazione (5) e Lingue (5) — 10 totali",                      target:10, type:"multi", each:5, habits:["meditazione","lingue"], difficulty:"medio"},
 {id:"e48",text:"Vitalità Massima",        desc:"Completa Dieta (6) e 8 Ore di Sonno (6) — 12 totali",                    target:12, type:"multi", each:6, habits:["dieta","sonno"], difficulty:"medio"},
 {id:"e49",text:"Velocista",               desc:"Completa 7000 Passi (5) e Stretching (5) — 10 totali",                   target:10, type:"multi", each:5, habits:["passi","stretching"], difficulty:"medio"},
 {id:"e50",text:"Campione Assoluto",       desc:"Completa ciascuna delle 11 abitudini 5 volte (55 tot.)",                 target:55, type:"all_five", difficulty:"difficile"},
];

export const QUEST_POOL_WORLD = [
 {id:"w01",text:"Primo Sangue",            desc:"Sconfiggi 10 nemici qualsiasi",                                          target:10,    type:"kills_any", difficulty:"facile"},
 {id:"w02",text:"Sterminatore",            desc:"Sconfiggi 25 nemici qualsiasi",                                          target:25,    type:"kills_any", difficulty:"medio"},
 {id:"w03",text:"Signore della Guerra",    desc:"Sconfiggi 40 nemici qualsiasi",                                          target:40,    type:"kills_any", difficulty:"difficile"},
 {id:"w04",text:"Cacciatore di Goblin",    desc:"Sconfiggi 8 Goblin o Orchi",                                             target:8,     type:"kills_tag", tag:"goblin", difficulty:"facile"},
 {id:"w05",text:"Sterminatore di Non Morti",desc:"Sconfiggi 12 non-morti",                                                target:12,    type:"kills_tag", tag:"nonmorto", difficulty:"medio"},
 {id:"w06",text:"Ammazza Draghi",          desc:"Sconfiggi 2 draghi, idre o viverne",                                     target:2,     type:"kills_tag", tag:"drago", difficulty:"medio"},
 {id:"w07",text:"Cacciatore di Lupi",      desc:"Sconfiggi 4 lupi o mannari",                                             target:4,     type:"kills_tag", tag:"lupo", difficulty:"facile"},
 {id:"w08",text:"Uccisore di Troll",       desc:"Sconfiggi 3 troll",                                                      target:3,     type:"kills_tag", tag:"troll", difficulty:"facile"},
 {id:"w09",text:"Collezionista",           desc:'Raccogli oggetti per valore totale di 3000 <span class="mk-coin"></span>',  target:3000,  type:"loot_value", difficulty:"facile"},
 {id:"w10",text:"Avventuriero Ricco",      desc:'Raccogli oggetti per valore totale di 8000 <span class="mk-coin"></span>',  target:8000,  type:"loot_value", difficulty:"medio"},
 {id:"w11",text:"Mercante di Tesori",      desc:'Raccogli oggetti per valore totale di 20000 <span class="mk-coin"></span>', target:20000, type:"loot_value", difficulty:"difficile"},
 {id:"w12",text:"Esploratore",             desc:"Parti in spedizione 20 volte",                                           target:20,    type:"missions_total", difficulty:"facile"},
 {id:"w13",text:"Veterano del Campo",      desc:"Parti in spedizione 35 volte",                                           target:35,    type:"missions_total", difficulty:"medio"},
 {id:"w14",text:"Eroe Leggendario",        desc:"Parti in spedizione 50 volte",                                           target:50,    type:"missions_total", difficulty:"difficile"},
 {id:"w15",text:"Fortunato",               desc:"Effettua 20 scoperte o ritrovamenti di tesori",                          target:20,    type:"discoveries", difficulty:"facile"},
 {id:"w16",text:"Trovatore",               desc:"Effettua 40 scoperte o ritrovamenti di tesori",                          target:40,    type:"discoveries", difficulty:"difficile"},
 {id:"w17",text:"Cerca Reliquie",          desc:"Trova 10 reliquie in esplorazione",                                      target:10,    type:"relics_found", difficulty:"difficile"},
 {id:"w18",text:"Guardiano delle Reliquie",desc:"Trova 15 reliquie in esplorazione",                                      target:15,    type:"relics_found", difficulty:"difficile"},
 {id:"w19",text:"Fuggitivo",               desc:"Fuggi con successo da 5 combattimenti",                                  target:5,     type:"fled", difficulty:"facile"},
 {id:"w20",text:"Sopravvissuto",           desc:"Fuggi con successo da 10 combattimenti",                                 target:10,    type:"fled", difficulty:"medio"},
 {id:"w21",text:"Sterminatore di Mummie",  desc:"Sconfiggi 2 mummie o faraoni",                                           target:2,     type:"kills_tag", tag:"mummia", difficulty:"medio"},
 {id:"w22",text:"Ammazza Colossi",         desc:"Sconfiggi 8 giganti, ciclopi o troll",                                   target:8,     type:"kills_tag", tag:"gigante", tags:["gigante","ciclope","troll"], difficulty:"medio"},
 {id:"w23",text:"Cacciatore di Demoni",    desc:"Sconfiggi 5 demoni",                                                     target:5,     type:"kills_tag", tag:"demone", difficulty:"medio"},
 {id:"w24",text:"Piccolo Tesoro",          desc:'Guadagna 2500 <span class="mk-coin"></span> dalle spedizioni',           target:2500,  type:"denari_earned", difficulty:"facile"},
 {id:"w25",text:"Grande Fortuna",          desc:'Guadagna 6000 <span class="mk-coin"></span> dalle spedizioni',           target:6000,  type:"denari_earned", difficulty:"medio"},
 {id:"w26",text:"Nemici Potenti",          desc:"Sconfiggi 6 nemici di Grado III o superiore",                            target:6,     type:"kills_lvl", minLvl:41, difficulty:"difficile"},
 {id:"w27",text:"Coraggioso",              desc:"Sconfiggi 1 nemico di Grado IV o superiore",                             target:1,     type:"kills_lvl", minLvl:81, difficulty:"difficile"},
 {id:"w28",text:"Leggenda",                desc:"Sconfiggi 2 nemici di Grado IV o superiore",                             target:2,     type:"kills_lvl", minLvl:81, difficulty:"difficile"},
 {id:"w29",text:"Predatore Seriale",       desc:"Sconfiggi 12 nemici umanoidi",                                           target:12,    type:"kills_human", difficulty:"facile"},
 {id:"w30",text:"Giustiziere",             desc:"Sconfiggi 25 nemici umanoidi",                                           target:25,    type:"kills_human", difficulty:"difficile"},
 {id:"w31",text:"Razziatore",              desc:"Ottieni equipaggiamento da 5 nemici sconfitti",                          target:5,     type:"equip_looted", difficulty:"facile"},
 {id:"w32",text:"Armaiolo di Guerra",      desc:"Ottieni equipaggiamento da 10 nemici sconfitti",                         target:10,    type:"equip_looted", difficulty:"medio"},
 {id:"w33",text:"Cacciatore di Bestie",    desc:"Sconfiggi 20 bestie selvagge",                                           target:20,    type:"kills_tag", tag:"bestia", difficulty:"medio"},
 {id:"w34",text:"Sterminatore di Ragni",   desc:"Sconfiggi 3 ragni",                                                      target:3,     type:"kills_tag", tag:"ragno", difficulty:"facile"},
 {id:"w35",text:"Nemico dei Banditi",      desc:"Sconfiggi 4 banditi, ladri o pirati",                                    target:4,     type:"kills_tag", tag:"bandito", difficulty:"facile"},
 {id:"w36",text:"Puro Terrore",            desc:"Vinci 10 combattimenti consecutivi",                                     target:10,    type:"win_streak", difficulty:"difficile"},
 {id:"w37",text:"Resistente",              desc:"Vinci un combattimento restando con meno del 20% PV",                    target:1,     type:"survived_low_hp", difficulty:"facile"},
 {id:"w38",text:"Zona di Guerra",          desc:"Affronta 20 combattimenti",                                              target:20,    type:"combats_total", difficulty:"facile"},
 {id:"w39",text:"Pacifista Armato",        desc:"Completa 8 spedizioni senza perdere PV",                                 target:8,     type:"no_damage_missions", difficulty:"facile"},
 {id:"w40",text:"Cacciatore di Teste",     desc:"Sconfiggi 35 nemici qualsiasi",                                          target:35,    type:"kills_any", difficulty:"medio"},
 {id:"w41",text:"Scopritore",              desc:"Trova 8 oggetti rari (grado/rarità 4+)",                                 target:8,     type:"rare_finds", difficulty:"medio"},
 {id:"w42",text:"Alchimista",              desc:"Raccogli 25 oggetti diversi nella settimana",                            target:25,    type:"unique_finds", difficulty:"medio"},
 {id:"w43",text:"Ammazza Golem",           desc:"Sconfiggi 3 golem o colossi",                                            target:3,     type:"kills_tag", tag:"golem", difficulty:"medio"},
 {id:"w44",text:"Cacciatore di Spiriti",   desc:"Sconfiggi 10 spiriti o spettri",                                         target:10,    type:"kills_tag", tag:"spirito", difficulty:"facile"},
 {id:"w45",text:"Distruttore di Elementali",desc:"Sconfiggi 2 elementali",                                                target:2,     type:"kills_tag", tag:"elementale", difficulty:"medio"},
 {id:"w46",text:"Grande Esploratore",      desc:"Parti in spedizione 65 volte",                                           target:65,    type:"missions_total", difficulty:"difficile"},
 {id:"w47",text:"Ricchissimo",             desc:'Guadagna 15000 <span class="mk-coin"></span> dalle spedizioni',          target:15000, type:"denari_earned", difficulty:"difficile"},
 {id:"w48",text:"Terrore del Bestiario",   desc:"Affronta 25 nemici diversi nella settimana",                             target:25,    type:"unique_enemies", difficulty:"difficile"},
 {id:"w49",text:"Sterminatore Totale",     desc:"Sconfiggi 50 nemici qualsiasi",                                          target:50,    type:"kills_any", difficulty:"difficile"},
 {id:"w50",text:"Grande Cacciatore",       desc:"Sconfiggi 1 nemico di Grado V o superiore",                              target:1,     type:"kills_lvl", minLvl:121, difficulty:"difficile"},
];

/* ══════════════════════════════════════════════════════════
 IMMAGINI — percorsi standardizzati
 img/ranks/<titolo_minuscolo>.png — avatar per ogni rango (27 file)
 img/enemies/<id>.png — una per nemico (e001…e190)
 img/equip/<id>.png — una per ogni arma, scudo e armatura (a11…g105, 300 file)
 img/treasures/<id>.png — una per ogni tesoro (t001…t100, al001…al180, gl01…gl10, r01…r20, mat_*)
 img/trophies/<id>.png — una per ogni trofeo (day_perfect, e01…e50, w01…w50)
 Se un file manca, il codice mostra l'icona/simbolo di fallback.
══════════════════════════════════════════════════════════ */

/** Tutti i titoli/ranghi con il percorso immagine corrispondente */
export const RANK_IMG_MAP = {}; // popolato dopo rankTitles

/* ══════════════════════════════════════════════════════════
 EQUIPMENT POOL — 300 pezzi (50 per slot × 6 slot, 5 per tier nei tier 1-10)
 Slot: testa, torace, braccia, mano_dx, mano_sx, gambe
 Statistiche: attacco (Forza), difesa, velocita, destrezza, critico
 Rarità: comune (costruibile dal fabbro o loot), magico (solo loot), leggendario (solo loot)
══════════════════════════════════════════════════════════ */
export const EQUIP_SLOTS = ["testa", "torace", "braccia", "mano_dx", "mano_sx", "gambe"];

export const SLOT_LABELS = {
  testa:   "Testa",
  torace:  "Torace",
  braccia: "Braccia",
  mano_dx: "Mano Destra",
  mano_sx: "Mano Sinistra",
  gambe:   "Gambe",
};

const SLOT_PREFIX = {
  mano_dx: "a",
  testa:   "e",
  mano_sx: "s",
  torace:  "c",
  gambe:   "g",
  braccia: "b",
};

const TIER_DEFAULT_RECIPES = {
  1: [
    [{ id: "mat_legno", qty: 2 }],
    [{ id: "mat_legno", qty: 3 }],
    [{ id: "mat_legno", qty: 2 }, { id: "mat_ambra", qty: 1 }],
  ],
  2: [
    [{ id: "mat_legno", qty: 2 }, { id: "mat_carbone", qty: 1 }],
    [{ id: "mat_carbone", qty: 2 }, { id: "mat_rame", qty: 1 }],
    [{ id: "mat_ambra", qty: 2 }, { id: "mat_rame", qty: 1 }],
  ],
  3: [
    [{ id: "mat_rame", qty: 2 }, { id: "mat_carbone", qty: 2 }],
    [{ id: "mat_rame", qty: 3 }, { id: "mat_carbone", qty: 2 }],
    [{ id: "mat_rame", qty: 2 }, { id: "mat_ambra", qty: 2 }],
  ],
  4: [
    [{ id: "mat_bronzo", qty: 2 }, { id: "mat_carbone", qty: 2 }],
    [{ id: "mat_bronzo", qty: 3 }, { id: "mat_rame", qty: 2 }],
    [{ id: "mat_bronzo", qty: 3 }, { id: "mat_ferro", qty: 1 }],
  ],
  5: [
    [{ id: "mat_ferro", qty: 2 }, { id: "mat_carbone", qty: 3 }],
    [{ id: "mat_ferro", qty: 3 }, { id: "mat_bronzo", qty: 2 }],
    [{ id: "mat_ferro", qty: 4 }, { id: "mat_carbone", qty: 2 }],
  ],
  6: [
    [{ id: "mat_ferro", qty: 3 }, { id: "mat_granito", qty: 2 }],
    [{ id: "mat_granito", qty: 3 }, { id: "mat_ferro", qty: 3 }],
    [{ id: "mat_granito", qty: 3 }, { id: "mat_argento", qty: 1 }],
  ],
  7: [
    [{ id: "mat_argento", qty: 2 }, { id: "mat_granito", qty: 2 }],
    [{ id: "mat_argento", qty: 3 }, { id: "mat_ferro", qty: 3 }],
    [{ id: "mat_argento", qty: 4 }, { id: "mat_granito", qty: 2 }],
  ],
  8: [
    [{ id: "mat_oro", qty: 2 }, { id: "mat_argento", qty: 2 }],
    [{ id: "mat_oro", qty: 3 }, { id: "mat_topazio", qty: 2 }],
    [{ id: "mat_topazio", qty: 3 }, { id: "mat_oro", qty: 2 }],
  ],
  9: [
    [{ id: "mat_ossidiana", qty: 3 }, { id: "mat_topazio", qty: 2 }],
    [{ id: "mat_ossidiana", qty: 3 }, { id: "mat_rubino", qty: 2 }],
    [{ id: "mat_rubino", qty: 3 }, { id: "mat_ossidiana", qty: 3 }],
  ],
  10: [
    [{ id: "mat_platino", qty: 3 }, { id: "mat_rubino", qty: 2 }],
    [{ id: "mat_platino", qty: 3 }, { id: "mat_diamante", qty: 2 }],
    [{ id: "mat_diamante", qty: 3 }, { id: "mat_platino", qty: 3 }],
  ],
};

function genEquip(slot, tier, idx, name, bonus, desc, opts = {}) {
  const priceBase = [0, 45, 110, 240, 450, 780, 1250, 1900, 2750, 3900, 5800];
  const priceVar  = [0, 12, 25,  50,  85,  120, 170,  230,  310,  450,  600];
  const rarita = opts.rarita || (idx <= 3 ? "comune" : idx === 4 ? "magico" : "leggendario");
  const raritaMult = rarita === "leggendario" ? 1.4 : rarita === "magico" ? 1.2 : 1.0;
  const prezzo = Math.round((priceBase[tier] + (idx - 1) * priceVar[tier]) * raritaMult);
  const fonte = opts.fonte || (idx <= 2 ? ["fabbro"] : (idx === 3 && tier <= 6) ? ["fabbro"] : ["loot"]);
  const handType = opts.handType || (slot === "mano_dx" ? "1h" : slot === "mano_sx" ? "shield" : null);
  const recipe = fonte.includes("fabbro")
    ? (opts.recipe || (TIER_DEFAULT_RECIPES[tier] && TIER_DEFAULT_RECIPES[tier][Math.min(2, idx - 1)]) || [{ id: "mat_legno", qty: 2 }])
    : null;
  const prefix = SLOT_PREFIX[slot] || slot[0];
  const icon = slot === "mano_dx" ? "🗡️" : (slot === "mano_sx" && handType === "1h" ? "🗡️" : "🛡️");
  const id = `${prefix}${tier}${idx}`;
  return {
    id,
    slot,
    handType,
    rarita,
    icon,
    img: opts.img || `img/equip/${id}.png`,
    tier,
    name,
    bonus,
    desc,
    prezzo,
    fonte,
    recipe,
  };
}

export const EQUIPMENT_POOL = [
  // ══════════════════════════════════════════════════════════
  // 1. MANO DESTRA (50 Armi Principali: 1H e 2H)
  // ══════════════════════════════════════════════════════════
  // Tier 1
  genEquip("mano_dx",1,1,"Coltello da Scuoiatore",      {attacco:2,velocita:1,destrezza:1},           "Lama corta in ferro grezzo, leggera e rapida nei fendenti ravvicinati", {handType:"1h"}),
  genEquip("mano_dx",1,2,"Randello Ferrato",            {attacco:4,velocita:-1},                      "Bastone di frassino appesantito da chiodi in ferro battuto", {handType:"1h"}),
  genEquip("mano_dx",1,3,"Forcone da Guerra",           {attacco:6,difesa:1,velocita:-2,destrezza:-1},"Attrezzo contadino riadattato a lancia lunga per tenere a bada le belve", {handType:"2h"}),
  genEquip("mano_dx",1,4,"Pugnale di Selce Nera",       {attacco:3,velocita:2,critico:3,destrezza:1}, "Lama rituale scheggiata da una vena vulcanica che vibra al buio", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",1,5,"Spada Spezzata del Disertore",{attacco:6,critico:4,velocita:1,difesa:-1},   "Vecchia lama militare riforgiata nel sangue lungo i confini della foresta", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 2
  genEquip("mano_dx",2,1,"Spada Corta da Fante",        {attacco:5,velocita:1,destrezza:1},           "Ordinanza leggera della milizia cittadina, ben bilanciata per le stoccate", {handType:"1h"}),
  genEquip("mano_dx",2,2,"Mazza Chiodata",              {attacco:7,critico:1,velocita:-1},            "Testa di ferro massiccio progettata per ammaccare elmi e piastre", {handType:"1h"}),
  genEquip("mano_dx",2,3,"Picca da Trincea",            {attacco:10,difesa:2,velocita:-2,destrezza:-1},"Lunga asta di rovere con punta piramidale, richiede entrambe le mani", {handType:"2h"}),
  genEquip("mano_dx",2,4,"Sciabola del Contrabbandiere",{attacco:7,velocita:3,destrezza:2,critico:2}, "Lama ricurva incisa con segni del vento che fende l'aria senza rumore", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",2,5,"Maglio del Capominiera",      {attacco:13,critico:5,velocita:-3,destrezza:-2},"Pesante martello a due mani intriso del calore delle gallerie profonde", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 3
  genEquip("mano_dx",3,1,"Spada d'Arme",                {attacco:8,difesa:1,destrezza:1},             "Classica spada dritta a doppio filo con elsa a croce in acciaio temprato", {handType:"1h"}),
  genEquip("mano_dx",3,2,"Ascia Barbuta",               {attacco:11,critico:2,velocita:-1,difesa:-1}, "Scure a una mano dal tagliente allungato per agganciare gli scudi avversari", {handType:"1h"}),
  genEquip("mano_dx",3,3,"Alabarda da Guardia",         {attacco:15,difesa:3,velocita:-2,destrezza:-2},"Combina scure, lancia e uncino su un'asta di due metri", {handType:"2h"}),
  genEquip("mano_dx",3,4,"Stocco d'Argento Vivo",       {attacco:10,velocita:4,destrezza:3,critico:4},"Lama sottile temprata in sali alchemici, micidiale nei punti vitali", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",3,5,"Spadone del Giudice",         {attacco:19,critico:6,difesa:2,velocita:-3},  "Lama di esecuzione a due mani recante i versi di un antico codice penale", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 4
  genEquip("mano_dx",4,1,"Sciabola da Abordaggio",      {attacco:13,velocita:2,destrezza:2},          "Lama corta e robusta con guardia a cestello per proteggere le nocche", {handType:"1h"}),
  genEquip("mano_dx",4,2,"Martello da Guerra",          {attacco:16,critico:3,velocita:-2},           "Becco di corvo posteriore e testa battente per sfondare le corazze pesanti", {handType:"1h"}),
  genEquip("mano_dx",4,3,"Spadone da Fante",            {attacco:22,critico:4,velocita:-3,destrezza:-2},"Zweihänder d'acciaio con ricasso in cuoio per le prese ravvicinate", {handType:"2h"}),
  genEquip("mano_dx",4,4,"Lama Nera di Corallo",        {attacco:16,velocita:3,critico:5,destrezza:2},"Forgiata dai pirati abissali con corallo nero indurito dal sangue", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",4,5,"Tridente del Naufrago Re",    {attacco:26,difesa:4,critico:5,velocita:-2},  "Arma inastata a tre punte che richiama la furia delle mareggiate", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 5
  genEquip("mano_dx",5,1,"Rapiera da Duello",           {attacco:18,velocita:4,destrezza:3,critico:3},"Lama flessibile ed elegante, progettata per affondi fulminei", {handType:"1h"}),
  genEquip("mano_dx",5,2,"Spada Bastarda",              {attacco:21,difesa:2,critico:2,velocita:-1},  "Lama lunga e solida, bilanciata per fendenti potenti a una mano", {handType:"1h"}),
  genEquip("mano_dx",5,3,"Berdica del Nord",            {attacco:29,critico:6,velocita:-4,destrezza:-2},"Enorme lama a mezzaluna montata su asta, spacca scudi e cavalli", {handType:"2h"}),
  genEquip("mano_dx",5,4,"Brando delle Braci",          {attacco:23,critico:6,velocita:2,difesa:-2},  "Lama perennemente rovente lungo il filo, lascia scie di cenere nell'aria", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",5,5,"Claymore dei Venti Gelidi",   {attacco:34,velocita:3,critico:7,difesa:-2},  "Spadone leggendario dei clan montani, leggero come il vento di tormenta", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 6
  genEquip("mano_dx",6,1,"Cinquedea Veneziana",         {attacco:23,velocita:3,critico:4,destrezza:2},"Lama larga alla base e scanalata, letale negli scontri stretti", {handType:"1h"}),
  genEquip("mano_dx",6,2,"Mazza Flangiata d'Acciaio",   {attacco:27,difesa:2,critico:3,velocita:-2},  "Sei alette d'acciaio temprato che non rimbalzano mai sulle piastre", {handType:"1h"}),
  genEquip("mano_dx",6,3,"Lancia da Cavalleria Pesante",{attacco:36,difesa:4,velocita:-3,destrezza:-2},"Lunga lancia d'assalto bilanciata per impatti devastanti a due mani", {handType:"2h"}),
  genEquip("mano_dx",6,4,"Spada Runica del Tuono",      {attacco:28,velocita:5,critico:6,destrezza:2},"Incisa con glifi celesti che scaricano archi voltaici a ogni parata", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",6,5,"Falce Lunare dell'Eclissi",   {attacco:42,critico:10,destrezza:3,difesa:-4},"Grande falce da guerra a due mani che miete le ombre stesse dei nemici", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 7
  genEquip("mano_dx",7,1,"Khopesh delle Dune",          {attacco:29,velocita:3,critico:4,destrezza:2},"Spada-falce in bronzo e acciaio meteorico usata dalle guardie reali", {handType:"1h"}),
  genEquip("mano_dx",7,2,"Scimitarra di Damasco",       {attacco:32,velocita:4,destrezza:4,critico:3},"Acciaio marezzato a cento strati, scorre come acqua tra le difese", {handType:"1h"}),
  genEquip("mano_dx",7,3,"Glaive del Guardiano",        {attacco:43,difesa:5,critico:4,velocita:-3},  "Lama ricurva su lunga asta dorata, orgoglio dei custodi del tempio", {handType:"2h",fonte:["loot"]}),
  genEquip("mano_dx",7,4,"Lama Velenosa di Scorpione",  {attacco:35,velocita:5,critico:8,destrezza:3},"Scanalature interne rilasciano una neurotossina a ogni ferita inflitta", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",7,5,"Spadone del Re Sepolto",      {attacco:50,difesa:4,critico:8,velocita:-4},  "Colossale lama cerimoniale intrisa del potere necromantico delle piramidi", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 8
  genEquip("mano_dx",8,1,"Spada Lunga in Mithril",      {attacco:36,velocita:6,destrezza:4,critico:3},"Forgiata nel raro argento delle vette, pesa la metà dell'acciaio comune", {handType:"1h"}),
  genEquip("mano_dx",8,2,"Ascia Reale a Mano Singola",  {attacco:40,critico:6,difesa:2,velocita:-1},  "Lama d'oro temprato e acciaio scuro, spezza scudi e volontà", {handType:"1h"}),
  genEquip("mano_dx",8,3,"Martello Colossale dei Titani",{attacco:53,critico:8,velocita:-5,destrezza:-3},"Blocco di metallo astrale che richiede forza sovrumana per essere brandito", {handType:"2h",fonte:["loot"]}),
  genEquip("mano_dx",8,4,"Stocco Astrale",              {attacco:42,velocita:7,destrezza:5,critico:7},"La punta brilla come una stella fissa, guidando la mano verso il cuore", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",8,5,"Alabarda del Sole Nero",      {attacco:58,difesa:6,critico:9,velocita:-3},  "Reliquia bellica di un impero caduto, avvolta da una corona di fuoco oscuro", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 9
  genEquip("mano_dx",9,1,"Lama d'Ossidiana Infernale",  {attacco:44,velocita:5,critico:7,difesa:-2},  "Vetro vulcanico dell'Oltretomba affilato a livello molecolare", {handType:"1h"}),
  genEquip("mano_dx",9,2,"Mazza del Signore dei Morti", {attacco:48,difesa:4,critico:5,velocita:-2},  "Testa forgiata a forma di teschio coronato che rintocca a ogni impatto", {handType:"1h"}),
  genEquip("mano_dx",9,3,"Falce del Mietitore d'Anime", {attacco:63,critico:12,velocita:-3,difesa:-4},"Lunga falce spettrale a due mani che recide il legame tra corpo e spirito", {handType:"2h",fonte:["loot"]}),
  genEquip("mano_dx",9,4,"Spada del Vuoto Silente",     {attacco:51,velocita:6,destrezza:5,critico:8},"Non emette alcun suono quando colpisce, divorando la luce circostante", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",9,5,"Zweihänder dell'Abisso",      {attacco:68,critico:11,difesa:5,velocita:-4}, "Spadone monumentale temprato nelle fucine demoniache del nono cerchio", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 10
  genEquip("mano_dx",10,1,"Spada Celata di Platino",    {attacco:52,velocita:7,destrezza:6,critico:6},"Lama perfetta forgiata nel metallo incorruttibile dell'Empireo", {handType:"1h"}),
  genEquip("mano_dx",10,2,"Scettro Bellico del Sovrano",{attacco:56,difesa:6,critico:7,velocita:-1},  "Simbolo di dominio assoluto, capace di frantumare barriere divine", {handType:"1h"}),
  genEquip("mano_dx",10,3,"Lancia del Firmamento",      {attacco:72,difesa:8,destrezza:5,velocita:-2},"Asta di luce solidificata che richiede entrambe le mani per essere dominata", {handType:"2h",fonte:["loot"]}),
  genEquip("mano_dx",10,4,"Lama dell'Asceso",           {attacco:62,velocita:8,critico:10,destrezza:6},"Arma primordiale che risponde istantaneamente al pensiero del portatore", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_dx",10,5,"Excalibur del Crepuscolo",   {attacco:82,critico:14,difesa:6,velocita:-2}, "Lo spadone definitivo, forgiato all'alba del mondo per abbattere gli dèi", {handType:"2h",rarita:"leggendario",fonte:["loot"]}),

  // ══════════════════════════════════════════════════════════
  // 2. MANO SINISTRA (50 Scudi e Armi Secondarie 1H)
  // ══════════════════════════════════════════════════════════
  // Tier 1
  genEquip("mano_sx",1,1,"Brocchiere di Legno",         {difesa:2,destrezza:1},                       "Piccolo scudo tondo da pugno, utile per deviare fendenti rapidi", {handType:"shield"}),
  genEquip("mano_sx",1,2,"Tavola di Rovere Ferrata",    {difesa:4,velocita:-1,destrezza:-1},          "Asse spessa rinforzata con fasce di ferro grezzo, pesante ma solida", {handType:"shield"}),
  genEquip("mano_sx",1,3,"Coltello da Caccia Secondario",{attacco:2,velocita:2,critico:1},            "Lama corta bilanciata per essere impugnata nella mano non dominante", {handType:"1h"}),
  genEquip("mano_sx",1,4,"Targa d'Ambra Silvana",       {difesa:4,velocita:1,destrezza:2},            "Scudo leggero incrostato di resina fossile che attutisce i colpi", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",1,5,"Artiglio del Branco",         {attacco:4,velocita:3,critico:3,difesa:-1},   "Pugnale ricurvo ricavato dalla zanna di un lupo alfa antico", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 2
  genEquip("mano_sx",2,1,"Rotella di Cuoio Bollito",    {difesa:4,velocita:1,destrezza:1},            "Scudo circolare foderato in cuoio indurito a cera, molto maneggevole", {handType:"shield"}),
  genEquip("mano_sx",2,2,"Scudo Rotondo Vichingo",      {difesa:7,velocita:-1,destrezza:-1},          "Tavole di tiglio con umbone centrale in ferro per respingere gli assalti", {handType:"shield"}),
  genEquip("mano_sx",2,3,"Daga da Parata",              {attacco:4,difesa:2,destrezza:2},             "Guardia ad anello progettata per intrappolare la lama avversaria", {handType:"1h"}),
  genEquip("mano_sx",2,4,"Stiletto delle Ombre",        {attacco:6,velocita:3,critico:4,destrezza:2}, "Lama a sezione triangolare per colpi furtivi con la mano sinistra", {handType:"1h",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",2,5,"Scudo del Minatore Sepolto",  {difesa:10,attacco:2,velocita:-2,destrezza:-1},"Piastra di carrello minerario temprata da crolli e fiamme sotterranee", {handType:"shield",rarita:"leggendario",fonte:["loot"]}),
  // Tier 3
  genEquip("mano_sx",3,1,"Brocchiere d'Acciaio",        {difesa:6,destrezza:2,critico:1},             "Scudo da duello interamente metallico, eccellente per il contrattacco", {handType:"shield"}),
  genEquip("mano_sx",3,2,"Scudo a Goccia Normanno",     {difesa:11,velocita:-2,destrezza:-1},         "Profilo allungato che protegge dal torso fino al ginocchio sinistro", {handType:"shield"}),
  genEquip("mano_sx",3,3,"Manosinistra da Duello",      {attacco:6,difesa:3,destrezza:2,critico:2},   "Daga rinascimentale con vela protettiva e lama spezza-punte", {handType:"1h"}),
  genEquip("mano_sx",3,4,"Scudo Eraldico Benedetto",    {difesa:12,velocita:1,destrezza:1},           "Dipinto con i colori di un ordine cavalleresco, infonde calma in mischia", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",3,5,"Zanna Gemella del Gladiatore",{attacco:10,velocita:4,critico:5,destrezza:2},"Spada corta da arena pensata per chi combatte senza scudo", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 4
  genEquip("mano_sx",4,1,"Targa Chiodata da Corsaro",   {difesa:9,attacco:2,destrezza:2},             "Munita di uno spuntone centrale per colpire con il dorso dello scudo", {handType:"shield"}),
  genEquip("mano_sx",4,2,"Pavese da Fanteria",          {difesa:15,velocita:-3,destrezza:-2},         "Grande scudo rettangolare in grado di fermare dardi e fendenti pesanti", {handType:"shield"}),
  genEquip("mano_sx",4,3,"Trincia-Lame Dentato",        {attacco:9,difesa:4,critico:3,destrezza:2},   "Profonde intaccature lungo il dorso permettono di spezzare le spade nemiche", {handType:"1h"}),
  genEquip("mano_sx",4,4,"Rotella delle Maree",         {difesa:14,velocita:2,destrezza:3},           "Forgiata in bronzo marino, devia i colpi con la fluidità dell'acqua", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",4,5,"Arpione Corto del Kraken",    {attacco:14,critico:6,velocita:3,difesa:2},   "Lama secondaria uncinata ricavata dal rostro di un mostro degli abissi", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 5
  genEquip("mano_sx",5,1,"Scudo Riscaldato da Sella",   {difesa:13,velocita:1,destrezza:2},           "Scudo triangolare compatto, ideale per non ostacolare i movimenti", {handType:"shield"}),
  genEquip("mano_sx",5,2,"Scudo Torre Legionario",      {difesa:20,velocita:-3,destrezza:-3},         "Muraglia portatile curvata che copre l'intero corpo del guerriero", {handType:"shield"}),
  genEquip("mano_sx",5,3,"Wakizashi d'Acciaio Piegato", {attacco:13,velocita:4,critico:4,destrezza:3},"Spada corta orientale dal filo rasoio per doppi fendenti incrociati", {handType:"1h"}),
  genEquip("mano_sx",5,4,"Scudo Glaciale delle Vette",  {difesa:19,attacco:3,velocita:-1},            "Ricoperto di ghiaccio perenne che intorpidisce le braccia di chi lo colpisce", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",5,5,"Lama d'Ombra Secondaria",     {attacco:18,velocita:6,critico:7,destrezza:4},"Appare e scompare tra le dita della mano sinistra, impossibile da prevedere", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 6
  genEquip("mano_sx",6,1,"Rotella d'Acciaio Incisa",    {difesa:16,destrezza:3,velocita:2},           "Scudo leggero nervato che fa scivolare via anche i colpi di mazza", {handType:"shield"}),
  genEquip("mano_sx",6,2,"Grande Bastione d'Assedio",   {difesa:25,velocita:-4,destrezza:-3},         "Lastra d'acciaio massiccio progettata per avanzare sotto il fuoco nemico", {handType:"shield"}),
  genEquip("mano_sx",6,3,"Kriss Serpeggiante",          {attacco:17,velocita:4,critico:6,destrezza:3},"Pugnale a lama ondulata che lacera le giunture delle armature", {handType:"1h"}),
  genEquip("mano_sx",6,4,"Scudo di Scaglie di Wyvern",  {difesa:23,velocita:2,destrezza:2},           "Leggero come il cuoio ma più duro del ferro grazie alle scaglie draconiche", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",6,5,"Egida del Fulmine Bianco",    {difesa:27,velocita:3,attacco:4,destrezza:2}, "Scudo leggendario dei cieli che respinge gli assalti con un boato di tuono", {handType:"shield",rarita:"leggendario",fonte:["loot"]}),
  // Tier 7
  genEquip("mano_sx",7,1,"Targa Dorata del Deserto",    {difesa:20,velocita:2,destrezza:3},           "Scudo curvo in lega d'oro e bronzo che riflette la luce accecando il nemico", {handType:"shield"}),
  genEquip("mano_sx",7,2,"Scudo Sarcofago",             {difesa:30,velocita:-4,destrezza:-3},         "Pesante scudo torre scolpito come il coperchio di una tomba regale", {handType:"shield"}),
  genEquip("mano_sx",7,3,"Katar da Pugno",              {attacco:22,velocita:5,critico:7,destrezza:3},"Pugnale a spinta con impugnatura trasversale, estensione naturale del braccio", {handType:"1h",fonte:["loot"]}),
  genEquip("mano_sx",7,4,"Scudo dello Scarabeo Sacro",  {difesa:27,destrezza:4,critico:3},            "Avvolto da un campo di sabbia vorticosa che devia i fendenti", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",7,5,"Zanna di Anubi",              {attacco:27,velocita:6,critico:9,difesa:3},   "Lama corta cerimoniale usata per pesare il cuore dei guerrieri caduti", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 8
  genEquip("mano_sx",8,1,"Brocchiere di Mithril",       {difesa:24,velocita:4,destrezza:5},           "Talmente leggero da sembrare privo di peso, perfetto per schivare e parare", {handType:"shield"}),
  genEquip("mano_sx",8,2,"Muro dei Titani",             {difesa:36,attacco:3,velocita:-5,destrezza:-4},"Scudo colossale forgiato per reggere l'urto di giganti e draghi", {handType:"shield"}),
  genEquip("mano_sx",8,3,"Daga Reale in Topazio",       {attacco:27,velocita:5,critico:8,destrezza:4},"Lama secondaria della guardia imperiale che brilla di luce solare", {handType:"1h",fonte:["loot"]}),
  genEquip("mano_sx",8,4,"Scudo Specchio Arcano",       {difesa:32,destrezza:5,velocita:3},           "Superficie levigata a specchio che disorienta chiunque tenti di affondare il colpo", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",8,5,"Lama Gemella delle Stelle",   {attacco:33,velocita:8,critico:10,destrezza:5},"Forgiata dallo stesso meteorite della Spada delle Stelle per il dual-wielding", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 9
  genEquip("mano_sx",9,1,"Targa d'Ossidiana Tagliente", {difesa:28,attacco:6,critico:4,destrezza:2},  "I bordi affilati dello scudo trasformano ogni parata in un fendente", {handType:"shield"}),
  genEquip("mano_sx",9,2,"Bastione delle Anime Dannate",{difesa:42,velocita:-5,destrezza:-3},         "Pesante scudo nero su cui affiorano i volti pietrificati dei caduti", {handType:"shield"}),
  genEquip("mano_sx",9,3,"Stiletto Cremisi del Vampiro",{attacco:33,velocita:7,critico:9,destrezza:4},"Daga sottile dell'Oltretomba che cerca istintivamente le arterie scoperte", {handType:"1h",fonte:["loot"]}),
  genEquip("mano_sx",9,4,"Egida Spettrale",             {difesa:37,velocita:4,destrezza:6},           "Parzialmente incorporea, assorbe l'energia cinetica senza trasmettere l'urto", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",9,5,"Artiglio del Signore Abissale",{attacco:40,velocita:8,critico:12,difesa:4}, "Lama secondaria demoniaca viva che squarcia ferro e carne con uguale facilità", {handType:"1h",rarita:"leggendario",fonte:["loot"]}),
  // Tier 10
  genEquip("mano_sx",10,1,"Rotella di Platino Celeste", {difesa:34,velocita:5,destrezza:6},           "Scudo da duello divino, bilanciato con perfezione geometrica assoluta", {handType:"shield"}),
  genEquip("mano_sx",10,2,"Bastione Incorruttibile",    {difesa:48,velocita:-4,destrezza:-2},         "Scudo torre forgiato in diamante e platino, nessuna forza mortale può incrinare", {handType:"shield"}),
  genEquip("mano_sx",10,3,"Daga di Luce Solida",        {attacco:39,velocita:8,critico:10,destrezza:6},"Impugnatura d'oro da cui scaturisce una lama corta di puro fulgore", {handType:"1h",fonte:["loot"]}),
  genEquip("mano_sx",10,4,"Scudo dell'Orizzonte Eterno",{difesa:44,velocita:4,destrezza:5,attacco:4}, "Riflette la volta dell'Empireo, deviando i colpi prima ancora che arrivino", {handType:"shield",rarita:"magico",fonte:["loot"]}),
  genEquip("mano_sx",10,5,"Egida del Re Eterno",        {difesa:52,attacco:8,velocita:3,destrezza:5}, "Lo scudo supremo degli dèi, unisce difesa impenetrabile e grazia assoluta", {handType:"shield",rarita:"leggendario",fonte:["loot"]}),

  // ══════════════════════════════════════════════════════════
  // 3. TESTA (50 Elmi, Copricapi, Cappucci)
  // ══════════════════════════════════════════════════════════
  // Tier 1
  genEquip("testa",1,1,"Cappuccio di Lana Grezza",      {difesa:1,velocita:1,destrezza:1},            "Ripara dal freddo e lascia la visuale completamente libera"),
  genEquip("testa",1,2,"Cuffia di Cuoio Imbottita",     {difesa:2,destrezza:1},                       "Sottocasco trapuntato che attutisce le percosse alla testa"),
  genEquip("testa",1,3,"Cerchiata di Ferro",            {difesa:3,velocita:-1},                       "Banda di ferro chiodata attorno alle tempie con nasale dritto"),
  genEquip("testa",1,4,"Cappuccio del Bracconiere",     {difesa:2,destrezza:2,critico:2,velocita:1},  "Tessuto mimetico intriso di resine del bosco che acuisce i sensi", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",1,5,"Maschera di Corteccia Antica",  {difesa:4,attacco:2,destrezza:1,velocita:-1}, "Volto ligneo scolpito dagli spiriti silvani, dura come la quercia", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 2
  genEquip("testa",2,1,"Cappuccio in Pelle di Lupo",    {difesa:2,velocita:2,destrezza:1,critico:1},  "Leggero e caldo, permette movimenti rapidi del collo"),
  genEquip("testa",2,2,"Cappello di Ferro da Fante",    {difesa:4,destrezza:1},                       "Elmo a tesa larga che protegge dai fendenti dall'alto senza chiudere la vista"),
  genEquip("testa",2,3,"Elmo Normanno con Nasale",      {difesa:6,velocita:-1,destrezza:-1},          "Calotta conica in ferro battuto che fa scivolare via i colpi di spada"),
  genEquip("testa",2,4,"Diadema di Rame Runico",        {difesa:4,velocita:2,critico:3,destrezza:2},  "Cerchio metallico estratto dalle miniere che schiarisce i riflessi", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",2,5,"Elmo Chiuso del Caposquadra",   {difesa:8,attacco:2,velocita:-2,destrezza:-1},"Pesante celata forgiata per resistere ai crolli di roccia", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 3
  genEquip("testa",3,1,"Cappuccio di Maglia Fine",      {difesa:5,destrezza:1,velocita:1},            "Camaglio di anelli intrecciati che avvolge capo, nuca e spalle"),
  genEquip("testa",3,2,"Barbuta d'Acciaio",             {difesa:7,critico:1,destrezza:-1},            "Elmo integrale con apertura a T che coniuga protezione e respiro"),
  genEquip("testa",3,3,"Grande Elmo Crociato",          {difesa:10,velocita:-2,destrezza:-2},         "Cilindro d'acciaio piatto con strette fessure oculari, quasi impenetrabile"),
  genEquip("testa",3,4,"Celata del Duellante",          {difesa:7,velocita:3,destrezza:3,critico:2},  "Profilo aerodinamico temperato nell'argento per non rallentare mai lo sguardo", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",3,5,"Elmo Creato del Gladiatore",    {difesa:11,attacco:4,critico:3,destrezza:-1}, "Sormontato da una cresta bronzea insanguinata in cento battaglie nell'arena", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 4
  genEquip("testa",4,1,"Tricorno Foderato in Cuoio",    {difesa:7,velocita:3,destrezza:3,critico:2},  "Copricapo da capitano di ventura rinforzato internamente con lamine sottili"),
  genEquip("testa",4,2,"Morione Spagnolo",              {difesa:10,critico:2,destrezza:1},            "Elmo a cresta alta e falde ricurve, protegge il volto lasciando mira perfetta"),
  genEquip("testa",4,3,"Bacinetto a Muso di Cane",      {difesa:14,velocita:-2,destrezza:-2},         "Visiera conica allungata progettata per deviare lance e frecce"),
  genEquip("testa",4,4,"Cappuccio delle Nebbie Marine", {difesa:10,velocita:4,destrezza:4,critico:3}, "Tessuto incantato che confonde la sagoma della testa tra i flutti", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",4,5,"Elmo di Corallo del Re Pirata", {difesa:15,attacco:4,critico:4,velocita:-1},  "Incrostato di madrepore indistruttibili e forgiato nell'oro sommerso", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 5
  genEquip("testa",5,1,"Cappuccio Furtivo d'Ombra",     {difesa:10,velocita:4,destrezza:4,critico:3}, "Seta scura multistrato che permette una percezione periferica totale"),
  genEquip("testa",5,2,"Borgognotta da Ufficiale",      {difesa:14,attacco:2,critico:2},              "Elmo aperto con frontale e guanciali mobili, prediletto dai comandanti"),
  genEquip("testa",5,3,"Armet Completo da Giostra",     {difesa:19,velocita:-3,destrezza:-3},         "Elmo chiuso a piastre incernierate che blinda interamente testa e gola"),
  genEquip("testa",5,4,"Diadema del Gelo Boreale",      {difesa:14,velocita:4,critico:5,destrezza:3}, "Cristallo delle vette che mantiene la mente fredda e calcolatrice", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",5,5,"Elmo Cornuto del Valchiria",    {difesa:20,attacco:5,velocita:3,destrezza:-1},"Forgiato in acciaio bianco con ali laterali che fischiano nella carica", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 6
  genEquip("testa",6,1,"Fascia Tattica del Maestro",    {difesa:12,velocita:5,destrezza:5,critico:4}, "Rinforzata con piastre di titanio cucite nella seta, zero ingombro"),
  genEquip("testa",6,2,"Celata Gotica Scanalata",       {difesa:18,destrezza:1,velocita:-1},          "Nervature nell'acciaio aumentano la resistenza strutturale riducendo il peso"),
  genEquip("testa",6,3,"Elmo a Testa di Rospo",         {difesa:24,velocita:-4,destrezza:-3},         "Pesantissimo elmo da cavalleria imbullonato direttamente alla corazza"),
  genEquip("testa",6,4,"Elmo di Scaglie di Drago",      {difesa:21,attacco:4,critico:4,velocita:1},   "Modellato sul cranio di una viverna, resiste al fuoco e alle lame", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",6,5,"Corona di Ferro del Conquistatore",{difesa:25,attacco:6,critico:5,velocita:-1},"Cerchio bellico forgiato fondendo le spade di dieci re sconfitti", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 7
  genEquip("testa",7,1,"Turbante Corazzato del Deserto",{difesa:16,velocita:4,destrezza:4,critico:2}, "Strati di seta avvolti attorno a una calotta d'acciaio, protegge da sole e fendenti"),
  genEquip("testa",7,2,"Elmo a Maschera Immortale",     {difesa:22,attacco:3,critico:3,destrezza:-1}, "Maschera funeraria in bronzo dorato che cela ogni espressione di dolore"),
  genEquip("testa",7,3,"Grande Elmo del Custode",       {difesa:28,velocita:-3,destrezza:-3},         "Pesante elmo cerimoniale in lega d'oro e ferro meteorico", {fonte:["loot"]}),
  genEquip("testa",7,4,"Cappuccio del Miraggio",        {difesa:20,velocita:6,destrezza:6,critico:4}, "Rifrange la luce del deserto facendo apparire la testa spostata di un palmo", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",7,5,"Nemes d'Oro del Faraone",       {difesa:29,attacco:6,velocita:3,critico:5},   "Copricapo regale con l'ureo sacro che incenerisce lo sguardo dei vili", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 8
  genEquip("testa",8,1,"Diadema in Mithril Filigranato",{difesa:20,velocita:6,destrezza:6,critico:5}, "Leggero come una piuma, proietta un velo deflettente davanti al volto"),
  genEquip("testa",8,2,"Elmo Reale in Oro Temprato",    {difesa:26,attacco:4,critico:4,velocita:-1},  "Forgiato per la guardia del trono con visiera a griglia finissima"),
  genEquip("testa",8,3,"Casco Colossale di Granito",    {difesa:34,velocita:-4,destrezza:-4},         "Scolpito nel cuore della montagna e rinforzato con vene di metallo astrale", {fonte:["loot"]}),
  genEquip("testa",8,4,"Elmo delle Costellazioni",      {difesa:28,velocita:5,destrezza:5,critico:6}, "All'interno della visiera brillano mappe stellari che anticipano le mosse nemiche", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",8,5,"Teschio Coronato del Titano",   {difesa:36,attacco:8,critico:6,velocita:-3},  "Elmo ricavato dall'osso frontale di un antico gigante, indistruttibile", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 9
  genEquip("testa",9,1,"Cappuccio del Carnefice Nero",  {difesa:24,velocita:6,destrezza:5,critico:7}, "Cuoio d'ombra cucito con tendini demoniaci, ispira terrore puro"),
  genEquip("testa",9,2,"Elmo d'Ossidiana e Rubino",     {difesa:31,attacco:5,critico:5,velocita:-2},  "Cresta di vetro vulcanico con un rubino centrale che pulsa di furore"),
  genEquip("testa",9,3,"Elmo Chiuso del Cavaliere Nero",{difesa:39,velocita:-4,destrezza:-3},         "Acciaio dell'Oltretomba saldato a freddo, nessuna lama può penetrarlo", {fonte:["loot"]}),
  genEquip("testa",9,4,"Corona di Spine Spettrali",     {difesa:30,attacco:7,velocita:6,critico:8},   "Sussurra i punti deboli del nemico direttamente nella mente dell'eroe", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",9,5,"Elmo del Signore dell'Oblio",   {difesa:42,attacco:9,critico:8,velocita:-2},  "Chi guarda nelle sue fessure vuote dimentica come impugnare la spada", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 10
  genEquip("testa",10,1,"Aureola di Platino",           {difesa:29,velocita:8,destrezza:7,critico:7}, "Cerchio fluttuante di metallo divino che protegge il capo senza toccarlo"),
  genEquip("testa",10,2,"Elmo Alato dell'Empireo",      {difesa:36,attacco:6,velocita:4,critico:5},   "Forgiato nelle fucine celesti, unisce protezione regale e vista d'aquila"),
  genEquip("testa",10,3,"Grande Elmo di Diamante Puro", {difesa:46,velocita:-3,destrezza:-2},         "Sfaccettato da un unico blocco di diamante immortale", {fonte:["loot"]}),
  genEquip("testa",10,4,"Diadema dell'Onniscienza",     {difesa:38,velocita:8,destrezza:8,critico:9}, "Permette di percepire il flusso del tempo un istante prima del colpo", {rarita:"magico",fonte:["loot"]}),
  genEquip("testa",10,5,"Corona dell'Asceso Eterno",    {difesa:48,attacco:10,velocita:5,critico:8},  "Insegna suprema di chi ha superato i limiti mortali e sconfitto il pantheon", {rarita:"leggendario",fonte:["loot"]}),

  // ══════════════════════════════════════════════════════════
  // 4. TORACE (50 Corazze, Cotte di Maglia, Vesti)
  // ══════════════════════════════════════════════════════════
  // Tier 1
  genEquip("torace",1,1,"Tunica di Lino Spesso",        {difesa:2,velocita:1,destrezza:1},            "Veste robusta a trama fitta che non impaccia la corsa né la schivata"),
  genEquip("torace",1,2,"Gambeson Imbottito",           {difesa:3,velocita:-1},                       "Giacca trapuntata di cotone grezzo e crine, assorbe l'impatto delle mazze"),
  genEquip("torace",1,3,"Pettorale di Cuoio Crudo",     {difesa:4,velocita:-1,destrezza:-1},          "Pelli sovrapposte indurite nel sego bollente, rigido ma protettivo"),
  genEquip("torace",1,4,"Cappa Verde del Guardaboschi", {difesa:3,velocita:2,destrezza:3,critico:1},  "Intrecciata con fibre vive che si mimetizzano nel sottobosco", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",1,5,"Corazza di Corteccia di Treant",{difesa:6,attacco:1,velocita:-2,destrezza:-1},"Spessa scorza arborea rigenerante strappata a un antico spirito del bosco", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 2
  genEquip("torace",2,1,"Farsetto da Schermidore",      {difesa:4,velocita:2,destrezza:2},            "Pelle morbida rinforzata sul petto con stecche d'osso flessibili"),
  genEquip("torace",2,2,"Giaco di Maglia di Rame",      {difesa:7,velocita:-1},                       "Anelli metallici intrecciati che proteggono il busto dai tagli"),
  genEquip("torace",2,3,"Corazza a Scaglie di Ferro",   {difesa:9,velocita:-2,destrezza:-2},          "Centinaia di piastrine cucite su cuoio, rumorosa e pesante ma solida"),
  genEquip("torace",2,4,"Tunica Runica del Minatore",   {difesa:7,velocita:2,destrezza:2,critico:2},  "Tessuto ignifugo inciso con sigilli di protezione contro i crolli", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",2,5,"Pettorale del Re Cinghiale",   {difesa:11,attacco:3,velocita:-2,destrezza:-1},"Forgiato con ferro scuro e zanne ricurve, respinge chiunque carichi", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 3
  genEquip("torace",3,1,"Giaco in Pelle di Daino",      {difesa:7,velocita:3,destrezza:3},            "Leggerissimo e aderente, pensato per chi fa affidamento sui riflessi"),
  genEquip("torace",3,2,"Cotta di Maglia Rivettata",    {difesa:11,velocita:-1,destrezza:-1},         "Ogni anello d'acciaio è chiuso con un rivetto per impedire alle punte di aprirlo"),
  genEquip("torace",3,3,"Corazza a Lamelle Legionaria", {difesa:14,velocita:-3,destrezza:-2},         "Fasce d'acciaio orizzontali sovrapposte, la difesa classica della fanteria pesante"),
  genEquip("torace",3,4,"Veste Cremisi del Duellante",  {difesa:10,velocita:4,destrezza:3,critico:3}, "Seta alchemica più resistente del cuoio che favorisce affondi letali", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",3,5,"Pettorale del Leone d'Oro",    {difesa:16,attacco:4,critico:2,velocita:-2},  "Scolpito con le fauci di un leone sul torace, appartenuto a un generale invitto", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 4
  genEquip("torace",4,1,"Cappotto d'Arme del Corsaro",  {difesa:10,velocita:3,destrezza:4,critico:2}, "Lungo soprabito in cuoio salmastro con piastre nascoste sul cuore"),
  genEquip("torace",4,2,"Brigantina Foderata",          {difesa:15,velocita:-1,destrezza:-1},         "Piastre d'acciaio rivettate all'interno di un corpetto di velluto robusto"),
  genEquip("torace",4,3,"Corazza da Arrembaggio Pesante",{difesa:19,velocita:-3,destrezza:-3},        "Spesso pettorale bombato a prova di dardo di balestra"),
  genEquip("torace",4,4,"Manto delle Profondità",       {difesa:14,velocita:4,destrezza:5,critico:3}, "Tessuto con fili d'alga abissale su cui le lame scivolano via", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",4,5,"Corazza del Leviatano",        {difesa:22,attacco:4,velocita:-2,destrezza:-1},"Ricavata dal carapace impenetrabile di un mostro oceanico", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 5
  genEquip("torace",5,1,"Tunica del Vento del Nord",    {difesa:14,velocita:5,destrezza:5,critico:2}, "Pelliccia leggera e seta glaciale che aumenta l'agilità nei climi estremi"),
  genEquip("torace",5,2,"Mezza Armatura da Mercenario", {difesa:20,attacco:2,velocita:-2,destrezza:-1},"Protegge petto, schiena e spalle lasciando liberi i fianchi"),
  genEquip("torace",5,3,"Armatura Bianca a Piastre",    {difesa:25,velocita:-4,destrezza:-3},         "Corazza cavalleresca liscia e lucidata per deviare ogni impatto frontale"),
  genEquip("torace",5,4,"Cotta di Cristallo Glaciale",  {difesa:21,velocita:3,critico:4,destrezza:2}, "Anelli di ghiaccio perenne fusi nell'acciaio, irradia un freddo pungente", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",5,5,"Corazza dell'Orso Bianco Reale",{difesa:27,attacco:6,velocita:-3,destrezza:-2},"Piastra toracica massiccia avvolta nel manto di una bestia leggendaria", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 6
  genEquip("torace",6,1,"Giubba d'Ombra dell'Assassino",{difesa:17,velocita:6,destrezza:6,critico:4}, "Cuoio nero trattato con oli silenzianti per muoversi come uno spettro"),
  genEquip("torace",6,2,"Armatura Gotica Scanalata",    {difesa:24,destrezza:1,velocita:-2},          "Capolavoro di armeria: le nervature scaricano la forza dei colpi senza appesantire"),
  genEquip("torace",6,3,"Corazza da Giostra Massiccia", {difesa:31,velocita:-5,destrezza:-4},         "Doppio spessore frontale progettato per reggere lo schianto delle lance"),
  genEquip("torace",6,4,"Pettorale di Scaglie di Drago",{difesa:26,attacco:5,velocita:2,critico:3},   "Scaglie rosse sovrapposte che pulsano di calore vitale", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",6,5,"Egida Toracica della Tempesta",{difesa:32,velocita:4,attacco:5,destrezza:2}, "Armatura leggendaria percorsa da saette che respingono gli assalitori", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 7
  genEquip("torace",7,1,"Veste Sacerdotale del Sole",   {difesa:21,velocita:6,destrezza:6,critico:4}, "Lino dorato intessuto con fili metallici incantati del deserto"),
  genEquip("torace",7,2,"Corazza a Scaglie d'Oro",      {difesa:29,attacco:3,critico:3,velocita:-2},  "Armatura della guardia reale delle dune, tanto splendida quanto letale"),
  genEquip("torace",7,3,"Armatura del Colosso di Sabbia",{difesa:36,velocita:-5,destrezza:-4},        "Piastre di granito e bronzo antico che trasformano l'eroe-in una fortezza", {fonte:["loot"]}),
  genEquip("torace",7,4,"Manto del Djinn del Fuoco",    {difesa:27,velocita:6,destrezza:5,critico:5}, "Avvolge il torso in un turbine di aria calda che devia i fendenti", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",7,5,"Corazza Reale di Ozymandias",  {difesa:38,attacco:7,critico:5,velocita:-2},  "Reliquia del Re dei Re, incisa con maledizioni contro chiunque osi colpirla", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 8
  genEquip("torace",8,1,"Cotta di Mithril Puro",        {difesa:27,velocita:7,destrezza:7,critico:3}, "Si indossa sotto una camicia comune ma ferma una lancia da guerra"),
  genEquip("torace",8,2,"Corazza Astrale in Topazio",   {difesa:34,attacco:5,critico:4,velocita:-1},  "Lega d'oro e gemme solari che rafforza il vigore di chi la porta"),
  genEquip("torace",8,3,"Armatura Muraglia del Titano", {difesa:43,velocita:-6,destrezza:-5},         "Piastre spesse un pollice forgiate per i campioni più possenti", {fonte:["loot"]}),
  genEquip("torace",8,4,"Veste delle Stelle Cadenti",   {difesa:33,velocita:7,destrezza:7,critico:6}, "Brilla come il firmamento notturno, rendendo i movimenti imprevedibili", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",8,5,"Corazza del Re dei Predoni",  {difesa:45,attacco:8,critico:4,velocita:-3},  "Forgiata nel cuore di un vulcano spento, non conosce ammaccature", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 9
  genEquip("torace",9,1,"Manto Spettrale dell'Ade",     {difesa:31,velocita:8,destrezza:8,critico:6}, "Tessuto d'ombra che lascia passare parte delle lame attraverso il vuoto"),
  genEquip("torace",9,2,"Corazza Cremisi d'Ossidiana",  {difesa:39,attacco:6,critico:6,velocita:-2},  "Piastre nere bordate di rubino sangue che alimentano la furia in battaglia"),
  genEquip("torace",9,3,"Armatura Infernale a Piastre", {difesa:49,velocita:-5,destrezza:-4},         "Forgiata nel ferro nero dell'Oltretomba e chiusa con catene ardenti", {fonte:["loot"]}),
  genEquip("torace",9,4,"Corazza del Signore dei Lich", {difesa:41,velocita:5,destrezza:5,critico:8}, "Proietta una barriera necrotica che indebolisce la forza degli impatti", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",9,5,"Armatura del Divoratore",      {difesa:52,attacco:10,critico:8,velocita:-3}, "Viva e pulsante, divora l'energia dei colpi subiti trasformandola in potenza", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 10
  genEquip("torace",10,1,"Veste Eterea dell'Empireo",   {difesa:36,velocita:10,destrezza:9,critico:7},"Tessuta con raggi di luce solidificata, conferisce la rapidità del pensiero"),
  genEquip("torace",10,2,"Corazza Reale di Platino",    {difesa:45,attacco:7,velocita:3,critico:5},   "L'armatura d'ordinanza delle schiere celesti, perfetta in ogni giuntura"),
  genEquip("torace",10,3,"Armatura Monolitica di Diamante",{difesa:57,velocita:-4,destrezza:-3},      "Scolpita nel diamante eterno, resiste persino all'ira degli dèi", {fonte:["loot"]}),
  genEquip("torace",10,4,"Manto del Firmamento Stellato",{difesa:47,velocita:8,destrezza:8,critico:9},"Contiene una galassia vivente nel tessuto che distorce lo spazio attorno al busto", {rarita:"magico",fonte:["loot"]}),
  genEquip("torace",10,5,"Corazza dell'Asceso Immortale",{difesa:60,attacco:12,velocita:5,critico:8}, "Il capolavoro supremo della creazione, rende il portatore pari a una divinità", {rarita:"leggendario",fonte:["loot"]}),

  // ══════════════════════════════════════════════════════════
  // 5. BRACCIA (50 Bracciali, Guanti, Manopole)
  // ══════════════════════════════════════════════════════════
  // Tier 1
  genEquip("braccia",1,1,"Fasce da Polso in Lino",      {velocita:1,destrezza:1},                     "Stringono i polsi garantendo presa salda sull'impugnatura"),
  genEquip("braccia",1,2,"Bracciali di Cuoio Grezzo",   {difesa:1,critico:1},                         "Proteggono gli avambracci dai rimbalzi delle lame"),
  genEquip("braccia",1,3,"Guanti da Lavoro Chiodati",   {difesa:2,attacco:1,destrezza:-1},            "Pelle spessa con borchie in ferro sulle nocche"),
  genEquip("braccia",1,4,"Polsini d'Ambra del Cacciatore",{velocita:2,destrezza:2,critico:2},         "Guidano il movimento del braccio con naturalezza felina", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",1,5,"Catene Spezzate del Forzato", {attacco:3,critico:2,difesa:1,velocita:-1},   "Pesanti anelli di ferro rimasti ai polsi di un feroce ribelle", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 2
  genEquip("braccia",2,1,"Guanti in Pelle di Cervo",    {velocita:2,destrezza:2,critico:1},           "Morbidezza estrema che aumenta la sensibilità sull'elsa"),
  genEquip("braccia",2,2,"Parabraccia in Cuoio Bollito",{difesa:2,attacco:1,critico:1},               "Stecche rigide lungo l'ulna per parare fendenti improvvisi"),
  genEquip("braccia",2,3,"Manopole a Scaglie di Rame",  {difesa:4,attacco:2,velocita:-1,destrezza:-1},"Coprono dita e polsi con lamine metalliche sovrapposte"),
  genEquip("braccia",2,4,"Bracciali Incisi del Duellante",{velocita:3,destrezza:3,critico:2},         "Leggeri cerchi di rame runico che accelerano la rotazione del polso", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",2,5,"Guanti d'Arme del Picconatore",{attacco:5,difesa:3,critico:2,destrezza:-2}, "Rinforzati con piastre da miniera per vibrare colpi demolitori", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 3
  genEquip("braccia",3,1,"Polsini da Schermidore",      {velocita:3,destrezza:3,critico:2},           "Disegnati per massimizzare la rapidità di affondo e recupero"),
  genEquip("braccia",3,2,"Vambracci d'Acciaio",         {difesa:4,attacco:2,critico:2},               "Tubi d'acciaio anatomici che avvolgono l'avambraccio dal polso al gomito"),
  genEquip("braccia",3,3,"Guanti di Maglia d'Acciaio",  {difesa:6,attacco:3,velocita:-1,destrezza:-2},"Permettono quasi di afferrare la lama avversaria a mani nude"),
  genEquip("braccia",3,4,"Guanti Cremisi dell'Assassino",{velocita:4,critico:5,destrezza:3},          "Cuciti con filo d'argento, guidano la lama dritta alle giunture", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",3,5,"Cestus da Arena del Campione",{attacco:8,critico:5,difesa:3,destrezza:-2},  "Guanti da gladiatore armati di spuntoni che trasformano ogni gesto in un'arma", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 4
  genEquip("braccia",4,1,"Bracciali da Arciere Marino", {velocita:4,destrezza:4,critico:3},           "Cuoio di razza impermeabile che non scivola mai nemmeno col sangue"),
  genEquip("braccia",4,2,"Guanti con Cubitiere in Bronzo",{difesa:6,attacco:3,critico:3},             "Proteggono l'articolazione del gomito con coppe metalliche affilate"),
  genEquip("braccia",4,3,"Manopole a Clessidra",        {difesa:9,attacco:4,velocita:-2,destrezza:-2},"Forma svasata sul polso che devia le stoccate proteggendo i tendini"),
  genEquip("braccia",4,4,"Polsini della Corrente",      {velocita:6,destrezza:5,critico:4},           "Accompagnano il braccio come una corrente marina impetuosa", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",4,5,"Manopole del Capitano Spettrale",{attacco:9,difesa:6,critico:6,velocita:-1},"Fredde come gli abissi, intorpidiscono il nemico a ogni contatto", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 5
  genEquip("braccia",5,1,"Guanti di Seta e Acciaio",    {velocita:6,destrezza:5,critico:5},           "Micro-maglia d'acciaio nascosta tra due strati di seta finissima"),
  genEquip("braccia",5,2,"Bracciali del Berserker",     {attacco:8,critico:6,velocita:3,difesa:-3},   "Lasciano scoperte le vene ma infondono una forza brutale nelle braccia"),
  genEquip("braccia",5,3,"Manopole Gotiche Articolate", {difesa:11,attacco:5,velocita:-2,destrezza:-1},"Decine di piastrine mobili sulle falangi garantiscono presa d'acciaio"),
  genEquip("braccia",5,4,"Bracciali del Fulmine",       {velocita:8,critico:6,attacco:4},             "Scintille elettriche percorrono le dita rendendo gli attacchi istantanei", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",5,5,"Artigli del Drago Bianco",    {attacco:12,velocita:5,critico:8,difesa:3},   "Manopole forgiate con veri artigli di drago sulle nocche", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 6
  genEquip("braccia",6,1,"Polsini del Maestro di Spada",{velocita:7,destrezza:7,critico:6},           "Perfettamente calibrati per raddoppiare la precisione delle parate"),
  genEquip("braccia",6,2,"Vambracci Reali Incisi",      {difesa:9,attacco:6,critico:5},               "Acciaio temprato ad olio con guardie sporgenti per spezzare l'impeto nemico"),
  genEquip("braccia",6,3,"Manopole d'Assedio Pesanti",  {difesa:14,attacco:7,velocita:-3,destrezza:-2},"Blindatura totale per le braccia, progettata per chi impugna armi pesanti"),
  genEquip("braccia",6,4,"Guanti Velenosi della Vipera",{velocita:8,critico:9,destrezza:5},           "Sottili aghi sul dorso iniettano veleno al minimo graffio", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",6,5,"Pugni di Ferro del Colosso",  {attacco:16,difesa:10,critico:6,velocita:-3}, "Manopole monolitiche che conferiscono la stretta inesorabile di un golem", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 7
  genEquip("braccia",7,1,"Fasce Sacre Imbalsamate",     {velocita:9,destrezza:8,critico:6},           "Lino antico intriso di resine solari che impedisce qualsiasi fatica muscolare"),
  genEquip("braccia",7,2,"Bracciali d'Oro dei Faraoni", {difesa:11,attacco:8,critico:7},              "Larghi bracciali regali incastonati di lapislazzuli e bronzo celeste"),
  genEquip("braccia",7,3,"Manopole del Guardiano del Tempio",{difesa:17,attacco:8,velocita:-3,destrezza:-2},"Pesanti guanti cerimoniali che non lasciano mai cadere l'arma", {fonte:["loot"]}),
  genEquip("braccia",7,4,"Polsini delle Sabbie Mobili", {velocita:10,destrezza:9,critico:8},          "Deviando la traiettoria dell'aria, fanno scivolare a vuoto le lame nemiche", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",7,5,"Bracciali della Dea Guerriera",{attacco:18,velocita:7,critico:10,difesa:5}, "Benedetti dal fuoco del deserto, rendono ogni fendente una sentenza", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 8
  genEquip("braccia",8,1,"Guanti in Maglia di Mithril", {velocita:11,destrezza:10,critico:8,difesa:6},"Flessibili come seta ma impenetrabili, il sogno di ogni spadaccino"),
  genEquip("braccia",8,2,"Vambracci Solari in Topazio", {difesa:14,attacco:10,critico:9},             "Emettono un bagliore accecante ogni volta che si incrociano le armi"),
  genEquip("braccia",8,3,"Manopole del Titano di Roccia",{difesa:21,attacco:11,velocita:-4,destrezza:-3},"Pietra vulcanica e oro fusi insieme per una difesa incrollabile", {fonte:["loot"]}),
  genEquip("braccia",8,4,"Polsini Astrali",             {velocita:13,destrezza:10,critico:10},        "Allineano il movimento delle braccia con la rotazione delle stelle", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",8,5,"Stretta del Re dei Giganti",  {attacco:23,difesa:12,critico:10,velocita:-2},"Conferiscono alle braccia la potenza necessaria a spaccare le montagne", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 9
  genEquip("braccia",9,1,"Guanti di Seta d'Ombra",      {velocita:14,destrezza:12,critico:11},        "Le mani sembrano muoversi in più punti contemporaneamente"),
  genEquip("braccia",9,2,"Bracciali d'Ossidiana Sangue",{attacco:14,critico:12,difesa:10,velocita:-1},"Assorbono il calore del sangue versato trasformandolo in vigore"),
  genEquip("braccia",9,3,"Manopole delle Catene Infernali",{difesa:24,attacco:13,velocita:-3,destrezza:-2},"Avvolte da anelli roventi che bloccano le armi degli avversari", {fonte:["loot"]}),
  genEquip("braccia",9,4,"Polsini del Vuoto",           {velocita:16,destrezza:12,critico:12},        "Annullano l'attrito dell'aria, portando la velocità d'attacco al limite", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",9,5,"Artigli dell'Arcidemone",     {attacco:26,velocita:10,critico:14,difesa:6}, "Manopole demoniache che lacerano realtà e armature a ogni fendente", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 10
  genEquip("braccia",10,1,"Polsini di Luce Eterea",     {velocita:18,destrezza:15,critico:13},        "Pura energia celeste che guida i polsi con precisione infallibile"),
  genEquip("braccia",10,2,"Vambracci di Platino Divino",{difesa:19,attacco:15,critico:12,velocita:4}, "Forgiati per i campioni dell'Empireo, coniugano grazia e potenza"),
  genEquip("braccia",10,3,"Manopole di Diamante Eterno",{difesa:28,attacco:16,velocita:-2,destrezza:-1},"Cristallo immortale che non può essere scalfito da alcuna lama", {fonte:["loot"]}),
  genEquip("braccia",10,4,"Guanti del Tessitore del Tempo",{velocita:20,destrezza:15,critico:15},     "Rallentano il tempo attorno alle mani del portatore nel momento del colpo", {rarita:"magico",fonte:["loot"]}),
  genEquip("braccia",10,5,"Manopole dell'Asceso",       {attacco:28,velocita:14,critico:16,difesa:12},"Ogni colpo vibrato con questi guanti porta il peso del giudizio divino", {rarita:"leggendario",fonte:["loot"]}),

  // ══════════════════════════════════════════════════════════
  // 6. GAMBE (50 Gambali, Schinieri, Stivali)
  // ══════════════════════════════════════════════════════════
  // Tier 1
  genEquip("gambe",1,1,"Calzari di Cuoio Morbido",      {velocita:2,destrezza:1},                     "Suola flessibile per muoversi in silenzio sui sentieri del bosco"),
  genEquip("gambe",1,2,"Brache di Tela Rinforzata",     {difesa:1,velocita:1},                        "Doppio strato sulle ginocchia per resistere a rovi e cadute"),
  genEquip("gambe",1,3,"Schinieri di Cuoio Bollito",    {difesa:3,velocita:-1},                       "Proteggono gli stinchi dai fendenti bassi senza costare una fortuna"),
  genEquip("gambe",1,4,"Stivali del Passo Silvano",     {difesa:2,velocita:3,destrezza:2},            "Non lasciano impronte sul muschio e aumentano lo slancio nel salto", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",1,5,"Gambali del Lupo Grigio",       {difesa:4,velocita:3,destrezza:2,critico:1},  "Foderati con pelliccia d'alfa, donano lo scatto implacabile del predatore", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 2
  genEquip("gambe",2,1,"Stivali da Marcia Leggeri",     {difesa:2,velocita:3,destrezza:2},            "Chiodati sotto la suola per non scivolare mai sul fango"),
  genEquip("gambe",2,2,"Cosciali Imbottiti",            {difesa:4,destrezza:1},                       "Proteggono le arterie femorali con spessi strati di lana pressata"),
  genEquip("gambe",2,3,"Schinieri di Ferro Battuto",    {difesa:6,velocita:-2,destrezza:-1},          "Mezzi tubi di ferro legati con cinghie dietro il polpaccio"),
  genEquip("gambe",2,4,"Calzari del Vento Sotterraneo", {difesa:4,velocita:4,destrezza:3},            "Permettono di schivare lateralmente con un semplice spostamento di peso", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",2,5,"Gambali Corazzati del Nano",    {difesa:9,attacco:2,velocita:-2,destrezza:-1},"Piastre basse e massicce che radicano il guerriero al suolo come una roccia", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 3
  genEquip("gambe",3,1,"Stivali da Schermidore",        {difesa:4,velocita:4,destrezza:4},            "Tacco bilanciato per affondi rapidi e immediati balzi all'indietro"),
  genEquip("gambe",3,2,"Gambali di Maglia d'Acciaio",   {difesa:7,velocita:-1},                       "Calze di anelli metallici che coprono interamente la gamba"),
  genEquip("gambe",3,3,"Schinieri Legionari a Lamelle", {difesa:10,velocita:-2,destrezza:-2},         "Protezione pesante per stinco e ginocchio usata nelle prime linee"),
  genEquip("gambe",3,4,"Stivali dell'Arena",            {difesa:7,velocita:5,destrezza:3,critico:2},  "Cuoio rosso benedetto che favorisce giochi di gambe imprevedibili", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",3,5,"Schinieri Dorati del Centurione",{difesa:12,attacco:3,velocita:1,destrezza:-1},"Cesellati con aquile imperiali, guidano la carica senza mai vacillare", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 4
  genEquip("gambe",4,1,"Stivali Alti da Corsaro",       {difesa:6,velocita:5,destrezza:5},            "Progettati per mantenere l'equilibrio sul ponte scivoloso delle navi in tempesta"),
  genEquip("gambe",4,2,"Cosciali e Ginocchiere d'Acciaio",{difesa:10,destrezza:1,velocita:-1},        "Coppe alate sulle ginocchia che deviano i fendenti diretti alle giunture"),
  genEquip("gambe",4,3,"Gambali Pesanti da Cavalleria", {difesa:14,velocita:-3,destrezza:-2},         "Corazzatura rigida completa dalla cintura fino allo sperone"),
  genEquip("gambe",4,4,"Calzari della schiuma Marina",  {difesa:10,velocita:6,destrezza:6},           "Chi li indossa sembra pattinare sull'acqua e sulla sabbia", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",4,5,"Schinieri d'Osso di Leviatano", {difesa:16,attacco:3,velocita:2,destrezza:-1},"Scolpiti nelle costole di un colosso marino, infrangibili", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 5
  genEquip("gambe",5,1,"Calzari Silenziosi del Nord",   {difesa:9,velocita:7,destrezza:6,critico:2},  "Pelle di renna bianca che permette scatti fulminei anche sul ghiaccio"),
  genEquip("gambe",5,2,"Gambali Scanalati da Torneo",   {difesa:14,velocita:1,destrezza:1},           "Acciaio temperato leggero con articolazioni fluide alla caviglia"),
  genEquip("gambe",5,3,"Sabaton e Schinieri a Piastre", {difesa:19,velocita:-3,destrezza:-3},         "Scarpe d'arme in ferro laminato unite a schinieri chiusi a cerniera"),
  genEquip("gambe",5,4,"Stivali della Tormenta",        {difesa:14,velocita:8,destrezza:6,critico:2}, "Avvolti da correnti d'aria gelida che spingono i talloni in avanti", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",5,5,"Gambali Alati della Valchiria", {difesa:19,velocita:7,destrezza:5,attacco:3}, "Fatti di argento celeste, permettono balzi che sfidano la gravità", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 6
  genEquip("gambe",6,1,"Stivali d'Ombra Furtivi",       {difesa:12,velocita:8,destrezza:8,critico:3}, "Assorbono ogni rumore del passo, ideali per aggirare il nemico alle spalle"),
  genEquip("gambe",6,2,"Gambali di Scaglie Draconiche", {difesa:18,velocita:2,destrezza:2},           "Flessibili e resistenti al fuoco, accompagnano ogni piegamento"),
  genEquip("gambe",6,3,"Schinieri da Giostra Blindati", {difesa:24,velocita:-4,destrezza:-3},         "Doppio strato d'acciaio temprato, impossibili da perforare"),
  genEquip("gambe",6,4,"Calzari del Fulmine Globulare", {difesa:17,velocita:10,destrezza:8,critico:3},"Trasformano lo scatto dell'eroe in un lampo accecante", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",6,5,"Gambali del Signore dei Draghi",{difesa:25,attacco:5,velocita:5,destrezza:3}, "Forgiati nel fuoco antico, fanno tremare il suolo a ogni passo", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 7
  genEquip("gambe",7,1,"Sandali Alati del Deserto",     {difesa:15,velocita:10,destrezza:9,critico:3},"Non affondano mai nella sabbia finissima, garantendo velocità sovrumana"),
  genEquip("gambe",7,2,"Schinieri Reali in Bronzo Solare",{difesa:22,velocita:3,attacco:3},           "Riflettono il sole accecando chi guarda in basso per colpire le gambe"),
  genEquip("gambe",7,3,"Gambali del Colosso di Pietra", {difesa:29,velocita:-4,destrezza:-3},         "Pilastri di granito incantato che rendono impossibile atterrare l'eroe", {fonte:["loot"]}),
  genEquip("gambe",7,4,"Stivali del Vento del Simoom",  {difesa:21,velocita:11,destrezza:10,critico:4},"Sollevano mulinelli di sabbia rovente a ogni cambio di direzione", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",7,5,"Gambali d'Oro del Re Scorpione",{difesa:30,attacco:6,velocita:6,critico:5},   "Speroni avvelenati e piastre regali appartenute al dominatore delle dune", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 8
  genEquip("gambe",8,1,"Stivali in Mithril Intrecciato",{difesa:20,velocita:12,destrezza:11,critico:4},"Offrono la protezione della piastra pesante con il peso di una scarpa di tela"),
  genEquip("gambe",8,2,"Gambali Solari in Topazio",     {difesa:26,velocita:5,destrezza:4,attacco:4}, "Accumulano energia cinetica a ogni passo liberandola negli affondi"),
  genEquip("gambe",8,3,"Schinieri Monolitici dei Titani",{difesa:35,velocita:-5,destrezza:-4},        "Forgiati per sostenere il peso del mondo senza piegarsi mai", {fonte:["loot"]}),
  genEquip("gambe",8,4,"Calzari delle Comete",          {difesa:25,velocita:14,destrezza:12,critico:5},"Lasciano una scia luminosa, triplicando la rapidità di schivata", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",8,5,"Gambali del Padre dei Giganti", {difesa:37,attacco:8,velocita:5,destrezza:3}, "Ogni passo risuona come una valanga sulle vette eterne", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 9
  genEquip("gambe",9,1,"Calzari del Passo Spettrale",   {difesa:24,velocita:15,destrezza:14,critico:5},"Permettono di attraversare le ombre riapparendo al fianco del nemico"),
  genEquip("gambe",9,2,"Gambali d'Ossidiana e Rubino",  {difesa:31,attacco:6,velocita:5,critico:6},   "Cristallo nero affilato sulle ginocchiere che squarcia chi tenta il placcaggio"),
  genEquip("gambe",9,3,"Schinieri Infernali del Terrore",{difesa:41,velocita:-4,destrezza:-3},        "Acciaio dell'abisso che brucia l'erba sotto la suola", {fonte:["loot"]}),
  genEquip("gambe",9,4,"Stivali del Signore dei Morti", {difesa:33,velocita:14,destrezza:13,critico:6},"Sfidano le leggi fisiche permettendo scatti silenziosi e letali", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",9,5,"Gambali dell'Araldo dell'Abisso",{difesa:43,attacco:9,velocita:8,critico:7},  "Forgiati nelle fiamme nere, conferiscono inarrestabile slancio demoniaco", {rarita:"leggendario",fonte:["loot"]}),
  // Tier 10
  genEquip("gambe",10,1,"Calzari Alati di Ermes",       {difesa:29,velocita:18,destrezza:17,critico:6},"Ali di pura luce alle caviglie che rendono l'eroe imprendibile"),
  genEquip("gambe",10,2,"Gambali Reali di Platino",     {difesa:37,velocita:8,destrezza:8,attacco:6}, "L'armatura perfetta per gli arti inferiori, forgiata nell'Empireo"),
  genEquip("gambe",10,3,"Schinieri di Diamante Immortale",{difesa:48,velocita:-3,destrezza:-2},       "Pura luce cristallizzata, nessun colpo può spezzarli", {fonte:["loot"]}),
  genEquip("gambe",10,4,"Stivali del Viaggiatore Astrale",{difesa:39,velocita:18,destrezza:16,critico:8},"Piegano lo spazio ad ogni passo, rendendo la schivata quasi assoluta", {rarita:"magico",fonte:["loot"]}),
  genEquip("gambe",10,5,"Gambali dell'Asceso Eterno",   {difesa:50,velocita:14,destrezza:12,attacco:8},"Il passo definitivo di chi cammina sopra i troni degli dèi sconfitti", {rarita:"leggendario",fonte:["loot"]}),
];

/* ── Raggruppa equipaggiamento per slot ── */
export const EQUIP_BY_SLOT = {};
for (const e of EQUIPMENT_POOL) {
 if (!EQUIP_BY_SLOT[e.slot]) EQUIP_BY_SLOT[e.slot] = [];
 EQUIP_BY_SLOT[e.slot].push(e);
}

/* ══════════════════════════════════════════════════════════
 RELIQUIE — bonus su statistiche per 5 missioni (vanno in zaino)
══════════════════════════════════════════════════════════ */
export const RELICS = [
 {id:"r01",name:"Artiglio del Lupo", icon:"🔮",stat:"forza", bonus:0.30,desc:"+30% FORZA per 5 missioni",img:"img/treasures/r01.png"},
 {id:"r02",name:"Costola dell'Orso Sacro", icon:"🔮",stat:"difesa", bonus:0.35,desc:"+35% DIFESA per 5 missioni",img:"img/treasures/r02.png"},
 {id:"r03",name:"Cuore di Pietra", icon:"🔮",stat:"costituzione",bonus:0.30,desc:"+30% PV MAX per 5 missioni",img:"img/treasures/r03.png"},
 {id:"r04",name:"Lama del Mercenario", icon:"🔮",stat:"forza", bonus:0.25,desc:"+25% FORZA per 5 missioni",img:"img/treasures/r04.png"},
 {id:"r05",name:"Piuma dell'Arpìa", icon:"🔮",stat:"velocita", bonus:0.20,desc:"+20% VELOCITÀ per 5 missioni",img:"img/treasures/r05.png"},
 {id:"r06",name:"Scaglia del Drago", icon:"🔮",stat:"costituzione",bonus:0.20,desc:"+20% PV MAX per 5 missioni",img:"img/treasures/r06.png"},
 {id:"r07",name:"Dente del Vampiro", icon:"🔮",stat:"forza", bonus:0.15,desc:"+15% FORZA per 5 missioni",img:"img/treasures/r07.png"},
 {id:"r08",name:"Piuma della Fenice", icon:"🔮",stat:"velocita", bonus:0.25,desc:"+25% VELOCITÀ per 5 missioni",img:"img/treasures/r08.png"},
 {id:"r09",name:"Osso del Titano", icon:"🔮",stat:"costituzione",bonus:0.25,desc:"+25% PV MAX per 5 missioni",img:"img/treasures/r09.png"},
 {id:"r10",name:"Frammento dell'Asceso",icon:"🔮",stat:"forza", bonus:0.20,desc:"+20% FORZA per 5 missioni",img:"img/treasures/r10.png"},
 {id:"r11",name:"Cristallo della Mente",icon:"🔮",stat:"furtivita", bonus:0.30,desc:"+30% FURTIVITÀ per 5 missioni",img:"img/treasures/r11.png"},
 {id:"r12",name:"Rosa Spinosa", icon:"🔮",stat:"critico", bonus:0.30,desc:"+30% CRITICO per 5 missioni",img:"img/treasures/r12.png"},
 {id:"r13",name:"Occhio del Falco", icon:"🔮",stat:"destrezza", bonus:0.30,desc:"+30% DESTREZZA per 5 missioni",img:"img/treasures/r13.png"},
 {id:"r14",name:"Medaglione della Sorte",icon:"🔮",stat:"fortuna", bonus:0.20,desc:"+20% FORTUNA per 5 missioni",img:"img/treasures/r14.png"},
 {id:"r15",name:"Amuleto della Velocità",icon:"🔮",stat:"velocita", bonus:0.35,desc:"+35% VELOCITÀ per 5 missioni",img:"img/treasures/r15.png"},
 {id:"r16",name:"Ciondolo di Ossidiana",icon:"🔮",stat:"fortuna", bonus:0.10,desc:"+10% FORTUNA per 5 missioni",img:"img/treasures/r16.png"},
 {id:"r17",name:"Riflesso della Pantera", icon:"🔮",stat:"destrezza", bonus:0.20,desc:"+20% DESTREZZA per 5 missioni",img:"img/treasures/r17.png"},
 {id:"r18",name:"Teschio del Basilisco", icon:"🔮",stat:"difesa", bonus:0.25,desc:"+25% DIFESA per 5 missioni",img:"img/treasures/r18.png"},
 {id:"r19",name:"Vertebra del Leone", icon:"🔮",stat:"critico", bonus:0.20,desc:"+20% CRITICO per 5 missioni",img:"img/treasures/r19.png"},
 {id:"r20",name:"Anima del Non-Morto", icon:"🔮",stat:"difesa", bonus:0.15,desc:"+15% DIFESA per 5 missioni",img:"img/treasures/r20.png"},
];

/* ══════════════════════════════════════════════════════════
 TREASURES — 100 oggetti con valore in denari, 5 tier
══════════════════════════════════════════════════════════ */
export const TREASURES = [
 // Tier 1 (5-15 den)
 {id:"t001",name:"Borsellino Sgualcito", icon:"",tier:1,minV:5,maxV:11,desc:"Borsa di cuoio consunto con qualche spicciolo dimenticato",img:"img/treasures/t001.png"},
 {id:"t002",name:"Monete Sparse", icon:"",tier:1,minV:7,maxV:13,desc:"Manciata di conii logori raccolti lungo il sentiero",img:"img/treasures/t002.png"},
 {id:"t003",name:"Coltello da Caccia", icon:"",tier:1,minV:9,maxV:15,desc:"Lama corta e robusta usata dai battitori nei boschi",img:"img/treasures/t003.png"},
 {id:"t004",name:"Scarpe di Cuoio", icon:"",tier:1,minV:5,maxV:11,desc:"Calzature consumate ma ancora buone per lunghi tragitti",img:"img/treasures/t004.png"},
 {id:"t005",name:"Fiasca di Vino", icon:"",tier:1,minV:7,maxV:13,desc:"Otre impagliato con un sorso di vino ancora integro",img:"img/treasures/t005.png"},
 {id:"t006",name:"Dadi da Gioco", icon:"",tier:1,minV:9,maxV:15,desc:"Dadi d'osso levigati da innumerevoli partite in taverna",img:"img/treasures/t006.png"},
 {id:"t007",name:"Pietra Levigata", icon:"",tier:1,minV:11,maxV:15,desc:"Ciottolo liscio scolpito lentamente dalle correnti del fiume",img:"img/treasures/t007.png"},
 {id:"t008",name:"Moneta nel Pane", icon:"",tier:1,minV:5,maxV:9,desc:"Antica usanza propiziatoria nascosta in una pagnotta secca",img:"img/treasures/t008.png"},
 {id:"t009",name:"Ferro di Cavallo", icon:"",tier:1,minV:7,maxV:11,desc:"Ferro battuto considerato portafortuna dai viandanti",img:"img/treasures/t009.png"},
 {id:"t010",name:"Mappa Incomprensibile", icon:"",tier:1,minV:11,maxV:15,desc:"Schizzo sbiadito di sentieri in una lingua dimenticata",img:"img/treasures/t010.png"},
 {id:"t011",name:"Ciuffo di Erbe", icon:"",tier:1,minV:5,maxV:9,desc:"Mazzetto aromatico essiccato per infusi e impacchi",img:"img/treasures/t011.png"},
 {id:"t012",name:"Vecchia Moneta", icon:"",tier:1,minV:7,maxV:11,desc:"Conio d'epoca remota dall'effigie ormai quasi illeggibile",img:"img/treasures/t012.png"},
 {id:"t013",name:"Anello di Stagno", icon:"",tier:1,minV:9,maxV:13,desc:"Semplice cerchio metallico privo di pietre o incisioni",img:"img/treasures/t013.png"},
 {id:"t014",name:"Osso Scolpito", icon:"",tier:1,minV:5,maxV:11,desc:"Piccolo intaglio tribale usato come amuleto da viaggio",img:"img/treasures/t014.png"},
 {id:"t015",name:"Sacchetto di Sale", icon:"",tier:1,minV:7,maxV:13,desc:"Sale grosso da cucina, merce preziosa per conservare i viveri",img:"img/treasures/t015.png"},
 {id:"t016",name:"Candela Profumata", icon:"",tier:1,minV:9,maxV:15,desc:"Cera d'api miscelata a resine dolci per le veglie notturne",img:"img/treasures/t016.png"},
 {id:"t017",name:"Frammento di Ceramica", icon:"",tier:1,minV:5,maxV:9,desc:"Coccio smaltato appartenuto a un'anfora d'uso quotidiano",img:"img/treasures/t017.png"},
 {id:"t018",name:"Piuma Rara", icon:"",tier:1,minV:7,maxV:11,desc:"Penna variopinta perduta da un volatile poco comune",img:"img/treasures/t018.png"},
 {id:"t019",name:"Tappo di Bottiglia", icon:"",tier:1,minV:5,maxV:9,desc:"Sigillo di sughero cerato con un vecchio marchio di cantina",img:"img/treasures/t019.png"},
 {id:"t020",name:"Dente Animale", icon:"",tier:1,minV:7,maxV:13,desc:"Zanna affilata conservata come trofeo di una piccola preda",img:"img/treasures/t020.png"},
 // Tier 2 (25-55 den)
 {id:"t021",name:"Cassa Sfondata", icon:"",tier:2,minV:28,maxV:37,desc:"Scrigno forzato che cela ancora qualche oggetto intatto",img:"img/treasures/t021.png"},
 {id:"t022",name:"Spada Arrugginita", icon:"",tier:2,minV:34,maxV:43,desc:"Vecchia lama corrosa dal tempo ma di discreta fattura",img:"img/treasures/t022.png"},
 {id:"t023",name:"Calice d'Argento", icon:"",tier:2,minV:40,maxV:49,desc:"Coppa cesellata, annerita dagli anni ma dal metallo puro",img:"img/treasures/t023.png"},
 {id:"t024",name:"Sella di Cavallo", icon:"",tier:2,minV:31,maxV:40,desc:"Finimento rinforzato degno di un corriere o cavaliere errante",img:"img/treasures/t024.png"},
 {id:"t025",name:"Bottino di Predone", icon:"",tier:2,minV:34,maxV:46,desc:"Fagotto trafugato contenente refurtiva di varie origini",img:"img/treasures/t025.png"},
 {id:"t026",name:"Tomo Strappato", icon:"",tier:2,minV:40,maxV:52,desc:"Volume rilegato in pelle con pagine mancanti e note a margine",img:"img/treasures/t026.png"},
 {id:"t027",name:"Elmo Ammaccato", icon:"",tier:2,minV:34,maxV:43,desc:"Elmetto da fante segnato da un violento colpo di mazza",img:"img/treasures/t027.png"},
 {id:"t028",name:"Gemma Opaca", icon:"",tier:2,minV:37,maxV:49,desc:"Pietra grezza che attende la mano esperta di un tagliatore",img:"img/treasures/t028.png"},
 {id:"t029",name:"Bussola Rotta", icon:"",tier:2,minV:25,maxV:37,desc:"Strumento d'ottone dall'ago impazzito ma dalla cassa pregiata",img:"img/treasures/t029.png"},
 {id:"t030",name:"Fiala di Veleno", icon:"",tier:2,minV:43,maxV:55,desc:"Ampolla scura sigillata a cera contenente estratto tossico",img:"img/treasures/t030.png"},
 {id:"t031",name:"Maschera di Legno", icon:"",tier:2,minV:31,maxV:43,desc:"Volto intagliato usato nei riti stagionali di antichi villaggi",img:"img/treasures/t031.png"},
 {id:"t032",name:"Pergamena Strappata", icon:"",tier:2,minV:28,maxV:40,desc:"Foglio di cartapecora con formule incomplete ma leggibili",img:"img/treasures/t032.png"},
 {id:"t033",name:"Chiave Arrugginita", icon:"",tier:2,minV:34,maxV:46,desc:"Grossa chiave in ferro battuto di un portone sconosciuto",img:"img/treasures/t033.png"},
 {id:"t034",name:"Borsa di Sabbia", icon:"",tier:2,minV:31,maxV:43,desc:"Sacco pesante usato per zavorre o rituali di contrappeso",img:"img/treasures/t034.png"},
 {id:"t035",name:"Specchio Incrinato", icon:"",tier:2,minV:37,maxV:49,desc:"Specchio d'argento venato da una crepa dal riflesso inquieto",img:"img/treasures/t035.png"},
 {id:"t036",name:"Forcella di Osso", icon:"",tier:2,minV:28,maxV:40,desc:"Strumento divinatorio ricavato da un osso biforcuto levigato",img:"img/treasures/t036.png"},
 {id:"t037",name:"Anello con Corniola", icon:"",tier:2,minV:40,maxV:52,desc:"Castone in bronzo con una gemma aranciata ben incastonata",img:"img/treasures/t037.png"},
 {id:"t038",name:"Mappa Parziale", icon:"",tier:2,minV:31,maxV:46,desc:"Metà di una carta nautica o militare con rotte tracciate",img:"img/treasures/t038.png"},
 {id:"t039",name:"Corno di Caccia", icon:"",tier:2,minV:34,maxV:46,desc:"Corno ricurvo cerchiato in rame dal suono grave e lontano",img:"img/treasures/t039.png"},
 {id:"t040",name:"Statuetta di Pietra", icon:"",tier:2,minV:37,maxV:49,desc:"Idolo tascabile scolpito nel basalto da mano esperta",img:"img/treasures/t040.png"},
 // Tier 3 (90-180 den)
 {id:"t041",name:"Statua Parlante", icon:"",tier:3,minV:100,maxV:145,desc:"Piccola effigie incantata che sussurra frasi sconnesse all'alba",img:"img/treasures/t041.png"},
 {id:"t042",name:"Scudo con Stemma", icon:"",tier:3,minV:90,maxV:130,desc:"Blasone nobiliare dipinto su acciaio di una casata scomparsa",img:"img/treasures/t042.png"},
 {id:"t043",name:"Pergamena Sigillata", icon:"",tier:3,minV:110,maxV:155,desc:"Editto chiuso con ceralacca integra recante un antico sigillo",img:"img/treasures/t043.png"},
 {id:"t044",name:"Anello con Rubino", icon:"",tier:3,minV:120,maxV:165,desc:"Anello raffinato coronato da un rubino dal taglio impeccabile",img:"img/treasures/t044.png"},
 {id:"t045",name:"Cristallo Pulsante", icon:"",tier:3,minV:125,maxV:170,desc:"Quarzo vivo attraversato da un debole battito luminoso",img:"img/treasures/t045.png"},
 {id:"t046",name:"Dente di Drago", icon:"",tier:3,minV:115,maxV:160,desc:"Zanna fossile pesante e affilata quanto una lama d'acciaio",img:"img/treasures/t046.png"},
 {id:"t047",name:"Mantello di Seta Nera", icon:"",tier:3,minV:105,maxV:150,desc:"Stoffa pregiata intessuta di fili scuri che assorbono la luce",img:"img/treasures/t047.png"},
 {id:"t048",name:"Libro dei Morti", icon:"",tier:3,minV:95,maxV:140,desc:"Raccolta funeraria contenente litanie e nomi di defunti illustri",img:"img/treasures/t048.png"},
 {id:"t049",name:"Orologio senza Lancette", icon:"",tier:3,minV:110,maxV:155,desc:"Congegno d'oro impeccabile fermo in un tempo senza ore",img:"img/treasures/t049.png"},
 {id:"t050",name:"Forziere Miniatura", icon:"",tier:3,minV:120,maxV:170,desc:"Scrigno finemente decorato delle dimensioni di un palmo",img:"img/treasures/t050.png"},
 {id:"t051",name:"Collana di Ambra", icon:"",tier:3,minV:100,maxV:145,desc:"Girocollo di resine fossili che custodiscono insetti millenari",img:"img/treasures/t051.png"},
 {id:"t052",name:"Calice di Ossidiana", icon:"",tier:3,minV:115,maxV:160,desc:"Coppa cerimoniale ricavata da un unico blocco di vetro vulcanico",img:"img/treasures/t052.png"},
 {id:"t053",name:"Maschera d'Oro", icon:"",tier:3,minV:125,maxV:180,desc:"Volto aureo martellato a mano per le sepolture di alto rango",img:"img/treasures/t053.png"},
 {id:"t054",name:"Gemma Sanguigna", icon:"",tier:3,minV:110,maxV:155,desc:"Pietra scarlatta dai riflessi cupi ricercata dai gioiellieri",img:"img/treasures/t054.png"},
 {id:"t055",name:"Tomo Arcano", icon:"",tier:3,minV:105,maxV:150,desc:"Trattato di geometrie e formule riservato agli iniziati",img:"img/treasures/t055.png"},
 {id:"t056",name:"Astrolabio Rotto", icon:"",tier:3,minV:95,maxV:140,desc:"Strumento celeste in ottone dai cerchi incisi di costellazioni",img:"img/treasures/t056.png"},
 {id:"t057",name:"Sigillo d'Argento", icon:"",tier:3,minV:120,maxV:165,desc:"Punzone ufficiale per autenticare decreti di gilde mercantili",img:"img/treasures/t057.png"},
 {id:"t058",name:"Frammento di Reliquia", icon:"",tier:3,minV:115,maxV:160,desc:"Scheggia consacrata avvolta da un lieve tepore persistente",img:"img/treasures/t058.png"},
 {id:"t059",name:"Fiala di Luce", icon:"",tier:3,minV:125,maxV:175,desc:"Ampolla di cristallo riempita di chiarore perpetuo",img:"img/treasures/t059.png"},
 {id:"t060",name:"Pietra Runata", icon:"",tier:3,minV:100,maxV:145,desc:"Lastra levigata incisa con glifi protettivi ancora attivi",img:"img/treasures/t060.png"},
 // Tier 4 (350-650 den)
 {id:"t061",name:"Corona Spezzata", icon:"",tier:4,minV:380,maxV:550,desc:"Diadema reale spezzato in battaglia tra le rovine di un regno",img:"img/treasures/t061.png"},
 {id:"t062",name:"Armatura dell'Abisso", icon:"",tier:4,minV:400,maxV:580,desc:"Lamina corazzata forgiata in metallo cupo resistente alle lame",img:"img/treasures/t062.png"},
 {id:"t063",name:"Mappa Città Proibita", icon:"",tier:4,minV:420,maxV:600,desc:"Pergamena dettagliata che rivela vie segrete di una capitale perduta",img:"img/treasures/t063.png"},
 {id:"t064",name:"Sfera Incrinata", icon:"",tier:4,minV:350,maxV:520,desc:"Globo di cristallo puro attraversato da bagliori interni",img:"img/treasures/t064.png"},
 {id:"t065",name:"Libro delle Leggi Arcane", icon:"",tier:4,minV:380,maxV:550,desc:"Codice antico che raccoglie patti e divieti della magia alta",img:"img/treasures/t065.png"},
 {id:"t066",name:"Calice del Re Caduto", icon:"",tier:4,minV:450,maxV:620,desc:"Coppa cerimoniale tempestata di gemme appartenuta a un sovrano",img:"img/treasures/t066.png"},
 {id:"t067",name:"Spada della Mezzanotte", icon:"",tier:4,minV:420,maxV:600,desc:"Lama brunita bilanciata alla perfezione per colpire nell'ombra",img:"img/treasures/t067.png"},
 {id:"t068",name:"Reliquia del Tempio", icon:"",tier:4,minV:350,maxV:520,desc:"Ostensorio d'oro sottratto alle cripte di un santuario antico",img:"img/treasures/t068.png"},
 {id:"t069",name:"Diario del Grande Mago", icon:"",tier:4,minV:400,maxV:580,desc:"Appunti autografi ricchi di scoperte alchemiche e visioni",img:"img/treasures/t069.png"},
 {id:"t070",name:"Cuore di Drago", icon:"",tier:4,minV:450,maxV:650,desc:"Organo mineralizzato che irradia ancora un calore intenso",img:"img/treasures/t070.png"},
 {id:"t071",name:"Amuleto dei Re", icon:"",tier:4,minV:380,maxV:550,desc:"Pendente regale simbolo di autorità tramandato per dinastie",img:"img/treasures/t071.png"},
 {id:"t072",name:"Pietra Filosofale Falsa", icon:"",tier:4,minV:400,maxV:580,desc:"Riuscita imitazione alchemica capace comunque di trasmutare scorie",img:"img/treasures/t072.png"},
 {id:"t073",name:"Trofeo del Campione", icon:"",tier:4,minV:420,maxV:600,desc:"Coppa dorata incisa con i nomi di combattenti leggendari",img:"img/treasures/t073.png"},
 {id:"t074",name:"Mappa del Tesoro Reale", icon:"",tier:4,minV:450,maxV:620,desc:"Carta cifrata della tesoreria di corte con sigle e coordinate",img:"img/treasures/t074.png"},
 {id:"t075",name:"Occhio di Cristallo", icon:"",tier:4,minV:380,maxV:550,desc:"Lente perfetta che svela dettagli invisibili all'occhio nudo",img:"img/treasures/t075.png"},
 {id:"t076",name:"Diadema d'Oro", icon:"",tier:4,minV:400,maxV:580,desc:"Ornamento finemente lavorato in oro puro con zaffiri incastonati",img:"img/treasures/t076.png"},
 {id:"t077",name:"Tomo della Negromanzia", icon:"",tier:4,minV:350,maxV:520,desc:"Volume rilegato in cuoio nero proibito in tutti i regni",img:"img/treasures/t077.png"},
 {id:"t078",name:"Collana del Drago Antico", icon:"",tier:4,minV:420,maxV:600,desc:"Monile massiccio formato da scaglie e placche d'oro intrecciate",img:"img/treasures/t078.png"},
 {id:"t079",name:"Sigillo Imperiale", icon:"",tier:4,minV:450,maxV:620,desc:"Timbro d'oro e porfido capace di sancire leggi imperiali",img:"img/treasures/t079.png"},
 {id:"t080",name:"Frammento di Meteora", icon:"",tier:4,minV:400,maxV:590,desc:"Ferro stellare precipitato dal cielo, più duro dell'acciaio",img:"img/treasures/t080.png"},
 // Tier 5 (1200-2500 den)
 {id:"t081",name:"Frammento della Luna", icon:"",tier:5,minV:1200,maxV:1750,desc:"Pietra argentea caduta dal firmamento che riflette ogni chiarore",img:"img/treasures/t081.png"},
 {id:"t082",name:"Occhio del Leviatano", icon:"",tier:5,minV:1450,maxV:2000,desc:"Gemma abissale grande come un pugno dai riflessi d'oceano profondo",img:"img/treasures/t082.png"},
 {id:"t083",name:"Prima Pagina del Tempo", icon:"",tier:5,minV:1750,maxV:2300,desc:"Foglio incorruttibile vergato prima che gli imperi sorgessero",img:"img/treasures/t083.png"},
 {id:"t084",name:"Sangue di Titano", icon:"",tier:5,minV:1400,maxV:1950,desc:"Essenza densa e dorata cristallizzata dalle vene di un colosso antico",img:"img/treasures/t084.png"},
 {id:"t085",name:"Chiave senza Serratura", icon:"",tier:5,minV:1700,maxV:2250,desc:"Manufatto perfetto d'oro bianco destinato a porte al di là del mondo",img:"img/treasures/t085.png"},
 {id:"t086",name:"Mantello dell'Asceso", icon:"",tier:5,minV:1700,maxV:2250,desc:"Drappo etereo leggero come brezza che sfiora appena il terreno",img:"img/treasures/t086.png"},
 {id:"t087",name:"Stella Caduta", icon:"",tier:5,minV:1250,maxV:1800,desc:"Nucleo ardente raffreddato in un cristallo dalla luce immutabile",img:"img/treasures/t087.png"},
 {id:"t088",name:"Sigillo dell'Oblio", icon:"",tier:5,minV:1550,maxV:2100,desc:"Emblema nero che cancella ogni traccia del passato su cui si posa",img:"img/treasures/t088.png"},
 {id:"t089",name:"Corona dei Mille Anni", icon:"",tier:5,minV:1800,maxV:2350,desc:"Regalia intatta forgiata per un monarca sopravvissuto alle ere",img:"img/treasures/t089.png"},
 {id:"t090",name:"La Pietra dell'Origine", icon:"",tier:5,minV:1950,maxV:2500,desc:"Minerale unico nato con la creazione stessa della terra",img:"img/treasures/t090.png"},
 {id:"t091",name:"Lacrime di Drago", icon:"",tier:5,minV:1350,maxV:1900,desc:"Gemme purissime formate dal pianto di draghi millenari",img:"img/treasures/t091.png"},
 {id:"t092",name:"Sinfonia delle Stelle", icon:"",tier:5,minV:1450,maxV:2000,desc:"Diapason celeste che vibra di un'armonia appena udibile",img:"img/treasures/t092.png"},
 {id:"t093",name:"Frammento del Sole", icon:"",tier:5,minV:1600,maxV:2150,desc:"Scheggia d'ambra solare che non perde mai calore né splendore",img:"img/treasures/t093.png"},
 {id:"t094",name:"Vuoto Primordiale", icon:"",tier:5,minV:1750,maxV:2300,desc:"Sfera oscura in cui ogni suono e riflesso svaniscono all'istante",img:"img/treasures/t094.png"},
 {id:"t095",name:"Libro dell'Eternità", icon:"",tier:5,minV:1900,maxV:2450,desc:"Codice infinito dalle pagine sempre nuove a ogni apertura",img:"img/treasures/t095.png"},
 {id:"t096",name:"Scheggia del Velo", icon:"",tier:5,minV:1400,maxV:1950,desc:"Frammento traslucido strappato al confine tra i piani dell'essere",img:"img/treasures/t096.png"},
 {id:"t097",name:"Cuore di Stelle", icon:"",tier:5,minV:1550,maxV:2100,desc:"Gemma pulsante composta da polvere di costellazioni compresse",img:"img/treasures/t097.png"},
 {id:"t098",name:"Essenza Primordiale", icon:"",tier:5,minV:1700,maxV:2250,desc:"Sostanza pura che racchiude gli elementi nella loro forma originaria",img:"img/treasures/t098.png"},
 {id:"t099",name:"Respiro del Cosmo", icon:"",tier:5,minV:1800,maxV:2350,desc:"Reliquia vitrea in cui turbina perpetuamente una nebbia astrale",img:"img/treasures/t099.png"},
 {id:"t100",name:"Il Tutto e il Nulla", icon:"",tier:5,minV:2000,maxV:2500,desc:"L'artefatto supremo in cui inizio e fine coincidono perfettamente",img:"img/treasures/t100.png"},
];

/* ══════════════════════════════════════════════════════════
 POZIONI
══════════════════════════════════════════════════════════ */
export const POTIONS = [
 {id:"pot_curativa",     name:"Pozione Curativa",     icon:"🩸",prezzo:1,   desc:"Ripristina tutti i PV mancanti (costo proporzionale)", effect:{tipo:"heal_full",      unitCost:0.9}},
 {id:"pot_rigenerante",  name:"Pozione Rigenerante",  icon:"🩸",prezzo:70,  desc:"Raddoppia la rigenerazione dei PV per 24 ore",         effect:{tipo:"regen_boost",    durata:86400000}},
 {id:"pot_rinvigorente", name:"Pozione Rinvigorente", icon:"💧",prezzo:20,  desc:"Ripristina tutti i PA mancanti (costo proporzionale)", effect:{tipo:"restore_pa_full",unitCost:20}},
 {id:"pot_revitalizzante",name:"Pozione Revitalizzante",icon:"💧",prezzo:180,desc:"Raddoppia la rigenerazione dei PA per 24 ore",         effect:{tipo:"pa_regen_boost", durata:86400000}},
];

/* ══════════════════════════════════════════════════════════
 BESTIARIO — 180 nemici (livello 1-180) + 10 Divinità (181-190)
 Ogni nemico ha img: "img/enemies/<id>.png"
 Statistiche differenziate per archetipo e scalate sul livello
══════════════════════════════════════════════════════════ */
const ENEMY_ARCHETYPES = {
  colosso:     { for: 1.24, vel: 0.58, des: 0.25, cri: 1.62, pv: 1.68 },
  agile:       { for: 0.78, vel: 1.38, des: 1.58, cri: 0.95, pv: 0.75 },
  assassino:   { for: 0.98, vel: 1.28, des: 1.35, cri: 1.62, pv: 0.72 },
  bruto:       { for: 1.28, vel: 0.84, des: 0.48, cri: 1.34, pv: 1.18 },
  incantatore: { for: 0.94, vel: 1.04, des: 1.15, cri: 1.80, pv: 0.82 },
  spettro:     { for: 0.86, vel: 1.24, des: 1.68, cri: 1.24, pv: 0.74 },
  equilibrato: { for: 1.00, vel: 1.02, des: 1.00, cri: 1.00, pv: 1.02 },
  boss:        { for: 1.22, vel: 0.84, des: 0.55, cri: 1.44, pv: 1.38 },
};

/* Mappatura esplicita archetipo (e moltiplicatore potenza per élite/boss) per e001-e180 */
const ENEMY_PROFILES = {
  // Foresta Crepuscolare (e001-e030)
  e001: "agile",       e002: "agile",       e003: "agile",       e004: "bruto",       e005: "equilibrato",
  e006: "spettro",     e007: "agile",       e008: "colosso",     e009: "incantatore", e010: "colosso",
  e011: "assassino",   e012: "spettro",     e013: "bruto",       e014: "assassino",   e015: "assassino",
  e016: "spettro",     e017: "colosso",     e018: "agile",       e019: "assassino",   e020: "incantatore",
  e021: "colosso",     e022: "equilibrato", e023: "spettro",     e024: "bruto",       e025: "bruto",
  e026: "bruto",       e027: "incantatore", e028: "spettro",     e029: ["assassino", 1.06], e030: ["incantatore", 1.12],
  // Miniere Sepolte (e031-e060)
  e031: "agile",       e032: "colosso",     e033: "bruto",       e034: "agile",       e035: "assassino",
  e036: "assassino",   e037: "colosso",     e038: "equilibrato", e039: "bruto",       e040: "colosso",
  e041: "incantatore", e042: "colosso",     e043: "equilibrato", e044: "colosso",     e045: "agile",
  e046: "equilibrato", e047: "agile",       e048: "colosso",     e049: "agile",       e050: "incantatore",
  e051: "assassino",   e052: "colosso",     e053: "bruto",       e054: "spettro",     e055: "spettro",
  e056: "boss",        e057: "colosso",     e058: "incantatore", e059: ["boss", 1.08], e060: ["boss", 1.12],
  // Isole dei Naufraghi (e061-e090)
  e061: "colosso",     e062: "equilibrato", e063: "assassino",   e064: "bruto",       e065: "agile",
  e066: "agile",       e067: "spettro",     e068: "equilibrato", e069: "bruto",       e070: "spettro",
  e071: "colosso",     e072: "bruto",       e073: "spettro",     e074: "agile",       e075: "boss",
  e076: "colosso",     e077: "bruto",       e078: "boss",        e079: "spettro",     e080: ["equilibrato", 1.06],
  e081: "bruto",       e082: "colosso",     e083: "spettro",     e084: "bruto",       e085: "colosso",
  e086: "equilibrato", e087: "colosso",     e088: ["boss", 1.06], e089: ["colosso", 1.06], e090: ["boss", 1.12],
  // Montagne Silenti (e091-e120)
  e091: "agile",       e092: "equilibrato", e093: "agile",       e094: "agile",       e095: "colosso",
  e096: "spettro",     e097: "colosso",     e098: "agile",       e099: "agile",       e100: "incantatore",
  e101: "colosso",     e102: "bruto",       e103: "colosso",     e104: "colosso",     e105: "colosso",
  e106: "spettro",     e107: "assassino",   e108: "colosso",     e109: "incantatore", e110: "assassino",
  e111: ["colosso", 1.06], e112: "colosso", e113: "agile",       e114: "spettro",     e115: "boss",
  e116: "incantatore", e117: "colosso",     e118: "assassino",   e119: ["boss", 1.08], e120: ["colosso", 1.14],
  // Deserto delle Ossa (e121-e150)
  e121: "assassino",   e122: "bruto",       e123: "agile",       e124: "equilibrato", e125: "spettro",
  e126: "incantatore", e127: "colosso",     e128: "assassino",   e129: "agile",       e130: "spettro",
  e131: "assassino",   e132: "bruto",       e133: "colosso",     e134: "spettro",     e135: "colosso",
  e136: "boss",        e137: "equilibrato", e138: "incantatore", e139: "boss",        e140: "incantatore",
  e141: "bruto",       e142: "incantatore", e143: "incantatore", e144: "colosso",     e145: "agile",
  e146: "equilibrato", e147: "incantatore", e148: ["boss", 1.06], e149: ["colosso", 1.06], e150: ["boss", 1.12],
  // Oltretomba (e151-e180)
  e151: "spettro",     e152: "equilibrato", e153: "spettro",     e154: "agile",       e155: "equilibrato",
  e156: "incantatore", e157: "bruto",       e158: "assassino",   e159: "agile",       e160: "boss",
  e161: "bruto",       e162: "spettro",     e163: "bruto",       e164: "colosso",     e165: "incantatore",
  e166: "bruto",       e167: "incantatore", e168: "colosso",     e169: "equilibrato", e170: "assassino",
  e171: ["spettro", 1.06], e172: ["equilibrato", 1.06], e173: ["incantatore", 1.08], e174: ["bruto", 1.08], e175: ["boss", 1.08],
  e176: ["assassino", 1.08], e177: ["incantatore", 1.08], e178: ["colosso", 1.08], e179: ["boss", 1.10], e180: ["boss", 1.14],
};

function enemySeededVariance(id, salt) {
  let h = salt * 2654435761;
  for (let i = 0; i < id.length; i++) {
    h = Math.imul(h ^ id.charCodeAt(i), 2246822519);
  }
  const u = ((h >>> 0) % 1000) / 1000; // [0, 1)
  return 0.97 + u * 0.06; // [0.97, 1.03] (±3% variazione organica)
}

function npc(id, lvl, name, icon, human, _forza, _velocita, _destrezza, _critico, _costituzione, trait, tags) {
  const L = Math.max(1, lvl);
  const rawProf = ENEMY_PROFILES[id] || "equilibrato";
  const archetype = Array.isArray(rawProf) ? rawProf[0] : rawProf;
  const power = Array.isArray(rawProf) ? rawProf[1] : 1;
  const m = ENEMY_ARCHETYPES[archetype] || ENEMY_ARCHETYPES.equilibrato;

  const baseForza = L * 3 + 5;
  const baseVel   = L * 3 + 5;
  const baseCost  = L * 12 + 50;
  const baseDes   = 6 + (L - 1) * 0.18;
  const baseCri   = 6 + (L - 1) * 0.16;

  const final_forza = Math.max(1, Math.round(baseForza * m.for * power * enemySeededVariance(id, 1)));
  const final_vel   = Math.max(1, Math.round(baseVel   * m.vel * power * enemySeededVariance(id, 2)));
  const final_cost  = Math.max(15, Math.round(baseCost * m.pv  * power * enemySeededVariance(id, 3)));
  const final_des   = Math.min(62, Math.max(2, Math.round(baseDes * m.des * enemySeededVariance(id, 4))));
  const final_cri   = Math.min(65, Math.max(3, Math.round(baseCri * m.cri * enemySeededVariance(id, 5))));

  return {
    id, lvl, name, icon,
    human: !!human,
    archetype,
    forza: final_forza,
    velocita: final_vel,
    destrezza: final_des,
    critico: final_cri,
    costituzione: final_cost,
    trait, tags: tags || [],
    img: `img/enemies/${id}.png`,
  };
}

export const BESTIARY = [
  npc("e001",1,"Lupo Grigio","",0,8,6,3,0,30,"Caccia in branco nel sottobosco, guidato dall'odore del sangue fresco.",["bestia","lupo"]),
 npc("e002",2,"Goblin Frugatore","",1,9,6,3,0,32,"Sciacallo opportunista che rovista tra i caduti brandendo lame dentellate.",["umano","goblin"]),
 npc("e003",3,"Ragno Cacciatore","",0,9,6,4,0,34,"Tesse fili invisibili tra le fronde, piombando silenzioso sulle prede.",["bestia","ragno"]),
 npc("e004",4,"Cinghiale Selvatico","",0,10,7,4,0,38,"Furia cieca di setole e zanne, carica a testa bassa travolgendo ogni ostacolo.",["bestia"]),
 npc("e005",5,"Bandito Disperato","",1,11,8,5,0,36,"Fuorilegge spinto dalla fame, impugna una lama consunta pronto a tutto.",["umano","bandito"]),
 npc("e006",6,"Spirito del Muschio","",0,8,6,3,2,33,"Entità silvestre risvegliata dal calpestio, soffoca gli intrusi con radici secolari.",["spirito","bestia"]),
 npc("e007",7,"Amazzone Giovane","",1,10,7,4,1,35,"Agile e silenziosa tra gli alberi, colpisce a distanza con fionde letali.",["umano"]),
 npc("e008",8,"Troll Piccolo","",0,12,9,5,0,44,"Creatura sgraziata e famelica, le cui carni si rigenerano se non bruciate.",["bestia","troll"]),
 npc("e009",9,"Druido Corrotto","",1,9,6,4,4,38,"Antico custode dei boschi, ora asservito a rituali oscuri e linfa velenosa.",["umano"]),
 npc("e010",10,"Orso Bruno","",0,14,10,6,0,50,"Monolite di muscoli e artigli pesanti, capace di spezzare tronchi e corazze.",["bestia"]),
 npc("e011",11,"Ladro della Foresta","",1,13,9,6,0,42,"Assassino furtivo che colpisce alle spalle emergendo dall'ombra dei rovi.",["umano","bandito"]),
 npc("e012",12,"Spirito Urlante","",0,9,6,5,4,40,"Spettro tormentato il cui stridio lacerante paralizza la mente dei viandanti.",["spirito","bestia"]),
 npc("e013",13,"Goblin Capo","",1,14,10,7,0,46,"Tiranno brutale che comanda le tribù brandendo un'ascia scheggiata.",["umano","goblin"]),
 npc("e014",14,"Lupo Alfa","",0,15,11,7,0,52,"Feroce capobranco dagli occhi d'ambra, sbrana con morsi profondi e implacabili.",["bestia","lupo"]),
 npc("e015",15,"Cacciatore Rinnegato","",1,15,11,8,0,48,"Cecchino infallibile che semina trappole e saette avvelenate tra le radici.",["umano","bandito"]),
 npc("e016",16,"Spirito del Sangue","",0,11,8,6,6,44,"Miasma cremisi scaturito da antichi massacri, prosciuga le carni al solo contatto.",["spirito","bestia"]),
 npc("e017",17,"Orso Notturno","",0,17,12,8,0,58,"Predatore mastodontico dal manto corvino, caccia nell'oscurità più profonda.",["bestia"]),
 npc("e018",18,"Guerriero Goblin","",1,17,12,9,0,52,"Fanteria d'assalto tribale, unisce ferocia selvaggia e lance uncinate.",["umano","goblin"]),
 npc("e019",19,"Mannaro","",0,18,13,9,0,60,"Uomo mutato dal sangue maledetto, dilania con artigli e riflessi disumani.",["bestia","lupo"]),
 npc("e020",20,"Strega del Bosco","",1,12,9,8,8,50,"Maga eretica che tesse fatture e distillati tossici attorno a calderoni fumanti.",["umano"]),
 npc("e021",21,"Troll del Bosco","",0,20,15,10,0,66,"Colosso bestiale con una pelle spessa come corteccia e zanne ricurve.",["bestia","troll"]),
 npc("e022",22,"Guardia Rinnegata","",1,19,14,11,0,58,"Veterano caduto in disgrazia, unisce disciplina marziale e crudeltà mercenaria.",["umano","bandito"]),
 npc("e023",23,"Fantasma del Bosco","",0,12,9,8,8,50,"Eco incorporea di un viandante disperso, insensibile alle armi comuni.",["nonmorto","spirito","bestia"]),
 npc("e024",24,"Centauro Selvaggio","",0,22,16,11,0,70,"Signore delle radure, calpesta i nemici con zoccoli ferrati e carica impetuosa.",["bestia"]),
 npc("e025",25,"Mannaro Alfa","",0,23,17,12,0,76,"Terrore delle notti di plenilunio, la sua zampata spezza scudi e ossa.",["bestia","lupo"]),
 npc("e026",26,"Capitano Bandito","",1,22,16,13,0,68,"Spietato brigante dei passi boschivi, devasta i ranghi con un colossale spadone a due mani.",["umano","bandito"]),
 npc("e027",27,"Sciamano Goblin","",1,14,10,10,10,60,"Canalizzatore di sortilegi selvaggi, evoca fuochi fatui e maledizioni paralizzanti.",["umano","goblin"]),
 npc("e028",28,"Spirito della Foresta","",0,15,11,11,11,62,"Antico guardiano primordiale corrotto dal marciume, castiga ogni intruso.",["spirito","bestia"]),
 npc("e029",29,"Caccia Selvaggia","",0,24,18,13,7,72,"Cavalieri spettrali lanciati in una corsa spietata per mietere anime fuggitive.",["spirito","bestia"]),
 npc("e030",30,"Regina delle Streghe","",1,20,15,14,13,82,"Matriarca oscura incoronata di rovi, domina la foresta con sortilegi di sangue.",["umano"]),
 npc("e031",31,"Ratto delle Miniere","",0,22,16,12,0,80,"Roditore vorace mutato dalle scorie sotterranee, intacca il metallo con denti affilati.",["bestia"]),
 npc("e032",32,"Talpa Spinata","",0,24,18,13,0,82,"Bestia cieca dal dorso corazzato di aculei, scava gallerie franose sotto i piedi.",["bestia"]),
 npc("e033",33,"Minatore Non-Morto","",0,21,15,12,4,78,"Cadavere mummificato dalla polvere, brandisce ancora il piccone con cieca forza.",["nonmorto"]),
 npc("e034",34,"Pipistrello Gigante","",0,22,16,13,0,76,"Abitante delle volte buie, si lancia in picchiata lacerando con zanne tossiche.",["bestia"]),
 npc("e035",35,"Amazzone Tiratrice","",1,25,18,13,0,80,"Cacciatrice delle profondità, incocca dardi velenosi con precisione millimetrica.",["umano"]),
 npc("e036",36,"Scorpione di Caverna","",0,26,19,14,1,88,"Predatore delle fessure rocciose, inocula tossine paralizzanti con la coda uncinata.",["bestia"]),
 npc("e037",37,"Elementale di Pietra","",0,25,18,16,0,100,"Massa compatta di rocce animate, scuote le volte con colpi pesanti come magli.",["elementale"]),
 npc("e038",38,"Nano Rinnegato","",1,27,20,15,0,90,"Guerriero esiliato dai clan, cala pesanti colpi d'ascia protetto da piastre di ferro.",["umano","bandito"]),
 npc("e039",39,"Larva di Drago","",0,20,15,13,8,82,"Serpe cieca e vorace che spunta dalle pareti rocciose trascinando le prede nel buio.",["bestia","drago"]),
 npc("e040",40,"Verme Perforatore","",0,28,21,15,0,96,"Mostruosità anellata che sbriciola la roccia viva con mandibole a corona.",["bestia"]),
 npc("e041",41,"Nano Sciamano","",1,22,16,14,9,86,"Mistico dei cunicoli oscuri, risveglia le vibrazioni della roccia e il rancore degli avi.",["umano"]),
 npc("e042",42,"Golem di Carbone","",0,30,22,18,0,110,"Costrutto massiccio e incandescente, sprigiona fumo asfissiante e scintille roventi.",["golem"]),
 npc("e043",43,"Lanciere Nanico","",1,29,21,16,0,94,"Sentinella d'élite delle sale inferiori, difende le fessure dorate con una picca infallibile.",["umano"]),
 npc("e044",44,"Troll delle Caverne","",0,32,24,17,0,105,"Gigante cieco del sottosuolo, individua i passi dal tremore del terreno e schiaccia con foga.",["bestia","troll"]),
 npc("e045",45,"Salamandra di Lava","",0,30,22,16,3,98,"Rettile infuocato nativo delle sacche magmatiche, rigurgita fiamme e pietra fusa.",["bestia"]),
 npc("e046",46,"Guardia Amazzone","",1,31,23,18,0,100,"Sentinella impassibile forgiata nei cunicoli, combatte con scudo di mithril e lancia rapida.",["umano"]),
 npc("e047",47,"Ragno Minerario","",0,28,21,16,4,96,"Predatore che tende trappole di cavi metallici, stritolando chiunque vi inciampi.",["bestia","ragno"]),
 npc("e048",48,"Elementale di Ferro","",0,34,25,19,0,115,"Nucleo di metallo incandescente che fonde armature e lame al solo impatto.",["elementale"]),
 npc("e049",49,"Sergente Goblin","",1,33,24,19,0,104,"Ufficiale di trincea sotterranea, coordina agguati letali con astuzia e ferocia.",["umano","goblin"]),
 npc("e050",50,"Demone del Pozzo","",0,24,18,16,12,100,"Creatura infernale ascesa dalle crepe della terra, divora la vitalità degli avventurieri.",["nonmorto","demone"]),
 npc("e051",51,"Basilisco","",0,32,24,20,4,118,"Rettile crestato delle cripte minerali, il cui sguardo gelido tramuta le carni in pietra.",["bestia"]),
 npc("e052",52,"Golem di Granito","",0,36,27,22,0,125,"Guardiano monolitico quasi impenetrabile, abbatte gli intrusi con pugni tonanti.",["golem"]),
 npc("e053",53,"Orco d'Assalto","",1,35,26,21,0,110,"Bruto d'avanguardia rivestito di lamiere pesanti, carica ruggendo con ascia intarsiata.",["umano", "goblin"]),
 npc("e054",54,"Elementale di Cristallo","",0,30,22,20,8,118,"Prisma vivente di quarzo lucente, infrange i fendenti e riflette le energie ostili.",["elementale"]),
 npc("e055",55,"Fantasma del Prigioniero","",0,26,19,18,15,106,"Anima incatenata alle pareti delle gallerie, cerca sollievo strappando il respiro ai vivi.",["nonmorto","spirito"]),
 npc("e056",56,"Giovane Drago di Pietra","",0,40,30,22,4,140,"Rettile alato dalle scaglie bronzee, protegge ferocemente il proprio nido di gemme.",["bestia","drago"]),
 npc("e057",57,"Colosso di Guardia","",0,38,28,24,0,132,"Mastodonte scolpito a difesa della camera reale, inamovibile dinanzi a qualsiasi assalto.",["golem"]),
 npc("e058",58,"Amazzone del Labirinto","",1,28,21,20,16,112,"Maestra d'arme sotterranea, incanala rune antiche attraverso un bastone ferrato.",["umano"]),
 npc("e059",59,"Re Nanico delle Miniere","",1,42,31,25,3,148,"Sovrano decaduto del trono di basalto, brandisce il martello degli avi con maestria millenaria.",["umano"]),
 npc("e060",60,"Drago delle Profondità","",0,46,34,26,7,160,"Terrore ancestrale risvegliato dagli scavi, incenerisce intere gallerie con zaffate sulfuree.",["bestia","drago"]),
 npc("e061",61,"Granchio Gigante","",0,42,31,22,0,148,"Crostaceo d'alto fondale corazzato di scogli, trancia arti con chele mastodontiche.",["bestia"]),
 npc("e062",62,"Pirata Annegato","",0,40,30,21,6,142,"Marinaio rigettato dai flutti con la sciabola arrugginita ancora serrata nella morsa gelida.",["nonmorto","bandito"]),
 npc("e063",63,"Sirena Predatrice","",0,38,28,20,9,138,"Creatura ammaliatrice che attira i marinai sugli scogli prima di svelare fauci micidiali.",["bestia"]),
 npc("e064",64,"Guerriero Vichingo","",1,44,33,23,0,150,"Razziatore delle tempeste, sferra fendenti devastanti incurante del dolore e del gelo.",["umano"]),
 npc("e065",65,"Polpo di Scogliera","",0,42,31,22,1,155,"Mimetico predatore dei fondali, avviluppa le prede con tentacoli viscidi trascinandole a fondo.",["bestia"]),
 npc("e066",66,"Corsaro Maledetto","",1,45,33,23,0,148,"Lupo di mare dannato dall'oro sacrilego, rapido nei duelli a colpi di sciabola e polvere nera.",["umano","bandito"]),
 npc("e067",67,"Spirito del Naufrago","",0,36,27,20,11,140,"Spettro avvolto dalla bruma salmastra, vaga lamentando la propria sepoltura sottomarina.",["nonmorto","spirito"]),
 npc("e068",68,"Tritone Guerriero","",1,46,34,24,3,155,"Difensore delle barriere coralline, combatte a fior d'acqua con tridente affilato e scudo di madreperla.",["umano"]),
 npc("e069",69,"Squalo Gigante","",0,48,36,24,0,165,"Predatore implacabile delle correnti nere, squarcia chiglie e carni con zanne seghettate.",["bestia"]),
 npc("e070",70,"Capitano Spettrale","",0,40,30,22,12,152,"Comandante di una flotta fantasma, guida i suoi marinai spettrali con ruggiti d'oltretomba.",["nonmorto","spirito"]),
 npc("e071",71,"Granchio Colossale","",0,50,37,26,0,172,"Mostro scoglioso dal guscio spesso come una paratia navale, inarrestabile sulla battigia.",["bestia"]),
 npc("e072",72,"Vichingo Non-Morto","",0,48,36,24,6,160,"Berserker risorto dai mari artici, insensibile alle ferite ordinarie e assetato di carneficina.",["nonmorto","umano"]),
 npc("e073",73,"Elementale d'Acqua","",0,40,30,23,12,158,"Onda vivente che muta vorticosamente forma, travolgendo e soffocando ogni resistenza.",["elementale"]),
 npc("e074",74,"Amazzone Pirata","",1,50,37,25,1,165,"Fiera predona dei mari meridionali, combina acrobazie fulminee e sciabole runiche.",["umano","bandito"]),
 npc("e075",75,"Idra Marina","",0,52,39,26,3,180,"Bestia abissale policipite che rigenera le proprie teste mentre azzanna da ogni direzione.",["bestia","drago"]),
 npc("e076",76,"Calamaro Abissale","",0,52,39,26,2,175,"Gigante degli abissi neri, offusca le acque con miasmi d'inchiostro stritolando con ventose adunche.",["bestia"]),
 npc("e077",77,"Signore degli Squali","",1,54,40,27,4,170,"Signore dei banchi predatori, guida branchi di squali con un richiamo telepativo sanguinario.",["umano"]),
 npc("e078",78,"Drago di Mare","",0,56,42,28,8,190,"Leviatano serpentino che increspa le onde e sputa getti di vapore ustionante.",["bestia","drago"]),
 npc("e079",79,"Ammiraglio Spettrale","",0,48,36,26,16,175,"Antico signore dei mari, schiera galeoni spettrali per condannare i vivi al naufragio eterno.",["nonmorto","spirito"]),
 npc("e080",80,"Re dei Tritoni","",1,56,42,28,8,182,"Monarca delle maree incoronato di perle, scatena mulinelli devastanti col suo tridente dorato.",["umano"]),
 npc("e081",81,"Squalo Demoniaco","",0,58,43,28,3,192,"Mostruosità marina mutata dal fuoco infernale, azzanna lasciando ferite intrise di zolfo.",["bestia","demone"]),
 npc("e082",82,"Colosso di Corallo","",0,56,42,30,0,200,"Gigante d'arenaria e formazioni coralline, animato dall'antico furore delle maree.",["golem"]),
 npc("e083",83,"Fantasma del Kraken","",0,48,36,27,18,180,"Ombra mastodontica che aleggia sui relitti sommersi, stringendo i cuori nel terrore primordiale.",["nonmorto","spirito","bestia"]),
 npc("e084",84,"Serpente di Mare","",0,60,45,30,4,205,"Titano serpentino lungo decine di metri, capace di avvolgere e spaccare galeoni in due.",["bestia"]),
 npc("e085",85,"Leviatano Giovane","",0,62,46,31,5,212,"Erede dei mostri oceanici, le sue spire creano gorghi voraci che inghiottono ogni scialuppa.",["bestia"]),
 npc("e086",86,"Capitano dei Corsari","",1,60,45,30,4,195,"Terrore indiscusso delle rotte commerciali, cala colpi implacabili col suo spadone da arrembaggio.",["umano","bandito"]),
 npc("e087",87,"Guardiano del Faro","",0,62,46,32,0,210,"Costrutto titanico animato dalle tempeste, respinge chiunque osi avvicinarsi alla lanterna fatata.",["golem"]),
 npc("e088",88,"Drago Marino Antico","",0,66,49,33,9,225,"Saggio e spietato custode delle fosse abissali, piega i flutti al suo volere ancestrale.",["bestia","drago"]),
 npc("e089",89,"Ciclope Fantasma","",0,58,43,32,20,215,"Monolite con un unico occhio spettrale che scruta attraverso la nebbia, schiacciando navi e guerrieri.",["nonmorto","spirito","bestia","ciclope","gigante"]),
 npc("e090",90,"Kraken Primordiale","",0,65,48,33,12,222,"Sovrano assoluto delle fosse oceaniche, i cui immensi tentacoli trascinano intere isole nell'abisso.",["bestia"]),
 npc("e091",91,"Lupo della Neve","",0,60,45,30,0,210,"Predatore mimetico delle bufere, balza tra le fessure ghiacciate atterrando silenzioso.",["bestia","lupo"]),
 npc("e092",92,"Esploratore Congelato","",1,62,46,31,0,215,"Cadavere irrigidito dal gelo perenne, animato da una furia sorda e brandelli di metallo.",["umano"]),
 npc("e093",93,"Aquila Gigante","",0,62,46,31,0,212,"Signora delle correnti d'alta quota, piomba sui picchi con artigli affilati come scimitarre.",["bestia"]),
 npc("e094",94,"Goblin di Montagna","",1,63,47,31,1,218,"Scavatore abbarbicato alle pareti scoscese, tende agguati con giavellotti di selce acuminata.",["umano","goblin"]),
 npc("e095",95,"Yeti","",0,66,49,33,0,228,"Belva titanica delle alture ghiacciate, abbatte le prede con pugni capaci di scatenare slavine.",["bestia","gigante"]),
 npc("e096",96,"Elementale del Vento","",0,60,45,31,8,218,"Turbine furente che spira tra le forre, disarma gli avversari con folate taglienti come lame.",["elementale"]),
 npc("e097",97,"Sentinella di Pietra","",0,65,48,34,0,230,"Baluardo scolpito a guardia dei valichi montani, inamovibile contro bufere e assalti.",["golem"]),
 npc("e098",98,"Valchiria","",1,68,51,34,0,240,"Guerriera alata dei cieli innevati, scende in picchiata con lancia di luce e impeto glorioso.",["umano"]),
 npc("e099",99,"Grifone","",0,66,49,33,4,232,"Predatore nobile e fiero dalla vista acuta, sferra picchiate micidiali con becco e rostri possenti.",["bestia"]),
 npc("e100",100,"Strega del Gelo","",1,58,43,32,19,225,"Tessitrice di bufere eterne, congela il sangue e le carni con sussurri di brina mortale.",["umano"]),
 npc("e101",101,"Orso delle Nevi","",0,70,52,35,0,245,"Colosso candido dal pelo spesso, sradica rocce e travolge chiunque calpesti il suo territorio.",["bestia"]),
 npc("e102",102,"Alce Gigante","",0,70,52,35,0,248,"Maestosa creatura delle foreste d'alta quota, carica a testa bassa con palchi d'osso letali.",["bestia"]),
 npc("e103",103,"Elementale di Ghiaccio","",0,64,48,34,12,240,"Scultura mobile di permafrost tagliente, intorpidisce i riflessi avversari con un freddo assoluto.",["elementale"]),
 npc("e104",104,"Ciclope Corazzato"," ",0,74,55,36,0,258,"Gigante con un occhio ardente fasciato di bronzo, scaglia massi colossali con violenza inaudita.",["bestia","ciclope","gigante"]),
 npc("e105",105,"Capitano Gigante","",1,72,54,36,0,252,"Comandante delle fortezze alpine, guida i suoi ranghi brandendo un'ascia da guerra spaventosa.",["umano","gigante"]),
 npc("e106",106,"Fantasma della Vetta","",0,58,43,34,21,240,"Anima perduta sulle creste innevate, disorienta i viandanti avvolgendoli in nebbie gelide.",["nonmorto","spirito"]),
 npc("e107",107,"Grifone Albino","",0,76,57,37,0,268,"Raro e maestoso predatore delle nevi perenni, ghermisce le prede trascinandole oltre le nubi.",["bestia"]),
 npc("e108",108,"Gigante del Gelo","",0,78,58,38,3,272,"Antico guerriero nato dal cuore del ghiacciaio, le sue orme scuotono la terra al passo.",["bestia","gigante"]),
 npc("e109",109,"Stregone Gigante","",1,64,48,35,24,255,"Sapiente dei monti coperti di brina, incanala valanghe e tempeste col suo scettro d'osso fossile.",["umano","gigante"]),
 npc("e110",110,"Viverna","",0,80,60,38,6,278,"Rettile alato delle alture ventose, scatta a mezz'aria pugnalando con un pungiglione velenoso.",["bestia","drago"]),
 npc("e111",111,"Re dei Giganti","",1,82,61,40,0,285,"Sovrano supremo dei bastioni di roccia, abbatte intere formazioni con una clava leggendaria.",["umano","gigante"]),
 npc("e112",112,"Gigante di Fuoco","",0,84,63,40,5,288,"Mastodonte sulfureo risvegliatosi tra i crateri fumanti, avvolge la sua lama in fiamme ardenti.",["bestia","gigante"]),
 npc("e113",113,"Amazzone di Montagna","",1,78,58,42,0,282,"Cacciatrice d'élite dei passi innevati, letale e rapida nei salti tra i precipizi.",["umano"]),
 npc("e114",114,"Guardiano del Picco","",0,68,51,38,26,272,"Spettro millenario vincolato alla vetta solitaria, scaccia i mortali con raffiche di tormenta.",["nonmorto","spirito"]),
 npc("e115",115,"Drago delle Nevi","",0,86,64,42,8,295,"Signore alato delle vette immacolate, soffia tempeste di ghiaccio che pietrificano all'istante.",["bestia","drago"]),
 npc("e116",116,"Signora del Ghiaccio","",1,70,52,40,28,280,"Maga altera avvolta da un'aura di cristallo, plasma dardi congelanti a difesa del santuario.",["umano"]),
 npc("e117",117,"Titano di Granito","",0,90,67,44,0,305,"Monolite vivente risvegliato da un sonno primordiale, inattaccabile dalle armi convenzionali.",["bestia","titan","gigante"]),
 npc("e118",118,"Signore dei Grifoni","",0,88,66,43,8,298,"Matriarca alata che domina i cieli d'alta quota, coordina attacchi aerei fulminei e devastanti.",["bestia"]),
 npc("e119",119,"Drago Antico della Vetta","",0,92,69,44,11,312,"Patriarca millenario rannicchiato sulla cima più alta, custode incorruttibile del varco celeste.",["bestia","drago"]),
 npc("e120",120,"Padre dei Giganti","",0,96,72,46,5,322,"L'antenato primo delle stirpi montane, la cui collera spacca le montagne e oscura il sole.",["bestia","gigante"]),
 npc("e121",121,"Scorpione del Deserto","",0,86,64,42,4,305,"Predatore delle dune aride, inietta un veleno caustico che divora i muscoli dall'interno.",["bestia"]),
 npc("e122",122,"Guerriero Mummia","",0,88,66,43,8,310,"Fante imbalsamato riemerso dal sarcofago, combatte con una sciabola di bronzo cerimoniale.",["nonmorto","mummia"]),
 npc("e123",123,"Serpente delle Sabbie","",0,84,63,42,4,302,"Rettile sinuoso che scivola sotto le dune per colpire alla gola con zanne avvelenate.",["bestia"]),
 npc("e124",124,"Guardia del Faraone","",0,90,67,44,0,315,"Sentinella incorruttibile della necropoli, brandisce un'asta dorata incisa con maledizioni millenarie.",["nonmorto","mummia"]),
 npc("e125",125,"Elementale di Sabbia","",0,84,63,43,9,312,"Vortice senziente di granelli roventi, acceca e sferza i guerrieri erodendo scudi e carni.",["elementale"]),
 npc("e126",126,"Sacerdote Mummia","",0,80,60,42,14,308,"Custode dei canopi funebri, invoca le piaghe del sole per incenerire chi profana le tombe.",["nonmorto","mummia"]),
 npc("e127",127,"Scarabeo Gigante","",0,92,69,45,0,325,"Coriaceo divoratore dei sepolcri, stritola gli avversari tra mandibole corazzate d'ossidiana.",["bestia"]),
 npc("e128",128,"Cacciatore del Deserto","",1,90,67,44,1,318,"Predone errante delle sabbie ardenti, trafigge bersagli lontani con frecce intinte nel veleno di vipera.",["umano"]),
 npc("e129",129,"Uomo-Cobra","",0,88,66,44,12,322,"Creatura ibrida dalle spire possenti, incenerisce i nemici con una lancia infusa di fuoco sacro.",["bestia"]),
 npc("e130",130,"Fantasma del Faraone","",0,78,58,43,20,315,"Presenza regale e incorporea, soffoca le speranze dei vivi con la polvere dei secoli passati.",["nonmorto","spirito","mummia"]),
 npc("e131",131,"Manticora","",0,94,70,46,6,335,"Chimera feroce con ali membranose, scaglia aculei mortali dalla coda di scorpione.",["bestia"]),
 npc("e132",132,"Guardiano della Cripta","",0,92,69,46,3,330,"Guerriero corazzato a guardia dei segreti sepolti, abbatte gli intrusi con una pesante mannaia sacra.",["nonmorto"]),
 npc("e133",133,"Golem di Sabbia","",0,90,67,47,0,338,"Costrutto compresso dal vento desertico, assorbe gli urti ricompattandosi dopo ogni fendente.",["golem"]),
 npc("e134",134,"Genio del Deserto","",0,82,61,45,18,328,"Spirito indomito delle tempeste infuocate, avvolge gli avversari in turbini di fiamme e sabbia ardente.",["bestia","spirito"]),
 npc("e135",135,"Statua Colossale","",0,96,72,48,0,345,"Monumento di pietra scolpita animato da antichi sigilli, schiaccia intrusi e guerrieri sotto passi tonanti.",["golem"]),
 npc("e136",136,"Idra del Deserto","",0,98,73,48,4,355,"Terrore a cinque teste che emerge dalle sabbie mobili, attaccando da angolazioni multiple e coordinate.",["bestia","drago"]),
 npc("e137",137,"Capitano della Cripta","",0,96,72,48,6,345,"Campione eterno dei sepolcri regali, difende i tesori del faraone con una lama d'oro benedetta.",["nonmorto"]),
 npc("e138",138,"Sfinge"," ",0,92,69,48,19,350,"Enigmatica creatura alata dal corpo leonino, castiga chiunque osi violare i sacri confini piramidali.",["bestia","sfinge"]),
 npc("e139",139,"Drago del Deserto","",0,100,75,50,12,368,"Leviatano alato mimetico tra le dune, scende in picchiata soffiando raffiche di sabbia vetrificante.",["bestia","drago"]),
 npc("e140",140,"Alto Sacerdote Mummia","",0,88,66,48,24,355,"Patriarca del culto funerario, scatena maledizioni millenarie che inaridiscono il sangue dei viventi.",["nonmorto","mummia"]),
 npc("e141",141,"Re Scorpione","",0,104,78,52,0,380,"Antico tiranno ibrido tra uomo e scorpione, semina il panico con chele d'ebano e stoccate mortali.",["bestia"]),
 npc("e142",142,"Signore degli Scarabei","",0,98,73,50,9,368,"Entità oscura che comanda milioni di scarabei carnivori, avvolgendo i nemici in un'onda nera.",["bestia"]),
 npc("e143",143,"Genio del Fuoco","",0,96,72,51,23,375,"Sovrano delle fiamme primordiali delle sabbie, incenerisce ogni corazza col proprio ardore eterno.",["bestia","spirito"]),
 npc("e144",144,"Verme del Deserto","",0,108,81,53,0,390,"Mostruoso titano scavatore che inghiotte carovane intere aprendo fauci abissali sotto la sabbia.",["bestia"]),
 npc("e145",145,"Predone delle Sabbie","",1,104,78,52,8,385,"Guerriero nomade intessuto di cicatrici, difende le tombe ancestrali fino all'ultimo respiro.",["umano","bandito"]),
 npc("e146",146,"Araldo delle Amazzoni","",1,102,76,52,20,392,"Campionessa consacrata alle divinità della guerra, combatte con una grazia marziale implacabile.",["umano"]),
 npc("e147",147,"Alta Sacerdotessa delle Dune","",1,100,75,53,25,400,"Veggente solitaria dei mari di polvere, canalizza i miraggi del deserto per disorientare e recidere le menti.",["umano"]),
 npc("e148",148,"Drago della Tempesta","",0,108,81,54,15,408,"Signore dei venti incandescenti, scatena tempeste di polvere rovente che fondono le armature.",["bestia","drago"]),
 npc("e149",149,"Custode della Piramide","",0,106,79,54,8,402,"Costrutto definitivo del faraone, forgiato in basalto nero e infuso di magia cosmica.",["golem"]),
 npc("e150",150,"Faraone Non-Morto","",0,104,78,55,26,420,"Sovrano immortale delle dinastie perdute, risvegliato per regnare con pugno di bronzo e magia eterna.",["nonmorto","mummia"]),
 npc("e151",151,"Anima Perduta","",0,96,72,50,20,400,"Spettro diafano sospeso nel limbo, si nutre dei ricordi e del calore di chi varca la soglia.",["nonmorto","spirito"]),
 npc("e152",152,"Guardia dei Morti","",0,98,73,51,12,408,"Sentinella scheletrica delle porte d'ebano, trafigge gli intrusi con una lancia intrisa di gelo eterno.",["nonmorto"]),
 npc("e153",153,"Ombra Divoratrice","",0,96,72,51,24,405,"Miasma di pura tenebra che striscia sul pavimento, dissolvendo la vita al solo tocco.",["nonmorto","spirito"]),
 npc("e154",154,"Demone Minore","",0,100,75,52,20,415,"Famelico servitore dell'abisso, dilania le carni con unghie uncinate e denti di selce.",["demone"]),
 npc("e155",155,"Cavaliere Spettrale","",0,104,78,53,11,422,"Guerriero d'altri tempi fasciato d'oscurità, sferra fendenti mortali con una lama spettrale.",["nonmorto","spirito"]),
 npc("e156",156,"Stregone dei Morti","",1,88,66,51,29,412,"Cultista che ha rinnegato la vita mortale, scaglia dardi di putrefazione e necromanzia nera.",["umano","nonmorto"]),
 npc("e157",157,"Cavaliere della Morte","",0,108,81,54,12,432,"Campione d'acciaio corrotto consacrato al vuoto, avanza inesorabile calpestando ogni supplica.",["nonmorto"]),
 npc("e158",158,"Demone delle Catene","",0,106,79,53,17,425,"Torturatore dell'abisso che imprigiona i viventi in catene roventi, trascinandoli nel baratro.",["demone"]),
 npc("e159",159,"Cane Infernale","",0,108,81,54,5,428,"Segugio bestiale con zanne di brace e sangue infuocato, caccia senza sosta le anime in fuga.",["bestia"]),
 npc("e160",160,"Drago Non-Morto","",0,112,84,56,16,445,"Carcassa alata rianimata da rituali sacrileghi, soffia nebbie tossiche che spengono ogni fiamma vitale.",["nonmorto","drago"]),
 npc("e161",161,"Comandante dei Demoni","",0,110,82,56,22,440,"Signore di coorti infernali, coordina legioni d'ombre spronandole con ruggiti d'abisso.",["demone"]),
 npc("e162",162,"Spettro del Re","",0,100,75,54,28,432,"Monarca spettrale incatenato al proprio rimorso, comanda le ombre col sigillo d'un trono caduto.",["nonmorto","spirito"]),
 npc("e163",163,"Cavaliere Senza Testa"," headless",0,112,84,57,12,450,"Presagio di sventura che cavalca nell'oscurità, brandendo la propria testa mozzata e una lama insanguinata.",["nonmorto","cavaliere"]),
 npc("e164",164,"Titano dell'Oltretomba","",0,116,87,58,16,460,"Gigante primordiale posto a guardia dei fiumi infernali, abbatte gli intrusi con colpi di clava titanici.",["bestia","titan","gigante"]),
 npc("e165",165,"Strega delle Ossa","",1,94,70,56,32,445,"Necromante che intesse malefici con gabbie toraciche e crani di antichi guerrieri.",["umano"]),
 npc("e166",166,"Arcidemone","",0,114,85,57,25,455,"Entità generata nel pozzo più profondo dell'abisso, incenerisce le anime con fiamme nere e blasfeme.",["demone"]),
 npc("e167",167,"Lich","",0,96,72,56,36,448,"Mago supremo che ha reciso il filo mortale per legare la propria anima a un filatterio eterno.",["nonmorto","lich"]),
 npc("e168",168,"Colosso Infernale","",0,120,90,60,16,470,"Costrutto d'ossa e ferro nero forgiato nei fuochi infernali, inarrestabile macchina di distruzione.",["golem"]),
 npc("e169",169,"Generale dei Morti","",0,112,84,58,24,462,"Stratega spettrale che guida schiere di caduti, marciando al ritmo cupo di tamburi di guerra.",["nonmorto"]),
 npc("e170",170,"Principe Demone","",0,118,88,60,27,480,"Nobile dell'oscurità adornato di corna e gioielli maledetti, piega la volontà dei mortali con parole d'inganno.",["demone"]),
 npc("e171",171,"Drago Spettrale","",0,122,91,61,22,488,"Incarnazione alata di nebbia e puro terrore, plana intangibile trafiggendo gli spiriti con gelo polare.",["nonmorto","drago"]),
 npc("e172",172,"Re dei Morti","",0,114,85,61,30,480,"Sovrano supremo della necropoli eterna, estende il proprio scettro su miriadi di anime sottomesse.",["nonmorto"]),
 npc("e173",173,"Maestro Lich","",0,100,75,60,38,475,"Signore supremo dell'arcano necromantico, plasma la non-morte e piega le leggi della natura.",["nonmorto","lich"]),
 npc("e174",174,"Signore dei Diavoli","",0,122,91,62,30,492,"Generale supremo delle legioni infernali, annienta ogni speranza con una spada di fuoco perenne.",["demone"]),
 npc("e175",175,"Drago Antico dei Morti","",0,126,94,63,24,500,"Creatura ancestrale risorta dalla notte dei tempi, il suo respiro trasforma la materia in cenere spettrale.",["nonmorto","drago"]),
 npc("e176",176,"Incarnazione della Morte","",0,118,88,62,34,494,"La falce incorporea del destino che recide inesorabile il filo di qualsiasi creatura vivente.",["nonmorto"]),
 npc("e177",177,"Araldo dell'Abisso","",0,122,91,63,35,505,"Messaggero del vuoto primordiale, annuncia la caduta dei mondi con voce d'oltretomba.",["demone"]),
 npc("e178",178,"Colosso delle Anime","",0,126,94,64,22,510,"Titanico amalgama vivente di spiriti urlanti, schiaccia la materia con la disperazione dei dannati.",["golem"]),
 npc("e179",179,"Signore dell'Oltretomba","",0,124,93,65,39,520,"Giudice assoluto del regno dei defunti, governa le profondità con autorità inflessibile e spietata.",["nonmorto"]),
 npc("e180",180,"Il Divoratore","",0,130,97,67,42,540,"Il baratro senziente venuto a consumare ogni barlume d'esistenza nel silenzio eterno.",["demone"])
];

/* ══════════════════════════════════════════════════════════
 WORLD_AREAS — 7 zone del Mondo Esterno
 Sbloccate sequenzialmente completando 20 missioni per area
 (Empireo: 21 missioni speciali)
══════════════════════════════════════════════════════════ */
export const WORLD_AREAS = [
  {
    id: "foresta",
    name: "Foresta Crepuscolare",
    color: "#4ade80",
    icon: "",
    costoOro: 20,
    costoPA: 5,
    lvlMin: 1, lvlMax: 30,
    missioniRichieste: 20,
    sblocca: "miniere",
    desc: "Boschi oscuri abitati da spiriti e banditi",
  },
  {
    id: "miniere",
    name: "Miniere Sepolte",
    color: "#e07a5f",
    icon: "",
    costoOro: 40,
    costoPA: 7,
    lvlMin: 31, lvlMax: 60,
    missioniRichieste: 20,
    sblocca: "isole",
    desc: "Gallerie profonde, piene di creature sotterranee",
  },
  {
    id: "isole",
    name: "Isole dei Naufraghi",
    color: "#38bdf8",
    icon: "",
    costoOro: 70,
    costoPA: 9,
    lvlMin: 61, lvlMax: 90,
    missioniRichieste: 20,
    sblocca: "montagne",
    desc: "Arcipelago maledetto tra pirati spettrali e tritoni",
  },
  {
    id: "montagne",
    name: "Montagne Silenti",
    color: "#a5f3fc",
    icon: "",
    costoOro: 110,
    costoPA: 11,
    lvlMin: 91, lvlMax: 120,
    missioniRichieste: 20,
    sblocca: "deserto",
    desc: "Vette eterne dove regnano giganti e draghi",
  },
  {
    id: "deserto",
    name: "Deserto delle Ossa",
    color: "#e9c46a",
    icon: "",
    costoOro: 150,
    costoPA: 13,
    lvlMin: 121, lvlMax: 150,
    missioniRichieste: 20,
    sblocca: "oltretomba",
    desc: "Sabbie infinite di faraoni non-morti e geni malvagi",
  },
  {
    id: "oltretomba",
    name: "Oltretomba",
    color: "#c084fc",
    icon: "",
    costoOro: 200,
    costoPA: 15,
    lvlMin: 151, lvlMax: 180,
    missioniRichieste: 20,
    sblocca: "empireo",
    desc: "Il regno più buio, dove demoni e non-morti dominano",
  },
  {
    id: "empireo",
    name: "Empireo",
    color: "#ffd166",
    icon: "",
    costoOro: 300,
    costoPA: 20,
    lvlMin: 181, lvlMax: 190,
    missioniRichieste: 21,
    sblocca: null,
    desc: "La dimora degli déi",
  },
];

/* ── Nemici per area (estratti dal BESTIARY per livello) ── */
export function getEnemiesForArea(areaId) {
  const area = WORLD_AREAS.find(a => a.id === areaId);
  if (!area) return BESTIARY;
  // Empireo: divinità speciali (e181-e190) — fuori dal BESTIARY normale
  if (areaId === "empireo") return EMPIREO_GODS;
  return BESTIARY.filter(e => e.lvl >= area.lvlMin && e.lvl <= area.lvlMax);
}

const GOD_PROFILES = {
  e181: { archetype: "agile",       for: 0.98, vel: 1.32, des: 1.44, cri: 1.48, pv: 1.00, pwr: 1.15 }, // Valeska: seduzione agile e ingannevole
  e182: { archetype: "incantatore", for: 0.94, vel: 1.06, des: 1.22, cri: 1.80, pv: 1.04, pwr: 1.16 }, // Thalmos: arcano, critici letali
  e183: { archetype: "assassino",   for: 1.04, vel: 1.44, des: 1.50, cri: 1.52, pv: 0.96, pwr: 1.17 }, // Sylvaris: cacciatrice fulminea
  e184: { archetype: "bruto",       for: 1.32, vel: 0.96, des: 0.72, cri: 1.50, pv: 1.34, pwr: 1.18 }, // Ignaroth: fiamma devastante
  e185: { archetype: "colosso",     for: 1.34, vel: 0.72, des: 0.38, cri: 1.62, pv: 1.74, pwr: 1.19 }, // Abyssor: titano abissale lentissimo e colossale
  e186: { archetype: "spettro",     for: 0.92, vel: 1.34, des: 1.56, cri: 1.48, pv: 0.94, pwr: 1.18 }, // Lunarys: miraggi lunari, massima schivata
  e187: { archetype: "boss",        for: 1.20, vel: 1.14, des: 1.02, cri: 1.44, pv: 1.24, pwr: 1.19 }, // Solarius: campione solare completo
  e188: { archetype: "colosso",     for: 1.40, vel: 0.74, des: 0.44, cri: 1.62, pv: 1.62, pwr: 1.20 }, // Varos: dio della guerra, forza e PV enormi
  e189: { archetype: "assassino",   for: 1.10, vel: 1.28, des: 1.34, cri: 1.84, pv: 1.04, pwr: 1.21 }, // Morvath: mietitrice, critico supremo
  e190: { archetype: "boss",        for: 1.24, vel: 1.30, des: 1.30, cri: 1.62, pv: 1.36, pwr: 1.22 }, // Kaelos: signore del tempo, boss finale
};

function god(id, lvl, name, _hp, _atk, _mag, _def, trait) {
  const L = Math.max(1, lvl);
  const gp = GOD_PROFILES[id] || { archetype: "boss", for: 1.15, vel: 1.05, des: 1.0, cri: 1.4, pv: 1.25, pwr: 1.18 };

  const baseForza = L * 3 + 5;
  const baseVel   = L * 3 + 5;
  const baseCost  = L * 12 + 50;
  const baseDes   = 6 + (L - 1) * 0.18;
  const baseCri   = 6 + (L - 1) * 0.16;

  const final_forza = Math.max(1, Math.round(baseForza * gp.for * gp.pwr));
  const final_vel   = Math.max(1, Math.round(baseVel   * gp.vel * gp.pwr));
  const final_cost  = Math.max(100, Math.round(baseCost * gp.pv * gp.pwr));
  const final_des   = Math.min(62, Math.max(10, Math.round(baseDes * gp.des)));
  const final_cri   = Math.min(68, Math.max(20, Math.round(baseCri * gp.cri)));

  return {
    id, lvl, name, icon: "",
    human: false,
    archetype: gp.archetype,
    forza: final_forza,
    velocita: final_vel,
    destrezza: final_des,
    critico: final_cri,
    costituzione: final_cost,
    trait, tags: ["divinita"],
    img: `img/enemies/${id}.png`,
    isGod: true,
  };
}
export const EMPIREO_GODS = [
  god("e181", 181, "Valeska",  580, 120, 140, 72, "Dea del desiderio e della passione crudele, seduce la mente prima di consumare l'anima."),
  god("e182", 182, "Thalmos",  560, 105, 160, 70, "Dio onnisciente dell'arcano, legge ogni pensiero ed espone le fragilità mortali con gelida logica."),
  god("e183", 183, "Sylvaris", 570, 135, 120, 74, "Dea cacciatrice dei boschi stellati, scocca saette celesti che non mancano mai il bersaglio."),
  god("e184", 184, "Ignaroth", 595, 145, 130, 76, "Dio primordiale della fiamma celeste, il suo splendore solare fonde le armi prima ancora del contatto."),
  god("e185", 185, "Abyssor",  610, 140, 125, 78, "Dio delle maree e dei mari cosmici, schiaccia i mortali sotto il peso immane degli abissi celesti."),
  god("e186", 186, "Lunarys",  575, 115, 155, 73, "Dea della luna argentata, intesse illusioni eteree e sortilegi che accecano con riflessi lunari."),
  god("e187", 187, "Solarius", 590, 130, 145, 75, "Dio radioso del sole imperituro, travolge i nemici con fasci di luce purificatrice e calore devastante."),
  god("e188", 188, "Varos",    620, 160, 100, 80, "Dio indomito della guerra eterna, vive solo per il clangore del ferro e i colpi marziali definitivi."),
  god("e189", 189, "Morvath",  600, 125, 165, 78, "Dea inflessibile del trapasso, recide ogni legame terreno condannando le anime all'oblio eterno."),
  god("e190", 190, "Kaelos",   650, 150, 170, 85, "Signore supremo del tempo e dello spazio, spezza il flusso degli eventi per cancellare le gesta dei mortali."),
];

/* ── Bottini divini dell'Empireo ── */
export const EMPIREO_LOOT = [
  { id:"gl01", godId:"e181", name:"Lacrime di Valeska",              value:12000, desc:"Lacrime d'amore cristallizzato" ,img:"img/treasures/gl01.png"},
  { id:"gl02", godId:"e182", name:"Frammento della Mente di Thalmos",value:13000, desc:"Un pensiero del dio — conoscenza di un'era" ,img:"img/treasures/gl02.png"},
  { id:"gl03", godId:"e183", name:"Freccia di Sylvaris",             value:12500, desc:"Non manca mai il bersaglio" ,img:"img/treasures/gl03.png"},
  { id:"gl04", godId:"e184", name:"Cenere di Ignaroth",              value:13500, desc:"Fuoco divino in polvere" ,img:"img/treasures/gl04.png"},
  { id:"gl05", godId:"e185", name:"Goccia dell'Abisso",              value:14000, desc:"Acqua degli oceani più profondi" ,img:"img/treasures/gl05.png"},
  { id:"gl06", godId:"e186", name:"Scheggia di Luna",                value:12000, desc:"Frammento della luna stessa" ,img:"img/treasures/gl06.png"},
  { id:"gl07", godId:"e187", name:"Raggio Solidificato",             value:13000, desc:"Luce del sole condensata in cristallo" ,img:"img/treasures/gl07.png"},
  { id:"gl08", godId:"e188", name:"Lama Spezzata di Varos",          value:15000, desc:"Metà della spada del dio della guerra" ,img:"img/treasures/gl08.png"},
  { id:"gl09", godId:"e189", name:"Velo di Morvath",                 value:14500, desc:"Tessuto dell'aldilà" ,img:"img/treasures/gl09.png"},
  { id:"gl10", godId:"e190", name:"Clessidra di Kaelos",             value:20000, desc:"Ferma il tempo per un istante" ,img:"img/treasures/gl10.png"},
];


/* ══════════════════════════════════════════════════════════
 AREA_LOOT_POOL — Bottini specifici per area
══════════════════════════════════════════════════════════ */
export const AREA_LOOT_POOL = {
  foresta: [
    {id:"al001",name:"Fungo Luminescente",rarity:1,value:5,desc:"Fungo che brilla nel buio, usato dagli alchimisti",icon:"🦴",img:"img/treasures/al001.png"},
    {id:"al002",name:"Bacca Selvatica",rarity:1,value:3,desc:"Bacche aspre, leggermente nutritive",icon:"🦴",img:"img/treasures/al002.png"},
    {id:"al003",name:"Pelliccia di Lupo",rarity:1,value:12,desc:"Pelliccia spessa, ottima per i mantelli",icon:"🦴",img:"img/treasures/al003.png"},
    {id:"al004",name:"Zanna di Cinghiale",rarity:1,value:8,desc:"Zanna ricurva, usata come amuleto",icon:"🦴",img:"img/treasures/al004.png"},
    {id:"al005",name:"Resina del Bosco",rarity:1,value:6,desc:"Resina appiccicosa con proprietà antisettiche",icon:"🦴",img:"img/treasures/al005.png"},
    {id:"al006",name:"Erba della Quiete",rarity:2,value:25,desc:"Induce un sonno profondo se inalata",icon:"🦴",img:"img/treasures/al006.png"},
    {id:"al007",name:"Seta di Ragno",rarity:2,value:35,desc:"Più resistente del cuoio, leggerissima",icon:"🦴",img:"img/treasures/al007.png"},
    {id:"al008",name:"Dente di Troll",rarity:2,value:40,desc:"Si rigenera anche una volta estratto",icon:"🦴",img:"img/treasures/al008.png"},
    {id:"al009",name:"Piuma del Corvo Nero",rarity:2,value:30,desc:"Porta presagi, ricercata dagli indovini",icon:"🦴",img:"img/treasures/al009.png"},
    {id:"al010",name:"Cristallo di Muschio",rarity:2,value:28,desc:"Muschio pietrificato con tracce di magia",icon:"🦴",img:"img/treasures/al010.png"},
    {id:"al011",name:"Occhio della Dryade",rarity:3,value:80,desc:"Vede attraverso le piante nel raggio di un miglio",icon:"🦴",img:"img/treasures/al011.png"},
    {id:"al012",name:"Sangue di Mannaro",rarity:3,value:90,desc:"Ingrediente raro per pozioni di trasformazione",icon:"🦴",img:"img/treasures/al012.png"},
    {id:"al013",name:"Amuleto della Strega",rarity:3,value:110,desc:"Potenzia le magie della natura",icon:"🦴",img:"img/treasures/al013.png"},
    {id:"al014",name:"Corno del Centauro",rarity:3,value:95,desc:"Strumento capace di incantare le bestie",icon:"🦴",img:"img/treasures/al014.png"},
    {id:"al015",name:"Gemma della Foresta",rarity:3,value:120,desc:"Pietra verde che pulsa di vita silvana",icon:"🦴",img:"img/treasures/al015.png"},
    {id:"al016",name:"Cuore del Treant",rarity:4,value:250,desc:"Palpita ancora, fonte di energia arcana",icon:"🦴",img:"img/treasures/al016.png"},
    {id:"al017",name:"Corona di Spine",rarity:4,value:280,desc:"Corona vegetale che amplifica le magie",icon:"🦴",img:"img/treasures/al017.png"},
    {id:"al018",name:"Sigillo della Strega",rarity:4,value:320,desc:"Frammento di potere della Regina delle Streghe",icon:"🦴",img:"img/treasures/al018.png"},
    {id:"al019",name:"Essenza del Bosco",rarity:4,value:300,desc:"Distillato di secoli di magia silvana",icon:"🦴",img:"img/treasures/al019.png"},
    {id:"al020",name:"Elmo del Cacciatore",rarity:4,value:350,desc:"Protegge la mente dagli spiriti",icon:"🦴",img:"img/treasures/al020.png"},
    {id:"al021",name:"Lacrime della Dryade",rarity:5,value:600,desc:"Guariscono qualsiasi ferita",icon:"🦴",img:"img/treasures/al021.png"},
    {id:"al022",name:"Ascia della Caccia",rarity:5,value:750,desc:"Colpisce sempre il bersaglio",icon:"🦴",img:"img/treasures/al022.png"},
    {id:"al023",name:"Mantello del Bosco",rarity:5,value:700,desc:"Rende invisibili tra gli alberi",icon:"🦴",img:"img/treasures/al023.png"},
    {id:"al024",name:"Tomo delle Erbe Proibite",rarity:5,value:650,desc:"Ricette alchemiche dimenticate",icon:"🦴",img:"img/treasures/al024.png"},
    {id:"al025",name:"Seme del Mondo",rarity:5,value:800,desc:"Fa crescere qualsiasi pianta istantaneamente",icon:"🦴",img:"img/treasures/al025.png"},
    {id:"al026",name:"Coltello del Bandito",rarity:1,value:15,desc:"Lama trovata su un brigante caduto",icon:"🦴",img:"img/treasures/al026.png"},
    {id:"al027",name:"Benda di Erbe",rarity:1,value:7,desc:"Benda medicata con erbe del bosco",icon:"🦴",img:"img/treasures/al027.png"},
    {id:"al028",name:"Pozione di Vitalismo",rarity:2,value:50,desc:"Recupera una piccola quantità di salute",icon:"🦴",img:"img/treasures/al028.png"},
    {id:"al029",name:"Artigli del Grifone",rarity:3,value:130,desc:"Graffiano l'armatura come fosse carta",icon:"🦴",img:"img/treasures/al029.png"},
    {id:"al030",name:"Reliquia del Bosco Antico",rarity:4,value:400,desc:"Oggetto di culto di tribù silvane estinte",icon:"🦴",img:"img/treasures/al030.png"},
  ],
  miniere: [
    {id:"al031",name:"Polvere di Carbone",rarity:1,value:4,desc:"Utilizzabile come combustibile o pigmento",icon:"🦴",img:"img/treasures/al031.png"},
    {id:"al032",name:"Frammento di Quarzo",rarity:1,value:10,desc:"Cristallo comune con lievi proprietà magiche",icon:"🦴",img:"img/treasures/al032.png"},
    {id:"al033",name:"Vena di Rame",rarity:1,value:8,desc:"Minerale di base per l'artigianato",icon:"🦴",img:"img/treasures/al033.png"},
    {id:"al034",name:"Fungo del Tunnel",rarity:1,value:6,desc:"Illumina i cunicoli bui, non commestibile",icon:"🦴",img:"img/treasures/al034.png"},
    {id:"al035",name:"Osso del Minatore",rarity:1,value:5,desc:"Resti di un minatore sepolto da un crollo",icon:"🦴",img:"img/treasures/al035.png"},
    {id:"al036",name:"Pepita d'Argento",rarity:2,value:45,desc:"Metallo prezioso da purificare",icon:"🦴",img:"img/treasures/al036.png"},
    {id:"al037",name:"Cristallo Sonoro",rarity:2,value:55,desc:"Risuona a frequenze che spezzano la roccia",icon:"🦴",img:"img/treasures/al037.png"},
    {id:"al038",name:"Goccia di Lava Solidificata",rarity:2,value:40,desc:"Mantiene il calore per ore",icon:"🦴",img:"img/treasures/al038.png"},
    {id:"al039",name:"Corazza del Verme",rarity:2,value:60,desc:"Esoscheletro resistente delle creature del sottosuolo",icon:"🦴",img:"img/treasures/al039.png"},
    {id:"al040",name:"Smeraldo Grezzo",rarity:2,value:70,desc:"Gemma verde con impurità di rame",icon:"🦴",img:"img/treasures/al040.png"},
    {id:"al041",name:"Frammento di Golem",rarity:3,value:100,desc:"Pezzo di un costrutto meccanico avanzato",icon:"🦴",img:"img/treasures/al041.png"},
    {id:"al042",name:"Vena di Mithril",rarity:3,value:150,desc:"Metallo leggero e resistente, rarissimo",icon:"🦴",img:"img/treasures/al042.png"},
    {id:"al043",name:"Occhio del Basilisco",rarity:3,value:140,desc:"Ancora capace di pietrificare se guardato",icon:"🦴",img:"img/treasures/al043.png"},
    {id:"al044",name:"Cristallo di Fuoco",rarity:3,value:130,desc:"Contiene fiamme intrappolate da secoli",icon:"🦴",img:"img/treasures/al044.png"},
    {id:"al045",name:"Lastra Runata",rarity:3,value:160,desc:"Frammento di muro con incisioni magiche",icon:"🦴",img:"img/treasures/al045.png"},
    {id:"al046",name:"Nucleo del Golem",rarity:4,value:360,desc:"Fonte di energia di un antico costrutto",icon:"🦴",img:"img/treasures/al046.png"},
    {id:"al047",name:"Diamante Oscuro",rarity:4,value:420,desc:"Gemma nera che assorbe la luce",icon:"🦴",img:"img/treasures/al047.png"},
    {id:"al048",name:"Armatura del Nano",rarity:4,value:450,desc:"Forgiata con tecniche perdute",icon:"🦴",img:"img/treasures/al048.png"},
    {id:"al049",name:"Chiave delle Profondità",rarity:4,value:380,desc:"Apre porte sigillate da millenni",icon:"🦴",img:"img/treasures/al049.png"},
    {id:"al050",name:"Martello del Forgiatore",rarity:4,value:410,desc:"Plasma il metallo come fosse cera",icon:"🦴",img:"img/treasures/al050.png"},
    {id:"al051",name:"Vena di Adamantio",rarity:5,value:900,desc:"Il metallo più duro conosciuto",icon:"🦴",img:"img/treasures/al051.png"},
    {id:"al052",name:"Anello del Re Nano",rarity:5,value:850,desc:"Comanda qualsiasi costrutto nelle miniere",icon:"🦴",img:"img/treasures/al052.png"},
    {id:"al053",name:"Tomo della Forgiatura",rarity:5,value:780,desc:"Segreti dimenticati della metallurgia arcana",icon:"🦴",img:"img/treasures/al053.png"},
    {id:"al054",name:"Cuore di Cristallo",rarity:5,value:950,desc:"Non si può spezzare, pulsa di energia",icon:"🦴",img:"img/treasures/al054.png"},
    {id:"al055",name:"Mithril Puro",rarity:5,value:1000,desc:"Una pepita pura, vale una fortuna",icon:"🦴",img:"img/treasures/al055.png"},
    {id:"al056",name:"Piccone del Minatore",rarity:1,value:12,desc:"Strumento trovato su un esploratore caduto",icon:"🦴",img:"img/treasures/al056.png"},
    {id:"al057",name:"Fiala di Acido",rarity:2,value:65,desc:"Scioglie le rocce più dure",icon:"🦴",img:"img/treasures/al057.png"},
    {id:"al058",name:"Rubino di Magma",rarity:3,value:170,desc:"Rubino formato da lava compressa",icon:"🦴",img:"img/treasures/al058.png"},
    {id:"al059",name:"Maschera dello Spettro",rarity:4,value:500,desc:"Protegge dalle maledizioni degli spiriti",icon:"🦴",img:"img/treasures/al059.png"},
    {id:"al060",name:"Squama del Drago di Pietra",rarity:5,value:1100,desc:"Frammento del drago delle caverne, indistruttibile",icon:"🦴",img:"img/treasures/al060.png"},
  ],
  isole: [
    {id:"al061",name:"Conchiglia Rara",rarity:1,value:10,desc:"Conchiglia con spirali dorate",icon:"🦴",img:"img/treasures/al061.png"},
    {id:"al062",name:"Alga Marina",rarity:1,value:8,desc:"Proprietà curative se bollita",icon:"🦴",img:"img/treasures/al062.png"},
    {id:"al063",name:"Perla Grigia",rarity:1,value:20,desc:"Perla di mare di valore moderato",icon:"🦴",img:"img/treasures/al063.png"},
    {id:"al064",name:"Dente di Squalo",rarity:1,value:15,desc:"Ottimo come pugnale improvvisato",icon:"🦴",img:"img/treasures/al064.png"},
    {id:"al065",name:"Cassa del Naufrago",rarity:1,value:30,desc:"Contenuto misto di beni deteriorati",icon:"🦴",img:"img/treasures/al065.png"},
    {id:"al066",name:"Inchiostro di Polpo",rarity:2,value:75,desc:"Usato per scrivere pergamene di magia",icon:"🦴",img:"img/treasures/al066.png"},
    {id:"al067",name:"Scaglia di Sirena",rarity:2,value:90,desc:"Iridescente, fortemente magica",icon:"🦴",img:"img/treasures/al067.png"},
    {id:"al068",name:"Corallo Sanguigno",rarity:2,value:85,desc:"Rosso vivo, ingrediente alchemico pregiato",icon:"🦴",img:"img/treasures/al068.png"},
    {id:"al069",name:"Bussola del Fantasma",rarity:2,value:100,desc:"Indica sempre la nave fantasma più vicina",icon:"🦴",img:"img/treasures/al069.png"},
    {id:"al070",name:"Moneta del Pirata",rarity:2,value:80,desc:"Valuta di un antico impero marittimo",icon:"🦴",img:"img/treasures/al070.png"},
    {id:"al071",name:"Tridente del Tritone",rarity:3,value:180,desc:"Forgiato con coralli abissali",icon:"🦴",img:"img/treasures/al071.png"},
    {id:"al072",name:"Essenza Marina",rarity:3,value:200,desc:"Bottiglia con l'essenza dell'oceano",icon:"🦴",img:"img/treasures/al072.png"},
    {id:"al073",name:"Mappa del Relitto",rarity:3,value:220,desc:"Indica la posizione di un relitto carico d'oro",icon:"🦴",img:"img/treasures/al073.png"},
    {id:"al074",name:"Squama del Drago di Mare",rarity:3,value:240,desc:"Impenetrabile, leggera come una piuma",icon:"🦴",img:"img/treasures/al074.png"},
    {id:"al075",name:"Corno del Leviatano",rarity:3,value:260,desc:"Produce un suono udibile per miglia",icon:"🦴",img:"img/treasures/al075.png"},
    {id:"al076",name:"Armatura del Corsaro",rarity:4,value:550,desc:"Rende il portatore semi-incorporeo",icon:"🦴",img:"img/treasures/al076.png"},
    {id:"al077",name:"Spada della Tempesta",rarity:4,value:600,desc:"Colpisce con la forza di un fulmine",icon:"🦴",img:"img/treasures/al077.png"},
    {id:"al078",name:"Occhio dell'Abisso",rarity:4,value:580,desc:"Sfera che mostra il fondo del mare",icon:"🦴",img:"img/treasures/al078.png"},
    {id:"al079",name:"Corona del Re del Mare",rarity:4,value:650,desc:"Comanda le creature marine minori",icon:"🦴",img:"img/treasures/al079.png"},
    {id:"al080",name:"Remo Incantato",rarity:4,value:520,desc:"Naviga da solo verso la destinazione",icon:"🦴",img:"img/treasures/al080.png"},
    {id:"al081",name:"Perla del Leviatano",rarity:5,value:1200,desc:"Grande come un pugno, valore inestimabile",icon:"🦴",img:"img/treasures/al081.png"},
    {id:"al082",name:"Tridente del Re del Mare",rarity:5,value:1400,desc:"Comanda le tempeste e i marosi",icon:"🦴",img:"img/treasures/al082.png"},
    {id:"al083",name:"Velo della Sirena Antica",rarity:5,value:1300,desc:"Chi lo indossa può respirare sott'acqua",icon:"🦴",img:"img/treasures/al083.png"},
    {id:"al084",name:"Reliquia del Tempio Sommerso",rarity:5,value:1100,desc:"Idolo di un culto pre-umano",icon:"🦴",img:"img/treasures/al084.png"},
    {id:"al085",name:"Ancora della Nave Fantasma",rarity:5,value:1500,desc:"Fissa qualsiasi imbarcazione immobile",icon:"🦴",img:"img/treasures/al085.png"},
    {id:"al086",name:"Borsa del Marinaio",rarity:1,value:18,desc:"Attrezzi da navigazione di scarso valore",icon:"🦴",img:"img/treasures/al086.png"},
    {id:"al087",name:"Pozione del Mare",rarity:2,value:95,desc:"Dissetante anche in mezzo all'oceano",icon:"🦴",img:"img/treasures/al087.png"},
    {id:"al088",name:"Frammento del Colosso",rarity:3,value:280,desc:"Roccia di corallo dura come il granito",icon:"🦴",img:"img/treasures/al088.png"},
    {id:"al089",name:"Sigillo dell'Ammiraglio",rarity:4,value:700,desc:"Apre porte di porti e fortezze costiere",icon:"🦴",img:"img/treasures/al089.png"},
    {id:"al090",name:"Cristallo dell'Oceano",rarity:5,value:1600,desc:"Contiene l'essenza stessa del mare",icon:"🦴",img:"img/treasures/al090.png"},
  ],
  montagne: [
    {id:"al091",name:"Piuma di Roc",rarity:1,value:25,desc:"Grande come una lancia, leggerissima",icon:"🦴",img:"img/treasures/al091.png"},
    {id:"al092",name:"Neve Eterna",rarity:1,value:15,desc:"Non si scioglie mai, ricercata dagli alchimisti",icon:"🦴",img:"img/treasures/al092.png"},
    {id:"al093",name:"Cristallo di Ghiaccio",rarity:1,value:20,desc:"Ghiaccio di vetta che non si scioglie",icon:"🦴",img:"img/treasures/al093.png"},
    {id:"al094",name:"Corno dello Yeti",rarity:1,value:30,desc:"Strumento per spaventare i predatori",icon:"🦴",img:"img/treasures/al094.png"},
    {id:"al095",name:"Lichene della Vetta",rarity:1,value:12,desc:"Lichene raro con proprietà allucinogene",icon:"🦴",img:"img/treasures/al095.png"},
    {id:"al096",name:"Artiglio di Grifone",rarity:2,value:110,desc:"Afferra con forza sovrumana",icon:"🦴",img:"img/treasures/al096.png"},
    {id:"al097",name:"Cristallo della Tempesta",rarity:2,value:130,desc:"Pulsa con elettricità statica",icon:"🦴",img:"img/treasures/al097.png"},
    {id:"al098",name:"Sangue di Gigante",rarity:2,value:120,desc:"Potenzia temporaneamente la forza",icon:"🦴",img:"img/treasures/al098.png"},
    {id:"al099",name:"Pietra del Vento",rarity:2,value:140,desc:"Chi la porta corre più veloce del vento",icon:"🦴",img:"img/treasures/al099.png"},
    {id:"al100",name:"Occhio del Ciclope",rarity:2,value:150,desc:"Vede nel buio e attraverso i muri",icon:"🦴",img:"img/treasures/al100.png"},
    {id:"al101",name:"Squama della Wyvern",rarity:3,value:300,desc:"Brucia al tatto ma non si consuma",icon:"🦴",img:"img/treasures/al101.png"},
    {id:"al102",name:"Frammento di Fulmine",rarity:3,value:320,desc:"Assorbe e rilascia scariche elettriche",icon:"🦴",img:"img/treasures/al102.png"},
    {id:"al103",name:"Dente del Grifone",rarity:3,value:280,desc:"Taglia il ferro come fosse carta",icon:"🦴",img:"img/treasures/al103.png"},
    {id:"al104",name:"Testa del Gargoyle",rarity:3,value:350,desc:"Ancora capace di pietrificare con lo sguardo",icon:"🦴",img:"img/treasures/al104.png"},
    {id:"al105",name:"Reliquia del Gigante",rarity:3,value:400,desc:"Amuleto delle civiltà dei giganti",icon:"🦴",img:"img/treasures/al105.png"},
    {id:"al106",name:"Armatura del Capitano Gigante",rarity:4,value:750,desc:"Taglia di gigante, protegge da tutto",icon:"🦴",img:"img/treasures/al106.png"},
    {id:"al107",name:"Uovo del Drago della Neve",rarity:4,value:800,desc:"Preziosissimo, potrebbe schiudersi",icon:"🦴",img:"img/treasures/al107.png"},
    {id:"al108",name:"Spada del Guardiano",rarity:4,value:820,desc:"Taglia gli incantesimi come il ferro",icon:"🦴",img:"img/treasures/al108.png"},
    {id:"al109",name:"Corona del Re dei Giganti",rarity:4,value:900,desc:"Chi la porta guida i giganti minori",icon:"🦴",img:"img/treasures/al109.png"},
    {id:"al110",name:"Tomo della Sfinge",rarity:4,value:860,desc:"Risponde a qualsiasi domanda una sola volta",icon:"🦴",img:"img/treasures/al110.png"},
    {id:"al111",name:"Piuma del Roc Antico",rarity:5,value:1700,desc:"Volare senza peso, invisibile di notte",icon:"🦴",img:"img/treasures/al111.png"},
    {id:"al112",name:"Martello del Gigante di Fuoco",rarity:5,value:2000,desc:"Forgia l'acciaio senza fuoco",icon:"🦴",img:"img/treasures/al112.png"},
    {id:"al113",name:"Squama del Drago Antico",rarity:5,value:1800,desc:"Fredda come la morte, indistruttibile",icon:"🦴",img:"img/treasures/al113.png"},
    {id:"al114",name:"Cristallo Eterno della Vetta",rarity:5,value:1900,desc:"Contiene una magia elementale primordiale",icon:"🦴",img:"img/treasures/al114.png"},
    {id:"al115",name:"Occhio della Wyvern",rarity:5,value:2200,desc:"Vede i punti deboli di qualsiasi nemico",icon:"🦴",img:"img/treasures/al115.png"},
    {id:"al116",name:"Mantello del Vento del Nord",rarity:1,value:35,desc:"Ripara dal freddo anche a temperature estreme",icon:"🦴",img:"img/treasures/al116.png"},
    {id:"al117",name:"Pozione del Gigante",rarity:2,value:160,desc:"Aumenta la statura di un metro per un'ora",icon:"🦴",img:"img/treasures/al117.png"},
    {id:"al118",name:"Dente della Banshee",rarity:3,value:420,desc:"Il suo suono scatena piccole valanghe",icon:"🦴",img:"img/treasures/al118.png"},
    {id:"al119",name:"Anello del Signore dei Grifoni",rarity:4,value:950,desc:"I grifoni minori ti ubbidiscono",icon:"🦴",img:"img/treasures/al119.png"},
    {id:"al120",name:"Cuore del Titan di Pietra",rarity:5,value:2500,desc:"Fonte di potere primordiale",icon:"🦴",img:"img/treasures/al120.png"},
  ],
  deserto: [
    {id:"al121",name:"Sabbia d'Oro",rarity:1,value:30,desc:"Granelli d'oro puro mescolati alla sabbia",icon:"🦴",img:"img/treasures/al121.png"},
    {id:"al122",name:"Frammento di Sarcofago",rarity:1,value:25,desc:"Pietra antica con geroglifici",icon:"🦴",img:"img/treasures/al122.png"},
    {id:"al123",name:"Benda Sacra",rarity:1,value:20,desc:"Impregnata di oli rituali",icon:"🦴",img:"img/treasures/al123.png"},
    {id:"al124",name:"Vaso Funerario",rarity:1,value:45,desc:"Urna che contiene organi mummificati",icon:"🦴",img:"img/treasures/al124.png"},
    {id:"al125",name:"Papiro Antico",rarity:1,value:35,desc:"Pergamena con scritture misteriose",icon:"🦴",img:"img/treasures/al125.png"},
    {id:"al126",name:"Amuleto dello Scarabeo",rarity:2,value:170,desc:"Respinge i non-morti minori",icon:"🦴",img:"img/treasures/al126.png"},
    {id:"al127",name:"Sabbia del Miraggio",rarity:2,value:180,desc:"Crea illusioni visive se dispersa",icon:"🦴",img:"img/treasures/al127.png"},
    {id:"al128",name:"Scintilla del Djinn",rarity:2,value:200,desc:"Una piccola scintilla di potere del genio",icon:"🦴",img:"img/treasures/al128.png"},
    {id:"al129",name:"Moneta del Faraone",rarity:2,value:220,desc:"Oro di un regno dimenticato",icon:"🦴",img:"img/treasures/al129.png"},
    {id:"al130",name:"Veleno del Serpente",rarity:2,value:190,desc:"Paralizza il bersaglio per ore",icon:"🦴",img:"img/treasures/al130.png"},
    {id:"al131",name:"Pietra Lunare",rarity:3,value:480,desc:"Brilla di notte, fonte di magia lunare",icon:"🦴",img:"img/treasures/al131.png"},
    {id:"al132",name:"Occhio della Sfinge",rarity:3,value:520,desc:"Vede attraverso illusioni e bugie",icon:"🦴",img:"img/treasures/al132.png"},
    {id:"al133",name:"Cristallo del Djinn",rarity:3,value:560,desc:"Frammento di un genio cristallizzato",icon:"🦴",img:"img/treasures/al133.png"},
    {id:"al134",name:"Maschera del Sacerdote",rarity:3,value:600,desc:"Maschera funeraria d'oro massiccio",icon:"🦴",img:"img/treasures/al134.png"},
    {id:"al135",name:"Sabbia del Tempo",rarity:3,value:650,desc:"Chi la lancia invecchia istantaneamente",icon:"🦴",img:"img/treasures/al135.png"},
    {id:"al136",name:"Scettro del Faraone",rarity:4,value:1100,desc:"Comanda le mummie entro un miglio",icon:"🦴",img:"img/treasures/al136.png"},
    {id:"al137",name:"Bottiglia del Djinn",rarity:4,value:1200,desc:"Contiene ancora residui di potere del genio",icon:"🦴",img:"img/treasures/al137.png"},
    {id:"al138",name:"Armatura del Colosso",rarity:4,value:1300,desc:"Frammenti dell'armatura del guardiano",icon:"🦴",img:"img/treasures/al138.png"},
    {id:"al139",name:"Testa del Naga",rarity:4,value:1150,desc:"Maschera sacra, protegge dai veleni",icon:"🦴",img:"img/treasures/al139.png"},
    {id:"al140",name:"Cuore dello Scarabeo",rarity:4,value:1250,desc:"Pompa che non smette mai di battere",icon:"🦴",img:"img/treasures/al140.png"},
    {id:"al141",name:"Corona del Faraone",rarity:5,value:3000,desc:"Comanda tutti i non-morti del deserto",icon:"🦴",img:"img/treasures/al141.png"},
    {id:"al142",name:"Spada della Dea della Guerra",rarity:5,value:3500,desc:"L'arma forgiata per la guerra divina",icon:"🦴",img:"img/treasures/al142.png"},
    {id:"al143",name:"Bottiglia del Djinn Supremo",rarity:5,value:3200,desc:"Intrappolalo e ottieni fuoco illimitato",icon:"🦴",img:"img/treasures/al143.png"},
    {id:"al144",name:"Occhio del Sole",rarity:5,value:4000,desc:"Il gioiello più sacro del deserto",icon:"🦴",img:"img/treasures/al144.png"},
    {id:"al145",name:"Velo del Guardiano",rarity:5,value:3800,desc:"Permette di camminare tra vivi e morti",icon:"🦴",img:"img/treasures/al145.png"},
    {id:"al146",name:"Veleno dello Scorpione",rarity:1,value:40,desc:"Letale, usato per avvelenare le lame",icon:"🦴",img:"img/treasures/al146.png"},
    {id:"al147",name:"Gemma del Deserto",rarity:2,value:240,desc:"Pietra levigata dall'abrasione della sabbia",icon:"🦴",img:"img/treasures/al147.png"},
    {id:"al148",name:"Occhio del Drago del Deserto",rarity:3,value:700,desc:"Trova l'acqua anche nel deserto più arido",icon:"🦴",img:"img/treasures/al148.png"},
    {id:"al149",name:"Pergamena della Maledizione",rarity:4,value:1400,desc:"Maledice chiunque la legga",icon:"🦴",img:"img/treasures/al149.png"},
    {id:"al150",name:"Sarcofago Portatile",rarity:5,value:4500,desc:"Preserva qualsiasi corpo indefinitamente",icon:"🦴",img:"img/treasures/al150.png"},
  ],
  oltretomba: [
    {id:"al151",name:"Ossidiana Spettrale",rarity:1,value:50,desc:"Pietra dell'aldilà, fredda come il vuoto",icon:"🦴",img:"img/treasures/al151.png"},
    {id:"al152",name:"Moneta di Caronte",rarity:1,value:60,desc:"Valuta del guardiano dei morti",icon:"🦴",img:"img/treasures/al152.png"},
    {id:"al153",name:"Cenere del Condannato",rarity:1,value:40,desc:"Ceneri di chi è bruciato nell'abisso",icon:"🦴",img:"img/treasures/al153.png"},
    {id:"al154",name:"Roccia dell'Ade",rarity:1,value:55,desc:"Frammento del reame dei morti",icon:"🦴",img:"img/treasures/al154.png"},
    {id:"al155",name:"Lacrime di Cristallo",rarity:1,value:45,desc:"Dolore puro condensato in pietra",icon:"🦴",img:"img/treasures/al155.png"},
    {id:"al156",name:"Filo della Parca",rarity:2,value:280,desc:"Tesse destini, non si può tagliare",icon:"🦴",img:"img/treasures/al156.png"},
    {id:"al157",name:"Essenza di Fantasma",rarity:2,value:300,desc:"Versata su un oggetto, lo infesta",icon:"🦴",img:"img/treasures/al157.png"},
    {id:"al158",name:"Veleno della Banshee",rarity:2,value:320,desc:"Causa visioni dell'aldilà",icon:"🦴",img:"img/treasures/al158.png"},
    {id:"al159",name:"Artiglio del Cane Infernale",rarity:2,value:350,desc:"Brucia ancora dopo la morte dell'animale",icon:"🦴",img:"img/treasures/al159.png"},
    {id:"al160",name:"Cuoio del Demone",rarity:2,value:370,desc:"Resistente come l'acciaio, flessibile come la seta",icon:"🦴",img:"img/treasures/al160.png"},
    {id:"al161",name:"Squama del Drago Non-Morto",rarity:3,value:800,desc:"Riluce di un bagliore spettrale",icon:"🦴",img:"img/treasures/al161.png"},
    {id:"al162",name:"Anima Prigioniera",rarity:3,value:900,desc:"Cristallo con un'anima intrappolata dentro",icon:"🦴",img:"img/treasures/al162.png"},
    {id:"al163",name:"Testa del Cavaliere",rarity:3,value:1000,desc:"Vede ancora, profetizza la morte",icon:"🦴",img:"img/treasures/al163.png"},
    {id:"al164",name:"Reliquia del Cavaliere",rarity:3,value:1100,desc:"Frammento di armatura benedetta da Morte",icon:"🦴",img:"img/treasures/al164.png"},
    {id:"al165",name:"Libro delle Anime",rarity:3,value:1200,desc:"Contiene i nomi di migliaia di condannati",icon:"🦴",img:"img/treasures/al165.png"},
    {id:"al166",name:"Bastone del Lich",rarity:4,value:2000,desc:"Comanda i non-morti nelle vicinanze",icon:"🦴",img:"img/treasures/al166.png"},
    {id:"al167",name:"Armatura del Cavaliere",rarity:4,value:2200,desc:"Indistruttibile, pesa il doppio dell'acciaio",icon:"🦴",img:"img/treasures/al167.png"},
    {id:"al168",name:"Sigillo del Principe Demone",rarity:4,value:2400,desc:"Marchio di un nobile dell'inferno",icon:"🦴",img:"img/treasures/al168.png"},
    {id:"al169",name:"Occhio del Re dei Morti",rarity:4,value:2600,desc:"Vede tutte le anime nei dintorni",icon:"🦴",img:"img/treasures/al169.png"},
    {id:"al170",name:"Cuore del Colosso",rarity:4,value:2800,desc:"Motore di migliaia di anime schiavizzate",icon:"🦴",img:"img/treasures/al170.png"},
    {id:"al171",name:"Corona della Morte",rarity:5,value:6000,desc:"Chi la porta è immune alla morte temporaneamente",icon:"🦴",img:"img/treasures/al171.png"},
    {id:"al172",name:"Spada del Divoratore",rarity:5,value:7000,desc:"Distrugge completamente l'anima del colpito",icon:"🦴",img:"img/treasures/al172.png"},
    {id:"al173",name:"Tomo dell'Immortalità",rarity:5,value:6500,desc:"Contiene il segreto della vera immortalità",icon:"🦴",img:"img/treasures/al173.png"},
    {id:"al174",name:"Chiave dell'Oltretomba",rarity:5,value:8000,desc:"Apre e chiude i cancelli dell'aldilà",icon:"🦴",img:"img/treasures/al174.png"},
    {id:"al175",name:"Essenza del Divino",rarity:5,value:10000,desc:"Un frammento di potere divino corrotto",icon:"🦴",img:"img/treasures/al175.png"},
    {id:"al176",name:"Lacrime del Signore",rarity:1,value:65,desc:"Cristalli di tristezza cosmica",icon:"🦴",img:"img/treasures/al176.png"},
    {id:"al177",name:"Pergamena della Resurrezione",rarity:2,value:400,desc:"Riporta in vita per un breve periodo",icon:"🦴",img:"img/treasures/al177.png"},
    {id:"al178",name:"Osso del Demone Antico",rarity:3,value:1300,desc:"Materiale per costruzioni infernali",icon:"🦴",img:"img/treasures/al178.png"},
    {id:"al179",name:"Anello dell'Araldo",rarity:4,value:3200,desc:"Comunica con qualsiasi anima ovunque",icon:"🦴",img:"img/treasures/al179.png"},
    {id:"al180",name:"Reliquia Primordiale",rarity:5,value:15000,desc:"Esisteva prima del mondo, vale più di un regno",icon:"🦴",img:"img/treasures/al180.png"},
  ],
};
/* ══════════════════════════════════════════════════════════
 AREA_QUESTS — Missioni permanenti per area (non settimanali)
 Completare tutte le missioni di un'area sblocca la successiva
══════════════════════════════════════════════════════════ */
export const AREA_QUESTS = {

  foresta: [
    {id:"f01", n:1,  title:"Forziere Silvano",              type:"denari_area",   target:7000,  desc:'Accumula 7000 <span class="mk-coin"></span> da bottini della Foresta'},
    {id:"f02", n:2,  title:"Tributo della Radura Antica",  type:"denari_area",   target:14000, desc:'Accumula 14000 <span class="mk-coin"></span> da bottini della Foresta'},
    {id:"f03", n:3,  title:"Bestiario della Foresta",       type:"bestiary_area", target:30,    desc:"Sconfiggi almeno una volta tutte le 30 creature della Foresta"},
    {id:"f04", n:4,  title:"Segreti della Radura",          type:"loot_area",     target:120,   desc:"Trova 120 tesori o bottini nella Foresta Crepuscolare"},
    {id:"f05", n:5,  title:"Archeologo dei Boschi Sacri",   type:"loot_area",     target:180,   desc:"Trova 180 tesori o bottini nella Foresta Crepuscolare"},
    {id:"f06", n:6,  title:"Disinfestazione delle Fronde",  type:"kills_name",    target:18,    enemy:"Ragno Cacciatore",     desc:"Sconfiggi 18 Ragni Cacciatori"},
    {id:"f07", n:7,  title:"Branchi delle Ombre",           type:"kills_name",    target:20,    enemy:"Lupo Grigio",          desc:"Sconfiggi 20 Lupi Grigi"},
    {id:"f08", n:8,  title:"Invasione dei Cinghiali",       type:"kills_name",    target:16,    enemy:"Cinghiale Selvatico",  desc:"Abbatti 16 Cinghiali Selvatici"},
    {id:"f09", n:9,  title:"Accampamenti di Goblin",        type:"kills_name",    target:18,    enemy:"Goblin Frugatore",     desc:"Sconfiggi 18 Goblin Frugatori"},
    {id:"f10", n:10, title:"Sentieri Sicuri",               type:"kills_name",    target:15,    enemy:"Bandito Disperato",    desc:"Sconfiggi 15 Banditi Disperati"},
    {id:"f11", n:11, title:"Echi nel Sottobosco",           type:"kills_name",    target:14,    enemy:"Spirito del Muschio",  desc:"Sconfiggi 14 Spiriti del Muschio"},
    {id:"f12", n:12, title:"Cacciatori dei Boschi",         type:"kills_name",    target:12,    enemy:"Cacciatore Rinnegato", desc:"Sconfiggi 12 Cacciatori Rinnegati"},
    {id:"f13", n:13, title:"Pattuglie Rinnegate",           type:"kills_name",    target:12,    enemy:"Guardia Rinnegata",    desc:"Sconfiggi 12 Guardie Rinnegate"},
    {id:"f14", n:14, title:"Il Risveglio dei Troll",        type:"kills_name",    target:4,     enemy:"Troll del Bosco",      desc:"Uccidi 4 Troll del Bosco"},
    {id:"f15", n:15, title:"La Furia delle Zanne",          type:"kills_name",    target:3,     enemy:"Mannaro Alfa",         desc:"Sconfiggi 3 Mannari Alfa"},
    {id:"f16", n:16, title:"Cavalieri Selvaggi",            type:"kills_name",    target:3,     enemy:"Centauro Selvaggio",   desc:"Sconfiggi 3 Centauri Selvaggi"},
    {id:"f17", n:17, title:"Il Rango dei Fuorilegge",       type:"kills_name",    target:3,     enemy:"Capitano Bandito",     desc:"Uccidi 3 Capitani Banditi"},
    {id:"f18", n:18, title:"Stregoneria Silvana",           type:"kills_name",    target:3,     enemy:"Strega del Bosco",     desc:"Sconfiggi 3 Streghe del Bosco"},
    {id:"f19", n:19, title:"La Leggenda Notturna",          type:"kills_name",    target:2,     enemy:"Caccia Selvaggia",     desc:"Sconfiggi 2 volte la Caccia Selvaggia"},
    {id:"f20", n:20, title:"La Caduta della Matriarca",     type:"kills_name",    target:1,     enemy:"Regina delle Streghe", desc:"Uccidi la Regina delle Streghe", sblocca:"miniere"},
  ],

  miniere: [
    {id:"m01", n:1,  title:"Cassa dei Nani",                type:"denari_area",   target:16000, desc:'Accumula 16000 <span class="mk-coin"></span> da bottini delle Miniere Sepolte'},
    {id:"m02", n:2,  title:"Forziere d'Oro Sotterraneo",    type:"denari_area",   target:30000, desc:'Accumula 30000 <span class="mk-coin"></span> da bottini delle Miniere Sepolte'},
    {id:"m03", n:3,  title:"Bestiario delle Profondità",    type:"bestiary_area", target:30,    desc:"Sconfiggi almeno una volta tutte le 30 creature delle Miniere"},
    {id:"m04", n:4,  title:"Rupi Ricche di Gemme",          type:"loot_area",     target:120,   desc:"Trova 120 tesori o minerali nelle Miniere Sepolte"},
    {id:"m05", n:5,  title:"Patrimonio delle Profondità",  type:"loot_area",     target:180,   desc:"Trova 180 tesori o minerali nelle Miniere Sepolte"},
    {id:"m06", n:6,  title:"Pulizia delle Gallerie",        type:"kills_name",    target:20,    enemy:"Ratto delle Miniere",     desc:"Sconfiggi 20 Ratti delle Miniere"},
    {id:"m07", n:7,  title:"Scavatori Sotterranei",         type:"kills_name",    target:18,    enemy:"Talpa Spinata",           desc:"Sconfiggi 18 Talpe Spinate"},
    {id:"m08", n:8,  title:"Silenzio ai Sepolti",           type:"kills_name",    target:16,    enemy:"Minatore Non-Morto",      desc:"Sconfiggi 16 Minatori Non-Morti"},
    {id:"m09", n:9,  title:"Voli nelle Tenebre",            type:"kills_name",    target:16,    enemy:"Pipistrello Gigante",     desc:"Sconfiggi 16 Pipistrelli Giganti"},
    {id:"m10", n:10, title:"Aracnidi del Buio",             type:"kills_name",    target:14,    enemy:"Ragno Minerario",         desc:"Sconfiggi 14 Ragni Minerari"},
    {id:"m11", n:11, title:"Lame Rinnegate",                type:"kills_name",    target:14,    enemy:"Nano Rinnegato",          desc:"Sconfiggi 14 Nani Rinnegati"},
    {id:"m12", n:12, title:"Guardie Sotterranee",           type:"kills_name",    target:12,    enemy:"Guardia Amazzone",         desc:"Sconfiggi 12 Guardie Amazzoni"},
    {id:"m13", n:13, title:"Incursori Orchi",               type:"kills_name",    target:12,    enemy:"Orco d'Assalto",          desc:"Sconfiggi 12 Orchi d'Assalto"},
    {id:"m14", n:14, title:"Masse di Pietra Vivente",       type:"kills_name",    target:4,     enemy:"Golem di Carbone",        desc:"Abbatti 4 Golem di Carbone"},
    {id:"m15", n:15, title:"Lo Sguardo Pietrificante",      type:"kills_name",    target:3,     enemy:"Basilisco",               desc:"Sconfiggi 3 Basilischi"},
    {id:"m16", n:16, title:"Creature delle Fumarole",       type:"kills_name",    target:3,     enemy:"Salamandra di Lava",      desc:"Sconfiggi 3 Salamandre di Lava"},
    {id:"m17", n:17, title:"Il Piccolo Tiranno",            type:"kills_name",    target:2,     enemy:"Giovane Drago di Pietra", desc:"Sconfiggi 2 Giovani Draghi di Pietra"},
    {id:"m18", n:18, title:"Sentinelle Antiche",            type:"kills_name",    target:2,     enemy:"Colosso di Guardia",      desc:"Sconfiggi 2 Colossi di Guardia"},
    {id:"m19", n:19, title:"Il Trono Roccioso",             type:"kills_name",    target:2,     enemy:"Re Nanico delle Miniere", desc:"Sconfiggi 2 volte il Re Nanico delle Miniere"},
    {id:"m20", n:20, title:"Il Signore del Baratro",        type:"kills_name",    target:1,     enemy:"Drago delle Profondità",  desc:"Abbatti il Drago delle Profondità", sblocca:"isole"},
  ],

  isole: [
    {id:"i01", n:1,  title:"Tesoro dei Corsari",            type:"denari_area",   target:26000, desc:'Accumula 26000 <span class="mk-coin"></span> da bottini delle Isole'},
    {id:"i02", n:2,  title:"Il Forziere di Davy Jones",     type:"denari_area",   target:50000, desc:'Accumula 50000 <span class="mk-coin"></span> da bottini delle Isole'},
    {id:"i03", n:3,  title:"Bestiario dell'Arcipelago",     type:"bestiary_area", target:30,    desc:"Sconfiggi almeno una volta tutte le 30 creature delle Isole"},
    {id:"i04", n:4,  title:"Segreti Sommersi",              type:"loot_area",     target:120,   desc:"Trova 120 tesori o reperti nelle Isole dei Naufraghi"},
    {id:"i05", n:5,  title:"Traguardo di Atlantide",        type:"loot_area",     target:180,   desc:"Trova 180 tesori o reperti nelle Isole dei Naufraghi"},
    {id:"i06", n:6,  title:"Corazze di Carapace",           type:"kills_name",    target:18,    enemy:"Granchio Gigante",     desc:"Sconfiggi 18 Granchi Giganti"},
    {id:"i07", n:7,  title:"L'Eterno Turno di Guardia",     type:"kills_name",    target:16,    enemy:"Pirata Annegato",      desc:"Sconfiggi 16 Pirati Annegati"},
    {id:"i08", n:8,  title:"Canto Letale",                  type:"kills_name",    target:16,    enemy:"Sirena Predatrice",    desc:"Sconfiggi 16 Sirene Predatrici"},
    {id:"i09", n:9,  title:"Invasori del Nord",             type:"kills_name",    target:14,    enemy:"Guerriero Vichingo",   desc:"Sconfiggi 14 Guerrieri Vichinghi"},
    {id:"i10", n:10, title:"Predatori del Reef",            type:"kills_name",    target:14,    enemy:"Polpo di Scogliera",   desc:"Sconfiggi 14 Polpi di Scogliera"},
    {id:"i11", n:11, title:"Briganti della Costa",          type:"kills_name",    target:14,    enemy:"Corsaro Maledetto",    desc:"Sconfiggi 14 Corsari Maledetti"},
    {id:"i12", n:12, title:"Lame dei Flutti",               type:"kills_name",    target:12,    enemy:"Tritone Guerriero",    desc:"Sconfiggi 12 Tritoni Guerrieri"},
    {id:"i13", n:13, title:"Presenze nelle Nebbie",         type:"kills_name",    target:12,    enemy:"Spirito del Naufrago", desc:"Sconfiggi 12 Spiriti del Naufrago"},
    {id:"i14", n:14, title:"La Furia delle Acque",          type:"kills_name",    target:4,     enemy:"Elementale d'Acqua",   desc:"Abbatti 4 Elementali d'Acqua"},
    {id:"i15", n:15, title:"Teste Rinate",                  type:"kills_name",    target:3,     enemy:"Idra Marina",          desc:"Sconfiggi 3 Idre Marine"},
    {id:"i16", n:16, title:"Il Timone Spettrale",           type:"kills_name",    target:2,     enemy:"Capitano Spettrale",   desc:"Sconfiggi 2 Capitani Spettrali"},
    {id:"i17", n:17, title:"Il Guardiano di Corallo",       type:"kills_name",    target:2,     enemy:"Colosso di Corallo",   desc:"Sconfiggi 2 Colossi di Corallo"},
    {id:"i18", n:18, title:"Il Trono di Madreperla",        type:"kills_name",    target:2,     enemy:"Re dei Tritoni",       desc:"Sconfiggi 2 Re dei Tritoni"},
    {id:"i19", n:19, title:"Il Flagello del Mare Aperto",   type:"kills_name",    target:2,     enemy:"Drago Marino Antico",  desc:"Sconfiggi 2 Draghi Marini Antichi"},
    {id:"i20", n:20, title:"Il Re degli Abissi",            type:"kills_name",    target:1,     enemy:"Kraken Primordiale",   desc:"Sconfiggi il Kraken Primordiale", sblocca:"montagne"},
  ],

  montagne: [
    {id:"mo01", n:1,  title:"Tesoro dell'Osservatorio",     type:"denari_area",   target:38000, desc:'Accumula 38000 <span class="mk-coin"></span> da bottini delle Montagne'},
    {id:"mo02", n:2,  title:"L'Oro dei Giganti",            type:"denari_area",   target:70000, desc:'Accumula 70000 <span class="mk-coin"></span> da bottini delle Montagne'},
    {id:"mo03", n:3,  title:"Bestiario delle Vette",        type:"bestiary_area", target:30,    desc:"Sconfiggi almeno una volta tutte le 30 creature delle Montagne"},
    {id:"mo04", n:4,  title:"Tesori dei Dirupi",            type:"loot_area",     target:120,   desc:"Trova 120 tesori o fossili nelle Montagne Silenti"},
    {id:"mo05", n:5,  title:"La Gloria del Picco",          type:"loot_area",     target:180,   desc:"Trova 180 tesori o fossili nelle Montagne Silenti"},
    {id:"mo06", n:6,  title:"Sentinelle della Bufera",      type:"kills_name",    target:18,    enemy:"Lupo della Neve",      desc:"Sconfiggi 18 Lupi della Neve"},
    {id:"mo07", n:7,  title:"Lame sulle Cenge",             type:"kills_name",    target:16,    enemy:"Goblin di Montagna",   desc:"Sconfiggi 16 Goblin di Montagna"},
    {id:"mo08", n:8,  title:"Artigli del Cielo",            type:"kills_name",    target:16,    enemy:"Aquila Gigante",       desc:"Sconfiggi 16 Aquile Giganti"},
    {id:"mo09", n:9,  title:"Uomini delle Nevi",            type:"kills_name",    target:14,    enemy:"Yeti",                 desc:"Sconfiggi 14 Yeti"},
    {id:"mo10", n:10, title:"Echi dell'Etere",              type:"kills_name",    target:14,    enemy:"Elementale del Vento", desc:"Sconfiggi 14 Elementali del Vento"},
    {id:"mo11", n:11, title:"Cacciatrici Alate",            type:"kills_name",    target:12,    enemy:"Valchiria",            desc:"Sconfiggi 12 Valchirie"},
    {id:"mo12", n:12, title:"Bestie dei Picchi",            type:"kills_name",    target:12,    enemy:"Grifone",              desc:"Sconfiggi 12 Grifoni"},
    {id:"mo13", n:13, title:"Presenze della Tormenta",      type:"kills_name",    target:12,    enemy:"Fantasma della Vetta", desc:"Sconfiggi 12 Fantasmi della Vetta"},
    {id:"mo14", n:14, title:"La Roccia e il Bronzo",        type:"kills_name",    target:4,     enemy:"Ciclope Corazzato",    desc:"Sconfiggi 4 Ciclopi Corazzati"},
    {id:"mo15", n:15, title:"Nobiltà del Ghiaccio",        type:"kills_name",    target:3,     enemy:"Gigante del Gelo",     desc:"Abbatti 3 Giganti del Gelo"},
    {id:"mo16", n:16, title:"Magma tra le Nevi",            type:"kills_name",    target:2,     enemy:"Gigante di Fuoco",     desc:"Sconfiggi 2 Giganti di Fuoco"},
    {id:"mo17", n:17, title:"Ali del Terrore",              type:"kills_name",    target:2,     enemy:"Viverna",              desc:"Abbatti 2 Viverne"},
    {id:"mo18", n:18, title:"Il Terrore delle Tormente",    type:"kills_name",    target:2,     enemy:"Drago delle Nevi",     desc:"Abbatti 2 Draghi delle Nevi"},
    {id:"mo19", n:19, title:"Il Patriarca delle Rocce",     type:"kills_name",    target:2,     enemy:"Re dei Giganti",       desc:"Sconfiggi 2 volte il Re dei Giganti"},
    {id:"mo20", n:20, title:"Il Signore delle Vette",       type:"kills_name",    target:1,     enemy:"Padre dei Giganti",    desc:"Sconfiggi il Padre dei Giganti", sblocca:"deserto"},
  ],

  deserto: [
    {id:"d01", n:1,  title:"La Cripta dei Sarcofagi",       type:"denari_area",   target:50000, desc:'Accumula 50000 <span class="mk-coin"></span> da bottini del Deserto'},
    {id:"d02", n:2,  title:"L'Opulenza delle Dinastie",    type:"denari_area",   target:95000, desc:'Accumula 95000 <span class="mk-coin"></span> da bottini del Deserto'},
    {id:"d03", n:3,  title:"Bestiario delle Sabbie",       type:"bestiary_area", target:30,    desc:"Sconfiggi almeno una volta tutte le 30 creature del Deserto"},
    {id:"d04", n:4,  title:"Tesori delle Piramidi",        type:"loot_area",     target:120,   desc:"Trova 120 tesori o amuleti nel Deserto delle Ossa"},
    {id:"d05", n:5,  title:"Il Patrimonio dei Millenni",   type:"loot_area",     target:180,   desc:"Trova 180 tesori o amuleti nel Deserto delle Ossa"},
    {id:"d06", n:6,  title:"Veleno tra le Dune",           type:"kills_name",    target:18,    enemy:"Scorpione del Deserto", desc:"Sconfiggi 18 Scorpioni del Deserto"},
    {id:"d07", n:7,  title:"L'Armata Bendata",             type:"kills_name",    target:16,    enemy:"Guerriero Mummia",      desc:"Sconfiggi 16 Guerrieri Mummia"},
    {id:"d08", n:8,  title:"Guardie Sepolcrali",           type:"kills_name",    target:16,    enemy:"Guardia del Faraone",   desc:"Sconfiggi 16 Guardie del Faraone"},
    {id:"d09", n:9,  title:"Spiriti del Sirocco",          type:"kills_name",    target:14,    enemy:"Elementale di Sabbia",  desc:"Sconfiggi 14 Elementali di Sabbia"},
    {id:"d10", n:10, title:"Divoratori Sacri",             type:"kills_name",    target:14,    enemy:"Scarabeo Gigante",      desc:"Sconfiggi 14 Scarabei Giganti"},
    {id:"d11", n:11, title:"Cacciatori delle Oasi",        type:"kills_name",    target:12,    enemy:"Predone delle Sabbie",  desc:"Sconfiggi 12 Predoni delle Sabbie"},
    {id:"d12", n:12, title:"Rettili delle Sabbie",         type:"kills_name",    target:12,    enemy:"Serpente delle Sabbie", desc:"Sconfiggi 12 Serpenti delle Sabbie"},
    {id:"d13", n:13, title:"Ministri del Sepolcro",        type:"kills_name",    target:12,    enemy:"Sacerdote Mummia",      desc:"Sconfiggi 12 Sacerdoti Mummia"},
    {id:"d14", n:14, title:"Creature dell'Incubo",         type:"kills_name",    target:4,     enemy:"Manticora",             desc:"Sconfiggi 4 Manticore"},
    {id:"d15", n:15, title:"Gli Enigmi di Pietra",         type:"kills_name",    target:3,     enemy:"Sfinge",                desc:"Supera e sconfiggi 3 volte la Sfinge"},
    {id:"d16", n:16, title:"Spiriti della Lampada",        type:"kills_name",    target:2,     enemy:"Genio del Deserto",     desc:"Sconfiggi 2 Geni del Deserto"},
    {id:"d17", n:17, title:"Fiamme nel Deserto",           type:"kills_name",    target:2,     enemy:"Genio del Fuoco",       desc:"Sconfiggi 2 Geni del Fuoco"},
    {id:"d18", n:18, title:"Terrore Sotterraneo",          type:"kills_name",    target:2,     enemy:"Verme del Deserto",     desc:"Abbatti 2 Vermi del Deserto"},
    {id:"d19", n:19, title:"La Tempesta di Sabbia",        type:"kills_name",    target:2,     enemy:"Drago della Tempesta",  desc:"Sconfiggi 2 Draghi della Tempesta"},
    {id:"d20", n:20, title:"Il Risveglio del Faraone",     type:"kills_name",    target:1,     enemy:"Faraone Non-Morto",     desc:"Sconfiggi il Faraone Non-Morto", sblocca:"oltretomba"},
  ],

  oltretomba: [
    {id:"o01", n:1,  title:"Forziere dell'Erebo",          type:"denari_area",   target:70000,  desc:'Accumula 70000 <span class="mk-coin"></span> da bottini dell\'Oltretomba'},
    {id:"o02", n:2,  title:"Il Riscatto dell'Eternità",    type:"denari_area",   target:130000, desc:'Accumula 130000 <span class="mk-coin"></span> da bottini dell\'Oltretomba'},
    {id:"o03", n:3,  title:"Bestiario dell'Ade",           type:"bestiary_area", target:30,     desc:"Sconfiggi almeno una volta tutte le 30 creature dell'Oltretomba"},
    {id:"o04", n:4,  title:"Segreti dell'Ade",             type:"loot_area",     target:120,    desc:"Trova 120 tesori o reliquie nell'Oltretomba"},
    {id:"o05", n:5,  title:"Corona dell'Abisso",           type:"loot_area",     target:180,    desc:"Trova 180 tesori o reliquie nell'Oltretomba"},
    {id:"o06", n:6,  title:"Anime Vaganti",                type:"kills_name",    target:18,     enemy:"Anima Perduta",            desc:"Libera 18 Anime Perdute"},
    {id:"o07", n:7,  title:"Sentinelle dei Sepolcri",      type:"kills_name",    target:16,     enemy:"Guardia dei Morti",        desc:"Sconfiggi 16 Guardie dei Morti"},
    {id:"o08", n:8,  title:"Legioni Infernali",            type:"kills_name",    target:16,     enemy:"Demone Minore",            desc:"Sconfiggi 16 Demoni Minori"},
    {id:"o09", n:9,  title:"Catene e Supplizi",            type:"kills_name",    target:14,     enemy:"Demone delle Catene",      desc:"Sconfiggi 14 Demoni delle Catene"},
    {id:"o10", n:10, title:"Mastini di Cocito",            type:"kills_name",    target:14,     enemy:"Cane Infernale",           desc:"Sconfiggi 14 Cani Infernali"},
    {id:"o11", n:11, title:"Cavalieri Spettrali",          type:"kills_name",    target:12,     enemy:"Cavaliere Spettrale",      desc:"Sconfiggi 12 Cavalieri Spettrali"},
    {id:"o12", n:12, title:"Ombre dell'Abisso",           type:"kills_name",    target:12,     enemy:"Ombra Divoratrice",        desc:"Sconfiggi 12 Ombre Divoratrici"},
    {id:"o13", n:13, title:"Necromanti Dannati",           type:"kills_name",    target:12,     enemy:"Stregone dei Morti",       desc:"Sconfiggi 12 Stregoni dei Morti"},
    {id:"o14", n:14, title:"La Lama Infernale",            type:"kills_name",    target:4,      enemy:"Cavaliere Senza Testa",    desc:"Sconfiggi 4 Cavalieri Senza Testa"},
    {id:"o15", n:15, title:"La Nobiltà Infernale",        type:"kills_name",    target:3,      enemy:"Principe Demone",          desc:"Sconfiggi 3 Principi Demoni"},
    {id:"o16", n:16, title:"I Custodi della Necropoli",    type:"kills_name",    target:2,      enemy:"Maestro Lich",             desc:"Sconfiggi 2 Maestri Lich"},
    {id:"o17", n:17, title:"Il Patto Demoniaco",           type:"kills_name",    target:2,      enemy:"Signore dei Diavoli",      desc:"Sconfiggi 2 Signori dei Diavoli"},
    {id:"o18", n:18, title:"Il Terrore Alato dei Morti",   type:"kills_name",    target:2,      enemy:"Drago Non-Morto",          desc:"Sconfiggi 2 Draghi Non-Morti"},
    {id:"o19", n:19, title:"La Mietitura Suprema",         type:"kills_name",    target:2,      enemy:"Incarnazione della Morte", desc:"Sconfiggi 2 Incarnazioni della Morte"},
    {id:"o20", n:20, title:"La Bestia dell'Abisso",        type:"kills_name",    target:1,      enemy:"Il Divoratore",            desc:"Sconfiggi Il Divoratore", sblocca:"empireo"},
  ],

  empireo: [
    // 10 uccisioni singole (una per dio)
    {id:"emp01", n:1,  title:"La Caduta di Valeska",  type:"kills_god",  target:1, godId:"e181", desc:"Uccidi Valeska", trophy:true},
    {id:"emp02", n:2,  title:"La Caduta di Thalmos",  type:"kills_god",  target:1, godId:"e182", desc:"Uccidi Thalmos", trophy:true},
    {id:"emp03", n:3,  title:"La Caduta di Sylvaris", type:"kills_god",  target:1, godId:"e183", desc:"Uccidi Sylvaris", trophy:true},
    {id:"emp04", n:4,  title:"La Caduta di Ignaroth", type:"kills_god",  target:1, godId:"e184", desc:"Uccidi Ignaroth", trophy:true},
    {id:"emp05", n:5,  title:"La Caduta di Abyssor",  type:"kills_god",  target:1, godId:"e185", desc:"Uccidi Abyssor", trophy:true},
    {id:"emp06", n:6,  title:"La Caduta di Lunarys",  type:"kills_god",  target:1, godId:"e186", desc:"Uccidi Lunarys", trophy:true},
    {id:"emp07", n:7,  title:"La Caduta di Solarius", type:"kills_god",  target:1, godId:"e187", desc:"Uccidi Solarius", trophy:true},
    {id:"emp08", n:8,  title:"La Caduta di Varos",    type:"kills_god",  target:1, godId:"e188", desc:"Uccidi Varos", trophy:true},
    {id:"emp09", n:9,  title:"La Caduta di Morvath",  type:"kills_god",  target:1, godId:"e189", desc:"Uccidi Morvath", trophy:true},
    {id:"emp10", n:10, title:"La Caduta di Kaelos",   type:"kills_god",  target:1, godId:"e190", desc:"Uccidi Kaelos", trophy:true},
    // missione finale
    {id:"emp11", n:11, title:"L'Empireo è Caduto",    type:"kills_all_gods", target:10, desc:"Uccidi tutte e 10 le divinità dell'Empireo — missione finale di KAIZEN", trophy:true, final:true},
    // 10 raccolte divine
    {id:"emp12", n:12, title:"Il Dono di Valeska",   type:"loot_god", target:1, godId:"e181", lootId:"gl01", desc:"Ottieni le Lacrime di Valeska"},
    {id:"emp13", n:13, title:"Il Dono di Thalmos",   type:"loot_god", target:1, godId:"e182", lootId:"gl02", desc:"Ottieni il Frammento della Mente di Thalmos"},
    {id:"emp14", n:14, title:"Il Dono di Sylvaris",  type:"loot_god", target:1, godId:"e183", lootId:"gl03", desc:"Ottieni la Freccia di Sylvaris"},
    {id:"emp15", n:15, title:"Il Dono di Ignaroth",  type:"loot_god", target:1, godId:"e184", lootId:"gl04", desc:"Ottieni la Cenere di Ignaroth"},
    {id:"emp16", n:16, title:"Il Dono di Abyssor",   type:"loot_god", target:1, godId:"e185", lootId:"gl05", desc:"Ottieni la Goccia dell'Abisso"},
    {id:"emp17", n:17, title:"Il Dono di Lunarys",   type:"loot_god", target:1, godId:"e186", lootId:"gl06", desc:"Ottieni la Scheggia di Luna"},
    {id:"emp18", n:18, title:"Il Dono di Solarius",  type:"loot_god", target:1, godId:"e187", lootId:"gl07", desc:"Ottieni il Raggio Solidificato"},
    {id:"emp19", n:19, title:"Il Dono di Varos",     type:"loot_god", target:1, godId:"e188", lootId:"gl08", desc:"Ottieni la Lama Spezzata di Varos"},
    {id:"emp20", n:20, title:"Il Dono di Morvath",   type:"loot_god", target:1, godId:"e189", lootId:"gl09", desc:"Ottieni il Velo di Morvath"},
    {id:"emp21", n:21, title:"Il Dono di Kaelos",    type:"loot_god", target:1, godId:"e190", lootId:"gl10", desc:"Ottieni la Clessidra di Kaelos"},
  ],
};

/* ══════════════════════════════════════════════════════════
   MATERIALI — Risorse collezionabili per zona (no emoji)
   Utilizzabili per potenziamenti al mercato o vendibili
══════════════════════════════════════════════════════════ */
export const MATERIALS = [
  // Foresta Crepuscolare
  { id: "mat_legno",     name: "Legno",     areaId: "foresta",    rarity: 1, value: 10, desc: "Legname stagionato ricavato dagli alberi secolari." ,img:"img/treasures/mat_legno.png"},
  { id: "mat_ambra",     name: "Ambra",     areaId: "foresta",    rarity: 2, value: 25, desc: "Resina fossile lucente con riflessi dorati." ,img:"img/treasures/mat_ambra.png"},

  // Miniere Sepolte
  { id: "mat_carbone",   name: "Carbone",   areaId: "miniere",    rarity: 2, value: 20, desc: "Minerale combustibile estratto dal cuore della terra." ,img:"img/treasures/mat_carbone.png"},
  { id: "mat_rame",      name: "Rame",      areaId: "miniere",    rarity: 3, value: 45, desc: "Metallo malleabile, eccellente per le prime leghe." ,img:"img/treasures/mat_rame.png"},

  // Isole dei Naufraghi
  { id: "mat_bronzo",    name: "Bronzo",    areaId: "isole",      rarity: 3, value: 40, desc: "Lega solida e resistente alla salsedine marina." ,img:"img/treasures/mat_bronzo.png"},
  { id: "mat_ferro",     name: "Ferro",     areaId: "isole",      rarity: 4, value: 80, desc: "Metallo temprato, base per forgiare lame resistenti." ,img:"img/treasures/mat_ferro.png"},

  // Montagne Silenti
  { id: "mat_granito",   name: "Granito",   areaId: "montagne",   rarity: 4, value: 75, desc: "Roccia vulcanica durissima delle vette più impervie." ,img:"img/treasures/mat_granito.png"},
  { id: "mat_argento",   name: "Argento",   areaId: "montagne",   rarity: 5, value: 140, desc: "Metallo prezioso lucente dalle forti affinità arcane." ,img:"img/treasures/mat_argento.png"},

  // Deserto delle Ossa
  { id: "mat_oro",       name: "Oro",       areaId: "deserto",    rarity: 5, value: 130, desc: "Pepita d'oro puro nascosta tra le dune di sabbia." ,img:"img/treasures/mat_oro.png"},
  { id: "mat_topazio",   name: "Topazio",   areaId: "deserto",    rarity: 6, value: 220, desc: "Gemma solare brillante con bagliori incandescenti." ,img:"img/treasures/mat_topazio.png"},

  // Oltretomba
  { id: "mat_ossidiana", name: "Ossidiana", areaId: "oltretomba", rarity: 6, value: 210, desc: "Vetro vulcanico nerissimo con profili affilati a rasoio." ,img:"img/treasures/mat_ossidiana.png"},
  { id: "mat_rubino",    name: "Rubino",    areaId: "oltretomba", rarity: 7, value: 350, desc: "Pietra preziosa cremisi intrisa del calore dell'abisso." ,img:"img/treasures/mat_rubino.png"},

  // Empireo
  { id: "mat_platino",   name: "Platino",   areaId: "empireo",    rarity: 7, value: 320, desc: "Metallo incorruttibile e tenace, degno degli dei." ,img:"img/treasures/mat_platino.png"},
  { id: "mat_diamante",  name: "Diamante",  areaId: "empireo",    rarity: 8, value: 500, desc: "Il minerale più puro e resistente del firmamento." ,img:"img/treasures/mat_diamante.png"},
];

/* ══════════════════════════════════════════════════════════
   CONFIGURAZIONE RIVESTIMENTI FABBRO (per materiale)
   Definisce requisiti, bonus per slot e formule di costo
══════════════════════════════════════════════════════════ */
export const MATERIAL_COATING_CONFIG = {
  mat_legno: {
    reqQty: 5,
    durabilityRes: 0.25, // -25% usura
    arma:     { attacco: 1 },
    armatura: { difesa: 1, velocita: 1 },
  },
  mat_ambra: {
    reqQty: 5,
    durabilityRes: 0.35, // -35% usura
    arma:     { attacco: 2, velocita: 1 },
    armatura: { difesa: 2, velocita: 1 },
  },
  mat_carbone: {
    reqQty: 5,
    durabilityRes: 0.35, // -35% usura
    arma:     { attacco: 2, critico: 1 },
    armatura: { difesa: 2, critico: 1 },
  },
  mat_rame: {
    reqQty: 4,
    durabilityRes: 0.45, // -45% usura
    arma:     { attacco: 3, difesa: 1 },
    armatura: { difesa: 3, attacco: 1 },
  },
  mat_bronzo: {
    reqQty: 4,
    durabilityRes: 0.45, // -45% usura
    arma:     { attacco: 3, velocita: 2 },
    armatura: { difesa: 3, velocita: 2 },
  },
  mat_ferro: {
    reqQty: 4,
    durabilityRes: 0.55, // -55% usura
    arma:     { attacco: 5, critico: 1 },
    armatura: { difesa: 5, attacco: 1 },
  },
  mat_granito: {
    reqQty: 4,
    durabilityRes: 0.55, // -55% usura
    arma:     { attacco: 4, difesa: 3 },
    armatura: { difesa: 6 },
  },
  mat_argento: {
    reqQty: 3,
    durabilityRes: 0.65, // -65% usura
    arma:     { attacco: 6, velocita: 3, critico: 1 },
    armatura: { difesa: 6, velocita: 3, critico: 1 },
  },
  mat_oro: {
    reqQty: 3,
    durabilityRes: 0.65, // -65% usura
    arma:     { attacco: 7, critico: 3 },
    armatura: { difesa: 7, velocita: 2, critico: 2 },
  },
  mat_topazio: {
    reqQty: 3,
    durabilityRes: 0.75, // -75% usura
    arma:     { attacco: 8, critico: 4 },
    armatura: { difesa: 8, velocita: 3, critico: 2 },
  },
  mat_ossidiana: {
    reqQty: 3,
    durabilityRes: 0.75, // -75% usura
    arma:     { attacco: 10, critico: 3 },
    armatura: { difesa: 9, attacco: 3 },
  },
  mat_rubino: {
    reqQty: 2,
    durabilityRes: 0.85, // -85% usura
    arma:     { attacco: 12, critico: 5 },
    armatura: { difesa: 11, critico: 4, attacco: 2 },
  },
  mat_platino: {
    reqQty: 2,
    durabilityRes: 0.85, // -85% usura
    arma:     { attacco: 14, difesa: 4, velocita: 2 },
    armatura: { difesa: 13, attacco: 4, velocita: 2 },
  },
  mat_diamante: {
    reqQty: 2,
    durabilityRes: 0.90, // -90% usura
    arma:     { attacco: 18, critico: 6, velocita: 3 },
    armatura: { difesa: 16, attacco: 5, critico: 4 },
  },
};

export function getCoatingBonus(matId, slot, piece = null) {
  const cfg = MATERIAL_COATING_CONFIG[matId];
  if (!cfg) return null;
  const isWeapon = slot === "mano_dx" || slot === "arma" || piece?.handType === "1h" || piece?.handType === "2h"; return isWeapon ? cfg.arma : cfg.armatura;
}

export function getCoatingWearReduction(matId) {
  const cfg = MATERIAL_COATING_CONFIG[matId];
  return cfg?.durabilityRes || 0;
}

export function calculateCoatingCost(piece, mat) {
  const cfg = MATERIAL_COATING_CONFIG[mat.id] || { reqQty: 4 };
  const baseCost = Math.round((piece?.prezzo || 50) * 0.15 + (mat?.value || 10) * cfg.reqQty * 0.20);
  return Math.max(10, baseCost);
}



export function getTreasureDef(id) {
  const t = TREASURES.find(x => x.id === id);
  if (t) return { ...t, rarity: t.tier || 1 };
  for (const pool of Object.values(AREA_LOOT_POOL)) {
    const m = pool.find(x => x.id === id);
    if (m) return { ...m, rarity: m.rarity || 1 };
  }
  return null;
}
