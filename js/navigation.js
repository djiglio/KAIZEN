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
    <polygon points="${cx - 3.2},54.5 ${cx},57.2 ${cx},54.5" fill="url(#sm-sp-bl-${uid})"/>
    <polygon points="${cx},57.2 ${cx + 3.2},54.5 ${cx},54.5" fill="url(#sm-sp-br-${uid})"/>
    <line x1="${cx}" y1="54.5" x2="${cx}" y2="57.2" stroke="#535a66" stroke-width="0.45" opacity="0.6"/>
  `).join("");

  const rivetX = [35, 86, 140, 194, 245];
  const rivetsTop = rivetX.map(rx => `
    <circle cx="${rx}" cy="9.95" r="0.95" fill="#08090c"/>
    <circle cx="${rx}" cy="9.8" r="0.68" fill="#464d59"/>
    <circle cx="${rx - 0.2}" cy="9.6" r="0.26" fill="#8b94a6"/>
  `).join("");

  const rivetsBot = rivetX.map(rx => `
    <circle cx="${rx}" cy="52.2" r="0.95" fill="#07080a"/>
    <circle cx="${rx}" cy="52.05" r="0.68" fill="#3a404a"/>
    <circle cx="${rx - 0.2}" cy="51.85" r="0.26" fill="#778091"/>
  `).join("");

  const rivetsSide = [23, 39].map(ry => `
    <circle cx="11.4" cy="${ry}" r="0.88" fill="#08090c"/>
    <circle cx="11.4" cy="${ry - 0.12}" r="0.6" fill="#404752"/>
    <circle cx="11.2" cy="${ry - 0.3}" r="0.22" fill="#7f8899"/>
    <circle cx="268.6" cy="${ry}" r="0.88" fill="#08090c"/>
    <circle cx="268.6" cy="${ry - 0.12}" r="0.6" fill="#383e48"/>
    <circle cx="268.4" cy="${ry - 0.3}" r="0.22" fill="#6f7887"/>
  `).join("");

  return `
  <svg class="nav-btn-svg" viewBox="0 0 280 62" preserveAspectRatio="none" aria-hidden="true">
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

    <rect x="13" y="11.5" width="254" height="39" fill="url(#sm-cav-idle-${uid})"/>
    <rect x="13" y="11.5" width="254" height="39" fill="url(#sm-halo-idle-${uid})"/>
    <g class="nav-cav-active">
      <rect x="13" y="11.5" width="254" height="39" fill="url(#sm-cav-act-${uid})"/>
      <rect x="13" y="11.5" width="254" height="39" fill="url(#sm-halo-act-${uid})"/>
    </g>
    <rect x="13" y="11.5" width="254" height="39" fill="url(#sm-cloth-${uid})"/>
    <rect x="13" y="11.5" width="254" height="39" fill="url(#sm-vig-v-${uid})"/>

    ${topSpikes}
    ${botSpikes}

    <polygon points="9,7.5 271,7.5 266.2,12.3 13.8,12.3" fill="url(#sm-top-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="13.8,49.7 266.2,49.7 271,54.5 9,54.5" fill="url(#sm-bot-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="9,7.5 13.8,12.3 13.8,49.7 9,54.5" fill="url(#sm-left-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="271,7.5 266.2,12.3 266.2,49.7 271,54.5" fill="url(#sm-right-${uid})" stroke="#0b0d10" stroke-width="0.65"/>

    <line x1="9.5" y1="8" x2="270.5" y2="8" stroke="#6c7585" stroke-width="0.6" opacity="0.58"/>
    <line x1="13.8" y1="49.4" x2="266.2" y2="49.4" stroke="#535a68" stroke-width="0.5" opacity="0.42"/>
    <rect x="13.8" y="12.3" width="252.4" height="37.4" fill="none" stroke="rgba(95, 86, 80, 0.25)" stroke-width="0.8"/>
    <rect class="nav-rim-active" x="13.8" y="12.3" width="252.4" height="37.4" fill="none" stroke="rgba(218, 96, 48, 0.48)" stroke-width="0.85"/>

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

    <polygon points="5.5,57.8 9,49.5 13.8,49.7" fill="#3a404c"/>
    <polygon points="5.5,57.8 13.8,49.7 9,54.5" fill="#252931"/>
    <polygon points="5.5,57.8 9,54.5 12,54.5" fill="#15181e"/>
    <line x1="5.5" y1="57.8" x2="13.8" y2="49.7" stroke="#5d6575" stroke-width="0.5" opacity="0.68"/>

    <polygon points="274.5,57.8 271,49.5 266.2,49.7" fill="#2c313b"/>
    <polygon points="274.5,57.8 266.2,49.7 271,54.5" fill="#1a1d24"/>
    <polygon points="274.5,57.8 271,54.5 268,54.5" fill="#101217"/>
    <line x1="274.5" y1="57.8" x2="266.2" y2="49.7" stroke="#555d6b" stroke-width="0.5" opacity="0.62"/>

    ${rivetsTop}
    ${rivetsBot}
    ${rivetsSide}
  </svg>`;
}

export function renderRealisticRubyCoreSVG(uid = "hdr") {
  return `
  <svg class="ruby-core-svg" viewBox="0 0 40 40" aria-hidden="true">
    <defs>
      <clipPath id="rc-clip-${uid}">
        <polygon points="20,1.5 38.5,20 20,38.5 1.5,20"/>
      </clipPath>
      <radialGradient id="rc-deep-${uid}" cx="45%" cy="42%" r="60%">
        <stop offset="0%" stop-color="#8f0814"/>
        <stop offset="55%" stop-color="#450208"/>
        <stop offset="100%" stop-color="#160103"/>
      </radialGradient>
      <linearGradient id="rc-crown-ul-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff6e66"/>
        <stop offset="45%" stop-color="#c91624"/>
        <stop offset="100%" stop-color="#5e040c"/>
      </linearGradient>
      <linearGradient id="rc-crown-ur-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#9e0c18"/>
        <stop offset="100%" stop-color="#380207"/>
      </linearGradient>
      <linearGradient id="rc-pav-br-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#b8101c"/>
        <stop offset="50%" stop-color="#ff453e"/>
        <stop offset="100%" stop-color="#6b040c"/>
      </linearGradient>
      <linearGradient id="rc-table-${uid}" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
        <stop offset="0%" stop-color="#d41c28"/>
        <stop offset="42%" stop-color="#7a0611"/>
        <stop offset="82%" stop-color="#9e0c18"/>
        <stop offset="100%" stop-color="#470208"/>
      </linearGradient>
      <linearGradient id="rc-sheen-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="42%" stop-color="#ffd4cc" stop-opacity="0.72"/>
        <stop offset="52%" stop-color="#ffffff" stop-opacity="0.92"/>
        <stop offset="64%" stop-color="#ff998f" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <g clip-path="url(#rc-clip-${uid})">
      <!-- Deep pigeon-blood crystal base -->
      <polygon points="20,1.5 38.5,20 20,38.5 1.5,20" fill="url(#rc-deep-${uid})"/>

      <!-- 8 Cut Crown & Pavilion Facets -->
      <polygon points="20,1.5 29,11 20,10.5 11,11" fill="#e63038" opacity="0.82"/>
      <polygon points="20,1.5 11,11 1.5,20 10.5,20" fill="url(#rc-crown-ul-${uid})"/>
      <polygon points="20,1.5 38.5,20 29.5,20 29,11" fill="url(#rc-crown-ur-${uid})"/>
      <polygon points="1.5,20 10.5,20 11,29 20,38.5" fill="#4f030a"/>
      <polygon points="38.5,20 20,38.5 29,29 29.5,20" fill="#7d0712"/>

      <!-- Animated internal ruby caustic fire (total internal reflection from bottom pavilion) -->
      <g class="ruby-fire-caustic">
        <polygon points="20,29.5 29.5,20 38.5,20 20,38.5" fill="url(#rc-pav-br-${uid})"/>
        <polygon points="11,29 20,29.5 20,38.5" fill="#d41a26" opacity="0.72"/>
        <polygon points="20,20 29.5,20 20,29.5" fill="#ff544a" opacity="0.46"/>
      </g>

      <!-- Central cut table facet -->
      <polygon points="20,10.5 29.5,20 20,29.5 10.5,20" fill="url(#rc-table-${uid})"/>
      <!-- Crisp crystal facet ridge lines -->
      <polygon points="20,10.5 29.5,20 20,29.5 10.5,20" fill="none" stroke="rgba(255, 165, 155, 0.34)" stroke-width="0.6"/>
      <line x1="20" y1="1.5" x2="20" y2="10.5" stroke="rgba(255, 190, 180, 0.45)" stroke-width="0.55"/>
      <line x1="1.5" y1="20" x2="10.5" y2="20" stroke="rgba(255, 160, 150, 0.32)" stroke-width="0.5"/>
      <line x1="29.5" y1="20" x2="38.5" y2="20" stroke="rgba(255, 110, 105, 0.25)" stroke-width="0.5"/>
      <line x1="20" y1="29.5" x2="20" y2="38.5" stroke="rgba(255, 95, 90, 0.3)" stroke-width="0.5"/>

      <!-- Upper-left glossy crown reflection -->
      <polygon points="11.5,18.8 19.2,11.2 23.5,14.8 15.2,21.2" fill="#ffb8b0" opacity="0.32"/>

      <!-- Realistic sweeping specular torchlight glint across crystal crown -->
      <g class="ruby-glint-sweep">
        <polygon points="-8,12 12,-8 22,2 2,22" fill="url(#rc-sheen-${uid})"/>
      </g>

      <!-- Sharp pinpoint crystal specular sparkle -->
      <g class="ruby-spark-star">
        <polygon points="14.5,12.2 15.3,14.2 17.3,15 15.3,15.8 14.5,17.8 13.7,15.8 11.7,15 13.7,14.2" fill="#fff4f2" opacity="0.92"/>
      </g>
    </g>
  </svg>`;
}

export function renderMenuBtnSVG(uid = "hdr") {
  return `
  <svg class="menu-btn-svg" viewBox="0 0 160 52" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id="mb-cloth-${uid}" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 1.2h4 M0 3.2h4" stroke="rgba(255,238,225,0.022)" stroke-width="0.5"/>
        <path d="M1.2 0v4 M3.2 0v4" stroke="rgba(0,0,0,0.2)" stroke-width="0.5"/>
      </pattern>
      <linearGradient id="mb-cav-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#090707"/>
        <stop offset="50%" stop-color="#130d0c"/>
        <stop offset="100%" stop-color="#080606"/>
      </linearGradient>
      <radialGradient id="mb-cav-warm-${uid}" cx="50%" cy="50%" rx="68%" ry="82%">
        <stop offset="0%" stop-color="#5e1b12" stop-opacity="0.24"/>
        <stop offset="55%" stop-color="#2c0d09" stop-opacity="0.09"/>
        <stop offset="100%" stop-color="#090707" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="mb-steel-top-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4e4a44"/>
        <stop offset="38%" stop-color="#282623"/>
        <stop offset="82%" stop-color="#151412"/>
        <stop offset="100%" stop-color="#221311"/>
      </linearGradient>
      <linearGradient id="mb-steel-bot-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#201210"/>
        <stop offset="28%" stop-color="#161513"/>
        <stop offset="68%" stop-color="#2b2825"/>
        <stop offset="100%" stop-color="#0f0e0d"/>
      </linearGradient>
      <linearGradient id="mb-finial-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4f4b45"/>
        <stop offset="48%" stop-color="#24221f"/>
        <stop offset="100%" stop-color="#0e0d0c"/>
      </linearGradient>
      <linearGradient id="mb-faint-rim-${uid}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#4d1d15" stop-opacity="0.32"/>
        <stop offset="50%" stop-color="#8a2f1a" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#4d1d15" stop-opacity="0.32"/>
      </linearGradient>
      <radialGradient id="mb-blood-aura-${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#9e0e18" stop-opacity="0.36"/>
        <stop offset="55%" stop-color="#5c070d" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#200204" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="mb-ruby-on-${uid}" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
        <stop offset="0%" stop-color="#c42029"/>
        <stop offset="48%" stop-color="#780b13"/>
        <stop offset="100%" stop-color="#2d0306"/>
      </linearGradient>
      <linearGradient id="mb-ruby-facet-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e34d4a"/>
        <stop offset="55%" stop-color="#9e121c"/>
        <stop offset="100%" stop-color="#47050a"/>
      </linearGradient>
    </defs>

    <polygon points="16,26 24,15 136,15 144,26 136,37 24,37" fill="url(#mb-cav-${uid})"/>
    <polygon points="16,26 24,15 136,15 144,26 136,37 24,37" fill="url(#mb-cav-warm-${uid})"/>
    <polygon points="16,26 24,15 136,15 144,26 136,37 24,37" fill="url(#mb-cloth-${uid})"/>
    <polygon points="21.5,26 26,15.8 134,15.8 138.5,26 134,36.2 26,36.2" fill="none" stroke="#040303" stroke-width="2" opacity="0.78"/>

    <path d="M 15,26 L 23,12.5 L 25,7.8 L 29.2,11.8 L 73,11.8 L 80,3.2 L 87,11.8 L 130.8,11.8 L 135,7.8 L 137,12.5 L 145,26 L 137.2,26 L 133,15.8 L 85.2,15.8 L 80,13.2 L 74.8,15.8 L 27,15.8 L 22.8,26 Z"
          fill="url(#mb-steel-top-${uid})" stroke="#090a0d" stroke-width="0.65" stroke-linejoin="miter"/>
    <path d="M 15,26 L 23,39.5 L 25,44.2 L 29.2,40.2 L 73,40.2 L 80,48.8 L 87,40.2 L 130.8,40.2 L 135,44.2 L 137,39.5 L 145,26 L 137.2,26 L 133,36.2 L 85.2,36.2 L 80,38.8 L 74.8,36.2 L 27,36.2 L 22.8,26 Z"
          fill="url(#mb-steel-bot-${uid})" stroke="#090a0d" stroke-width="0.65" stroke-linejoin="miter"/>
    <polygon points="10.5,18.6 16,20.2 14,22.8" fill="#2e2b27" stroke="#090a0d" stroke-width="0.45"/>
    <polygon points="10.5,33.4 16,31.8 14,29.2" fill="#1c1a18" stroke="#090a0d" stroke-width="0.45"/>
    <polygon points="149.5,18.6 144,20.2 146,22.8" fill="#2e2b27" stroke="#090a0d" stroke-width="0.45"/>
    <polygon points="149.5,33.4 144,31.8 146,29.2" fill="#1c1a18" stroke="#090a0d" stroke-width="0.45"/>
    <polygon points="3.5,26 15,17 24.5,26 15,35" fill="url(#mb-finial-${uid})" stroke="#090a0d" stroke-width="0.7"/>
    <polygon points="156.5,26 145,17 135.5,26 145,35" fill="url(#mb-finial-${uid})" stroke="#090a0d" stroke-width="0.7"/>

    <polyline points="25,8.4 29.2,12.2 73.2,12.2 80,4 86.8,12.2 130.8,12.2 135,8.4"
              fill="none" stroke="#787269" stroke-width="0.5" opacity="0.5"/>
    <polyline points="25,43.6 29.2,39.8 73.2,39.8 80,48 86.8,39.8 130.8,39.8 135,43.6"
              fill="none" stroke="#47433e" stroke-width="0.42" opacity="0.45"/>
    <polygon points="22.8,26 27,15.9 74.8,15.9 80,13.4 85.2,15.9 133,15.9 137.2,26 133,36.1 85.2,36.1 80,38.6 74.8,36.1 27,36.1"
             fill="none" stroke="url(#mb-faint-rim-${uid})" stroke-width="0.75" opacity="0.65"/>

    <circle cx="15" cy="26" r="7.5" fill="url(#mb-blood-aura-${uid})"/>
    <circle cx="145" cy="26" r="7.5" fill="url(#mb-blood-aura-${uid})"/>
    <circle cx="80" cy="11.2" r="4.5" fill="url(#mb-blood-aura-${uid})"/>
    <circle cx="80" cy="40.8" r="4.5" fill="url(#mb-blood-aura-${uid})"/>

    <polygon points="9.2,26 15,21 20.2,26 15,31" fill="#070607" stroke="#2a2724" stroke-width="0.45"/>
    <polygon points="10.3,26 15,22 19.2,26 15,30" fill="url(#mb-ruby-on-${uid})"/>
    <polygon points="10.3,26 15,22 15,26" fill="url(#mb-ruby-facet-${uid})"/>
    <polygon points="15,26 19.2,26 15,30" fill="#8c0c15" opacity="0.78"/>
    <polygon points="12.3,25.2 14.8,23 15.8,24.4 13.7,25.6" fill="#f08078" opacity="0.65"/>

    <polygon points="139.8,26 145,21 150.8,26 145,31" fill="#070607" stroke="#2a2724" stroke-width="0.45"/>
    <polygon points="140.8,26 145,22 149.7,26 145,30" fill="url(#mb-ruby-on-${uid})"/>
    <polygon points="140.8,26 145,22 145,26" fill="url(#mb-ruby-facet-${uid})"/>
    <polygon points="145,26 149.7,26 145,30" fill="#8c0c15" opacity="0.78"/>
    <polygon points="142.6,25.2 144.8,23 145.9,24.4 143.8,25.6" fill="#f08078" opacity="0.65"/>

    <polygon points="77.2,11.2 80,8.1 82.8,11.2 80,14.2" fill="#070607" stroke="#2a2724" stroke-width="0.4"/>
    <polygon points="78,11.2 80,8.9 82,11.2 80,13.4" fill="url(#mb-ruby-on-${uid})"/>
    <polygon points="78,11.2 80,8.9 80,11.2" fill="url(#mb-ruby-facet-${uid})"/>
    <polygon points="78.9,10.7 80,9.6 80.7,10.6" fill="#f08078" opacity="0.62"/>

    <polygon points="77.2,40.8 80,37.8 82.8,40.8 80,43.9" fill="#070607" stroke="#2a2724" stroke-width="0.4"/>
    <polygon points="78,40.8 80,38.6 82,40.8 80,43.1" fill="url(#mb-ruby-on-${uid})"/>
    <polygon points="78,40.8 80,38.6 80,40.8" fill="url(#mb-ruby-facet-${uid})"/>
    <polygon points="78.9,40.4 80,39.3 80.7,40.2" fill="#f08078" opacity="0.58"/>
  </svg>`;
}

export function initSidebarFrames() {
  const rubyWell = document.getElementById("menu-ruby-well");
  if (rubyWell && !rubyWell.querySelector(".ruby-core-svg")) {
    rubyWell.innerHTML = renderRealisticRubyCoreSVG("hdr");
  }
  const plaque = document.getElementById("menu-btn-plaque");
  if (plaque && !plaque.querySelector(".menu-btn-svg")) {
    plaque.insertAdjacentHTML("afterbegin", renderMenuBtnSVG("hdr"));
  }
  document.querySelectorAll("#sidebar .nav-btn").forEach((btn, idx) => {
    if (btn.querySelector(".nav-btn-svg")) return;
    const label = btn.textContent.trim();
    btn.innerHTML = `${renderSpikedNavSVG("nav-" + idx)}<span class="nav-btn-label">${label}</span>`;
  });
}

export function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  const isOpen = sidebar.classList.toggle("open");
  if (overlay) overlay.classList.toggle("open", isOpen);
  const menuBtn = document.getElementById("menu-btn") || document.querySelector(".menu-btn");
  if (menuBtn) {
    menuBtn.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  }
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
  try { render(id); } catch (e) { console.error("render error in showPage:", e); }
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
