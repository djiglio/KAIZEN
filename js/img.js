/* ============================================================
   img.js — KAIZEN v6.92
   Approccio diretto: nessun MutationObserver.
   Le funzioni restituiscono un ID univoco; dopo ogni innerHTML
   chiamare resolveImgs() per caricare tutto il visibile.
   ============================================================ */

export function rankImgPath(title) {
  return `img/ranks/${title.toLowerCase()}.png`;
}
export function enemyImgPath(enemy) {
  return enemy?.img || `img/enemies/${enemy.id}.png`;
}
export function equipImgPath(piece) {
  return piece?.img || `img/equip/${piece.id}.png`;
}
export function treasureImgPath(item) {
  return item?.img || `img/treasures/${item.id}.png`;
}
export function trophyImgPath(id) {
  const key = typeof id === "string" ? id : id?.id;
  return `img/trophies/${key}.png`;
}

const _cache = {};
const _inflight = {};
const _queue = [];
let _activeFetches = 0;
const MAX_CONCURRENT_FETCHES = 8;

function runQueued(fn) {
  return new Promise((resolve, reject) => {
    const start = () => {
      _activeFetches++;
      Promise.resolve().then(fn).then(resolve, reject).finally(() => {
        _activeFetches--;
        if (_queue.length) _queue.shift()();
      });
    };
    if (_activeFetches < MAX_CONCURRENT_FETCHES) start();
    else _queue.push(start);
  });
}

async function fetchFile(path) {
  if (_cache[path] !== undefined) return _cache[path];
  if (_inflight[path]) return _inflight[path];

  _inflight[path] = runQueued(async () => {
    try {
      const res = await fetch(path);
      if (res.status === 404 || res.status === 410) {
        _cache[path] = null;
        return null;
      }
      if (!res.ok) return undefined;
      const buf = await res.arrayBuffer();
      const b = new Uint8Array(buf);
      if (b[0] === 0x89 && b[1] === 0x50) {
        _cache[path] = { type: 'png', url: path };
      } else {
        const text = new TextDecoder().decode(buf);
        if (!text.includes('<svg')) return undefined;
        _cache[path] = { type: 'svg', text };
      }
      return _cache[path];
    } catch {
      return undefined;
    } finally {
      delete _inflight[path];
    }
  });

  return _inflight[path];
}

async function injectInto(el) {
  const path = el.dataset.ki;
  const wStr = el.dataset.kiw?.includes('%') || el.dataset.kiw === 'auto' ? el.dataset.kiw : (parseInt(el.dataset.kiw) || 56) + 'px';
  const hStr = el.dataset.kih?.includes('%') || el.dataset.kih === 'auto' ? el.dataset.kih : (parseInt(el.dataset.kih) || 56) + 'px';
  if (!path || el.dataset.kiDone === '1') return;
  el.dataset.kiDone = '1';

  const f = await fetchFile(path);
  if (f === undefined) {
    delete el.dataset.kiDone;
    return;
  }
  if (!f) {
    if (el.dataset.kiHideEmpty === '1') {
      el.style.display = 'none';
      return;
    }
    const ph = el.querySelector('.img-ph');
    if (ph) ph.style.display = 'flex';
    return;
  }

  el.style.display = '';
  if (f.type === 'png') {
    const img = document.createElement('img');
    img.src = f.url;
    img.decoding = 'async';
    img.style.cssText = `width:${wStr};height:${hStr};object-fit:contain;display:block;`;
    el.innerHTML = ''; el.appendChild(img);
  } else {
    const tmp = document.createElement('div');
    tmp.innerHTML = f.text;
    const svg = tmp.querySelector('svg');
    if (!svg) { const ph = el.querySelector('.img-ph'); if (ph) ph.style.display='flex'; return; }
    if (!wStr.includes('%') && wStr !== 'auto') svg.setAttribute('width', parseInt(wStr));
    if (!hStr.includes('%') && hStr !== 'auto') svg.setAttribute('height', parseInt(hStr));
    svg.style.cssText = `display:block;width:${wStr};height:${hStr};`;
    el.innerHTML = ''; el.appendChild(svg);
  }
}

/* Chiamare dopo ogni innerHTML che può contenere immagini */
export function resolveImgs(root = document) {
  root.querySelectorAll('[data-ki]:not([data-ki-done="1"])').forEach(injectInto);
}

function wrap(path, w, h, phHTML, extra = '', opts = {}) {
  const wStr = typeof w === 'string' && (w.includes('%') || w === 'auto') ? w : w + 'px';
  const hStr = typeof h === 'string' && (h.includes('%') || h === 'auto') ? h : h + 'px';
  const phDisplay = opts.showPhImmediately ? 'flex' : 'none';
  const hideEmptyAttr = opts.hideIfMissing ? ' data-ki-hide-empty="1"' : '';
  const initDisplay = opts.hideIfMissing ? 'display:none;' : '';
  return `<div data-ki="${path}" data-kiw="${w}" data-kih="${h}"${hideEmptyAttr}
    style="width:${wStr};height:${hStr};position:relative;flex-shrink:0;${initDisplay}${extra}">
    <div class="img-ph" style="display:${phDisplay};position:absolute;inset:0;
         flex-direction:column;align-items:center;justify-content:center;">${phHTML}</div>
  </div>`;
}

/* Lasciato per compatibilità — ora usa resolveImgs */
export function initImgObserver() {
  resolveImgs();
  new MutationObserver(() => resolveImgs())
    .observe(document.body, { childList: true, subtree: true });
}
export function preloadAllImages() {}

export function heroAvatarHTML(title, w = 200, h = 240) {
  const ph = `<span style="font-family:'Cinzel',serif;font-size:22px;color:rgba(212,160,23,0.5)">?</span>
    <span style="font-family:'JetBrains Mono',monospace;font-size:8px;color:rgba(212,160,23,0.4);letter-spacing:2px">${title}</span>`;
  return wrap(rankImgPath(title), w, h, ph, 'margin:0 auto;');
}
export function heroAvatarSmall(title, px = 64) {
  const ph = `<span style="font-size:${Math.round(px*0.3)}px;color:rgba(78,204,163,0.4)">?</span>`;
  return wrap(rankImgPath(title), px, px, ph);
}
export function enemyImgHTML(enemy, w = 120, h = w) {
  const pxStr = typeof w === 'number' ? w : parseInt(w) || 120;
  const ph = `<span style="font-size:${Math.round(pxStr*0.35)}px;color:rgba(220,38,38,0.4)">${enemy.icon||'?'}</span>
    <span style="font-family:'JetBrains Mono',monospace;font-size:7px;color:rgba(220,38,38,0.35)">${enemy.id}</span>`;
  return wrap(enemyImgPath(enemy), w, h, ph);
}
export function enemyImgSmall(enemy, px = 48) {
  const ph = `<span style="font-size:${Math.round(px*0.4)}px;color:rgba(220,38,38,0.5)">${enemy.icon||'?'}</span>`;
  return wrap(enemyImgPath(enemy), px, px, ph);
}
export function enemyImgCard(enemy, px = 75) {
  const ph = `<span style="font-size:${Math.round(px*0.45)}px;opacity:0.4">${enemy.icon||'?'}</span>`;
  return wrap(enemyImgPath(enemy), px, px, ph, 'margin:0 auto 6px;');
}
export function equipImgWrap(piece, px = 44, fallbackHTML = '') {
  return wrap(equipImgPath(piece), px, px, fallbackHTML, '', { showPhImmediately: true });
}
export function equipImgHTML(piece, w = 160, h = w, fallbackHTML = '') {
  return wrap(equipImgPath(piece), w, h, fallbackHTML, 'margin:0 auto;', { hideIfMissing: !fallbackHTML, showPhImmediately: !!fallbackHTML });
}
export function treasureImgCard(item, px = 58) {
  return wrap(treasureImgPath(item), px, px, '', 'margin:4px auto 6px;', { hideIfMissing: true });
}
export function treasureImgHTML(item, w = 200, h = w) {
  return wrap(treasureImgPath(item), w, h, '', 'margin:4px auto 8px;', { hideIfMissing: true });
}
export function trophyImgCard(id, px = 58) {
  return wrap(trophyImgPath(id), px, px, '', 'margin:4px auto 6px;', { hideIfMissing: true });
}
export function trophyImgHTML(id, w = 200, h = w) {
  return wrap(trophyImgPath(id), w, h, '', 'margin:4px auto 8px;', { hideIfMissing: true });
}
