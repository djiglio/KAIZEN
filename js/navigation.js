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
    <polygon points="${cx - 3.2},64.5 ${cx},67.2 ${cx},64.5" fill="url(#sm-sp-bl-${uid})"/>
    <polygon points="${cx},67.2 ${cx + 3.2},64.5 ${cx},64.5" fill="url(#sm-sp-br-${uid})"/>
    <line x1="${cx}" y1="64.5" x2="${cx}" y2="67.2" stroke="#535a66" stroke-width="0.45" opacity="0.6"/>
  `).join("");

  const rivetX = [35, 86, 140, 194, 245];
  const rivetsTop = rivetX.map(rx => `
    <circle cx="${rx}" cy="9.95" r="0.95" fill="#08090c"/>
    <circle cx="${rx}" cy="9.8" r="0.68" fill="#464d59"/>
    <circle cx="${rx - 0.2}" cy="9.6" r="0.26" fill="#8b94a6"/>
  `).join("");

  const rivetsBot = rivetX.map(rx => `
    <circle cx="${rx}" cy="62.2" r="0.95" fill="#07080a"/>
    <circle cx="${rx}" cy="62.05" r="0.68" fill="#3a404a"/>
    <circle cx="${rx - 0.2}" cy="61.85" r="0.26" fill="#778091"/>
  `).join("");

  const rivetsSide = [26, 46].map(ry => `
    <circle cx="11.4" cy="${ry}" r="0.88" fill="#08090c"/>
    <circle cx="11.4" cy="${ry - 0.12}" r="0.6" fill="#404752"/>
    <circle cx="11.2" cy="${ry - 0.3}" r="0.22" fill="#7f8899"/>
    <circle cx="268.6" cy="${ry}" r="0.88" fill="#08090c"/>
    <circle cx="268.6" cy="${ry - 0.12}" r="0.6" fill="#383e48"/>
    <circle cx="268.4" cy="${ry - 0.3}" r="0.22" fill="#6f7887"/>
  `).join("");

  return `
  <svg class="nav-btn-svg" viewBox="0 0 280 72" preserveAspectRatio="none" aria-hidden="true">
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

    <rect x="13" y="11.5" width="254" height="49" fill="url(#sm-cav-idle-${uid})"/>
    <rect x="13" y="11.5" width="254" height="49" fill="url(#sm-halo-idle-${uid})"/>
    <g class="nav-cav-active">
      <rect x="13" y="11.5" width="254" height="49" fill="url(#sm-cav-act-${uid})"/>
      <rect x="13" y="11.5" width="254" height="49" fill="url(#sm-halo-act-${uid})"/>
    </g>
    <rect x="13" y="11.5" width="254" height="49" fill="url(#sm-cloth-${uid})"/>
    <rect x="13" y="11.5" width="254" height="49" fill="url(#sm-vig-v-${uid})"/>

    ${topSpikes}
    ${botSpikes}

    <polygon points="9,7.5 271,7.5 266.2,12.3 13.8,12.3" fill="url(#sm-top-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="13.8,59.7 266.2,59.7 271,64.5 9,64.5" fill="url(#sm-bot-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="9,7.5 13.8,12.3 13.8,59.7 9,64.5" fill="url(#sm-left-${uid})" stroke="#0b0d10" stroke-width="0.65"/>
    <polygon points="271,7.5 266.2,12.3 266.2,59.7 271,64.5" fill="url(#sm-right-${uid})" stroke="#0b0d10" stroke-width="0.65"/>

    <line x1="9.5" y1="8" x2="270.5" y2="8" stroke="#6c7585" stroke-width="0.6" opacity="0.58"/>
    <line x1="13.8" y1="59.4" x2="266.2" y2="59.4" stroke="#535a68" stroke-width="0.5" opacity="0.42"/>
    <rect x="13.8" y="12.3" width="252.4" height="47.4" fill="none" stroke="rgba(95, 86, 80, 0.25)" stroke-width="0.8"/>
    <rect class="nav-rim-active" x="13.8" y="12.3" width="252.4" height="47.4" fill="none" stroke="rgba(218, 96, 48, 0.48)" stroke-width="0.85"/>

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

    <polygon points="5.5,67.8 9,59.5 13.8,59.7" fill="#3a404c"/>
    <polygon points="5.5,67.8 13.8,59.7 9,64.5" fill="#252931"/>
    <polygon points="5.5,67.8 9,64.5 12,64.5" fill="#15181e"/>
    <line x1="5.5" y1="67.8" x2="13.8" y2="59.7" stroke="#5d6575" stroke-width="0.5" opacity="0.68"/>

    <polygon points="274.5,67.8 271,59.5 266.2,59.7" fill="#2c313b"/>
    <polygon points="274.5,67.8 266.2,59.7 271,64.5" fill="#1a1d24"/>
    <polygon points="274.5,67.8 271,64.5 268,64.5" fill="#101217"/>
    <line x1="274.5" y1="67.8" x2="266.2" y2="59.7" stroke="#555d6b" stroke-width="0.5" opacity="0.62"/>

    ${rivetsTop}
    ${rivetsBot}
    ${rivetsSide}
  </svg>`;
}

export function renderMenuBtnSVG(uid = "hdr") {
  return `
  <svg class="menu-btn-svg" viewBox="0 0 160 52" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <filter id="mb-iron-tex-${uid}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.42 0.55" numOctaves="4" seed="11" result="noise"/>
        <feDiffuseLighting in="noise" lighting-color="#9ca3b0" surfaceScale="1.7" diffuseConstant="0.55" result="diff">
          <feDistantLight azimuth="235" elevation="42"/>
        </feDiffuseLighting>
        <feSpecularLighting in="noise" surfaceScale="1.4" specularConstant="0.65" specularExponent="22" lighting-color="#ffb899" result="spec">
          <fePointLight x="80" y="26" z="38"/>
        </feSpecularLighting>
        <feComposite in="SourceGraphic" in2="diff" operator="arithmetic" k1="0.85" k2="0.45" k3="0.12" k4="0" result="lit"/>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip"/>
        <feBlend in="lit" in2="specClip" mode="screen" result="final"/>
        <feComposite in="final" in2="SourceAlpha" operator="in"/>
      </filter>

      <filter id="mb-ember-glow-${uid}" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="1.35" result="b1"/>
        <feGaussianBlur stdDeviation="0.45" result="b2"/>
        <feMerge>
          <feMergeNode in="b1"/>
          <feMergeNode in="b2"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>

      <filter id="mb-blood-glow-${uid}" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="2.6" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>

      <filter id="mb-cav-grain-${uid}" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="4" result="g"/>
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.14  0 0 0 0 0.11  0 0 0 0.18 0" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>

      <pattern id="mb-cloth-${uid}" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
        <path d="M0 0.8h3.2 M0 2.4h3.2" stroke="rgba(255,232,216,0.036)" stroke-width="0.42"/>
        <path d="M0.8 0v3.2 M2.4 0v3.2" stroke="rgba(0,0,0,0.34)" stroke-width="0.42"/>
      </pattern>

      <linearGradient id="mb-cav-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#070505"/>
        <stop offset="50%" stop-color="#140908"/>
        <stop offset="100%" stop-color="#060404"/>
      </linearGradient>

      <radialGradient id="mb-cav-heat-${uid}" cx="50%" cy="50%" rx="72%" ry="85%">
        <stop offset="0%" stop-color="#7c190e" stop-opacity="0.30"/>
        <stop offset="48%" stop-color="#3c0c08" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#080505" stop-opacity="0"/>
      </radialGradient>

      <linearGradient id="mb-steel-top-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#363940"/>
        <stop offset="35%" stop-color="#1b1c21"/>
        <stop offset="78%" stop-color="#111013"/>
        <stop offset="100%" stop-color="#2a110c"/>
      </linearGradient>

      <linearGradient id="mb-steel-bot-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#29100b"/>
        <stop offset="28%" stop-color="#121216"/>
        <stop offset="68%" stop-color="#1f2127"/>
        <stop offset="100%" stop-color="#0b0c0f"/>
      </linearGradient>

      <linearGradient id="mb-finial-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3a3d45"/>
        <stop offset="45%" stop-color="#1a1b20"/>
        <stop offset="100%" stop-color="#0b0c0e"/>
      </linearGradient>

      <linearGradient id="mb-hot-rim-${uid}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#8a1a0d" stop-opacity="0.7"/>
        <stop offset="22%" stop-color="#d93814" stop-opacity="0.88"/>
        <stop offset="50%" stop-color="#ff6b24" stop-opacity="0.95"/>
        <stop offset="78%" stop-color="#d93814" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="#8a1a0d" stop-opacity="0.7"/>
      </linearGradient>

      <radialGradient id="mb-blood-aura-${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#c9101a" stop-opacity="0.62"/>
        <stop offset="45%" stop-color="#7d0710" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#300205" stop-opacity="0"/>
      </radialGradient>

      <linearGradient id="mb-ruby-base-${uid}" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
        <stop offset="0%" stop-color="#d91e26"/>
        <stop offset="45%" stop-color="#7c0710"/>
        <stop offset="100%" stop-color="#2b0205"/>
      </linearGradient>

      <linearGradient id="mb-ruby-core-${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff574d"/>
        <stop offset="35%" stop-color="#c4101a"/>
        <stop offset="100%" stop-color="#4e0409"/>
      </linearGradient>
    </defs>

    <polygon points="16,26 24,15 136,15 144,26 136,37 24,37" fill="url(#mb-cav-${uid})" filter="url(#mb-cav-grain-${uid})"/>
    <polygon points="16,26 24,15 136,15 144,26 136,37 24,37" fill="url(#mb-cav-heat-${uid})"/>
    <polygon points="16,26 24,15 136,15 144,26 136,37 24,37" fill="url(#mb-cloth-${uid})"/>
    <polygon points="21.5,26 26,15.8 134,15.8 138.5,26 134,36.2 26,36.2" fill="none" stroke="#040202" stroke-width="2.2" opacity="0.85"/>

    <g filter="url(#mb-iron-tex-${uid})">
      <path d="M 15,26 L 23,12.5 L 25,7.8 L 29.2,11.8 L 73,11.8 L 80,3.2 L 87,11.8 L 130.8,11.8 L 135,7.8 L 137,12.5 L 145,26 L 137.2,26 L 133,15.8 L 85.2,15.8 L 80,13.2 L 74.8,15.8 L 27,15.8 L 22.8,26 Z"
            fill="url(#mb-steel-top-${uid})" stroke="#070709" stroke-width="0.7" stroke-linejoin="miter"/>
      <path d="M 15,26 L 23,39.5 L 25,44.2 L 29.2,40.2 L 73,40.2 L 80,48.8 L 87,40.2 L 130.8,40.2 L 135,44.2 L 137,39.5 L 145,26 L 137.2,26 L 133,36.2 L 85.2,36.2 L 80,38.8 L 74.8,36.2 L 27,36.2 L 22.8,26 Z"
            fill="url(#mb-steel-bot-${uid})" stroke="#070709" stroke-width="0.7" stroke-linejoin="miter"/>
      <polygon points="10.5,18.6 16,20.2 14,22.8" fill="#26282e" stroke="#070709" stroke-width="0.45"/>
      <polygon points="10.5,33.4 16,31.8 14,29.2" fill="#18191e" stroke="#070709" stroke-width="0.45"/>
      <polygon points="149.5,18.6 144,20.2 146,22.8" fill="#26282e" stroke="#070709" stroke-width="0.45"/>
      <polygon points="149.5,33.4 144,31.8 146,29.2" fill="#18191e" stroke="#070709" stroke-width="0.45"/>
      <polygon points="3.5,26 15,17 24.5,26 15,35" fill="url(#mb-finial-${uid})" stroke="#070709" stroke-width="0.75"/>
      <polygon points="156.5,26 145,17 135.5,26 145,35" fill="url(#mb-finial-${uid})" stroke="#070709" stroke-width="0.75"/>
    </g>

    <polyline points="25,8.4 29.2,12.2 73.2,12.2 80,4 86.8,12.2 130.8,12.2 135,8.4"
              fill="none" stroke="#626875" stroke-width="0.55" opacity="0.58"/>
    <polyline points="25,43.6 29.2,39.8 73.2,39.8 80,48 86.8,39.8 130.8,39.8 135,43.6"
              fill="none" stroke="#3c404a" stroke-width="0.45" opacity="0.5"/>

    <g class="mb-molten-veins" filter="url(#mb-ember-glow-${uid})" fill="none" stroke-linecap="round">
      <path d="M 33,13.4 L 38.5,14.6 L 43,13.2 M 52,14.8 L 57.5,13.5 L 62,14.5 M 97,14.5 L 103,13.3 L 108,14.7 M 117,13.5 L 122.5,14.8 L 127,13.6"
            stroke="#d92b0e" stroke-width="0.95" opacity="0.78"/>
      <path d="M 35,38.4 L 41,37.3 L 46,38.8 M 56,37.5 L 63,38.7 L 67,37.8 M 94,38.5 L 100,37.4 L 106,38.6 M 115,37.4 L 121,38.6 L 126,37.6"
            stroke="#c9250b" stroke-width="0.9" opacity="0.72"/>
      <path d="M 19,21 L 21.8,23.5 M 19,31 L 21.8,28.5 M 141,21 L 138.2,23.5 M 141,31 L 138.2,28.5"
            stroke="#d92e10" stroke-width="0.85" opacity="0.72"/>
      <path d="M 33.8,13.6 L 38.5,14.6 L 42.3,13.4 M 53,14.6 L 57.5,13.5 L 61.2,14.3 M 98,14.3 L 103,13.3 L 107.2,14.5 M 118,13.7 L 122.5,14.8 L 126,13.8"
            stroke="#ff9138" stroke-width="0.4" opacity="0.9"/>
      <path d="M 36,38.2 L 41,37.3 L 45,38.5 M 57,37.7 L 63,38.7 M 95,38.3 L 100,37.4 L 105,38.4 M 116,37.6 L 121,38.6"
            stroke="#ff832e" stroke-width="0.38" opacity="0.85"/>
    </g>

    <polygon points="22.8,26 27,15.9 74.8,15.9 80,13.4 85.2,15.9 133,15.9 137.2,26 133,36.1 85.2,36.1 80,38.6 74.8,36.1 27,36.1"
             fill="none" stroke="url(#mb-hot-rim-${uid})" stroke-width="0.7" opacity="0.72"/>

    <g class="mb-blood-halo">
      <circle cx="15" cy="26" r="10.5" fill="url(#mb-blood-aura-${uid})"/>
      <circle cx="145" cy="26" r="10.5" fill="url(#mb-blood-aura-${uid})"/>
      <circle cx="80" cy="11.2" r="6.2" fill="url(#mb-blood-aura-${uid})"/>
      <circle cx="80" cy="40.8" r="6.2" fill="url(#mb-blood-aura-${uid})"/>
    </g>

    <g filter="url(#mb-blood-glow-${uid})">
      <polygon points="9.2,26 15,21 20.2,26 15,31" fill="#060304" stroke="#2c1618" stroke-width="0.5"/>
      <polygon points="10.3,26 15,22 19.2,26 15,30" fill="url(#mb-ruby-base-${uid})"/>
      <polygon points="15,26 19.2,26 15,30" fill="#a80a16" opacity="0.8"/>
      <polygon points="10.3,26 15,26 15,30" fill="#590309" opacity="0.9"/>
      <polygon points="10.3,26 15,22 15,26" fill="url(#mb-ruby-core-${uid})"/>
      <polygon points="15,22 19.2,26 15,26" fill="#9c0b14"/>
      <polygon points="12.5,26 15,23.8 17.2,26 15,28.1" fill="#c9121e" opacity="0.72"/>
      <polygon points="12.2,25.2 14.8,22.9 16,24.4 13.8,25.7" fill="#ff8f85" opacity="0.78"/>
      <circle cx="13.7" cy="24.2" r="0.55" fill="#fff0ee" opacity="0.92"/>
    </g>

    <g filter="url(#mb-blood-glow-${uid})">
      <polygon points="139.8,26 145,21 150.8,26 145,31" fill="#060304" stroke="#2c1618" stroke-width="0.5"/>
      <polygon points="140.8,26 145,22 149.7,26 145,30" fill="url(#mb-ruby-base-${uid})"/>
      <polygon points="145,26 149.7,26 145,30" fill="#a80a16" opacity="0.8"/>
      <polygon points="140.8,26 145,26 145,30" fill="#590309" opacity="0.9"/>
      <polygon points="140.8,26 145,22 145,26" fill="url(#mb-ruby-core-${uid})"/>
      <polygon points="145,22 149.7,26 145,26" fill="#9c0b14"/>
      <polygon points="142.8,26 145,23.8 147.5,26 145,28.1" fill="#c9121e" opacity="0.72"/>
      <polygon points="142.5,25.2 144.8,22.9 146,24.4 143.9,25.7" fill="#ff8f85" opacity="0.78"/>
      <circle cx="143.8" cy="24.2" r="0.55" fill="#fff0ee" opacity="0.92"/>
    </g>

    <g filter="url(#mb-blood-glow-${uid})">
      <polygon points="77.2,11.2 80,8.1 82.8,11.2 80,14.2" fill="#060304" stroke="#2b1416" stroke-width="0.4"/>
      <polygon points="78,11.2 80,8.9 82,11.2 80,13.4" fill="url(#mb-ruby-base-${uid})"/>
      <polygon points="78,11.2 80,8.9 80,11.2" fill="url(#mb-ruby-core-${uid})"/>
      <polygon points="78.8,10.8 80,9.5 80.8,10.6" fill="#ff948a" opacity="0.82"/>
      <circle cx="79.5" cy="10.2" r="0.36" fill="#fff0ee" opacity="0.9"/>
    </g>

    <g filter="url(#mb-blood-glow-${uid})">
      <polygon points="77.2,40.8 80,37.8 82.8,40.8 80,43.9" fill="#060304" stroke="#2b1416" stroke-width="0.4"/>
      <polygon points="78,40.8 80,38.6 82,40.8 80,43.1" fill="url(#mb-ruby-base-${uid})"/>
      <polygon points="78,40.8 80,38.6 80,40.8" fill="url(#mb-ruby-core-${uid})"/>
      <polygon points="78.8,40.4 80,39.2 80.8,40.3" fill="#ff8a80" opacity="0.76"/>
      <circle cx="79.5" cy="39.9" r="0.34" fill="#fff0ee" opacity="0.85"/>
    </g>
  </svg>`;
}

export function initSidebarFrames() {
  const menuBtn = document.querySelector(".menu-btn");
  if (menuBtn && !menuBtn.querySelector(".menu-btn-svg")) {
    menuBtn.insertAdjacentHTML("afterbegin", renderMenuBtnSVG("hdr"));
  }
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
