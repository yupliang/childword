/** Star glyph shared by scenes */
function starAt(x, y, learned) {
  if (!learned) return "";
  return `<text class="star-mark" x="${x}" y="${y}" text-anchor="middle">★</text>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderBodyScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");
  return `
<svg viewBox="0 0 320 480" role="img" aria-label="身体">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dff6ff"/>
      <stop offset="100%" stop-color="#fff6e4"/>
    </linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffd7b5"/>
      <stop offset="100%" stop-color="#f3b989"/>
    </linearGradient>
  </defs>
  <rect width="320" height="480" fill="url(#sky)"/>
  <ellipse cx="60" cy="70" rx="34" ry="18" fill="#fff" opacity="0.7"/>
  <ellipse cx="250" cy="50" rx="40" ry="20" fill="#fff" opacity="0.65"/>
  <ellipse cx="160" cy="430" rx="110" ry="22" fill="#c8e6c0"/>

  <!-- legs -->
  <g data-word="leg" class="hotspot ${a("leg")}">
    <rect x="126" y="292" width="28" height="78" rx="14" fill="url(#skin)"/>
    <rect x="166" y="292" width="28" height="78" rx="14" fill="url(#skin)"/>
    <rect x="118" y="288" width="84" height="90" fill="transparent"/>
  </g>
  ${starAt(160, 330, learned.has("leg"))}

  <!-- feet -->
  <g data-word="foot" class="hotspot ${a("foot")}">
    <ellipse cx="138" cy="380" rx="24" ry="14" fill="#5b4636"/>
    <ellipse cx="182" cy="380" rx="24" ry="14" fill="#5b4636"/>
    <rect x="110" y="360" width="100" height="40" fill="transparent"/>
  </g>
  ${starAt(160, 395, learned.has("foot"))}

  <!-- arms -->
  <g data-word="arm" class="hotspot ${a("arm")}">
    <rect x="78" y="188" width="26" height="86" rx="13" transform="rotate(18 91 231)" fill="url(#skin)"/>
    <rect x="216" y="188" width="26" height="86" rx="13" transform="rotate(-18 229 231)" fill="url(#skin)"/>
    <rect x="68" y="180" width="50" height="110" fill="transparent"/>
    <rect x="202" y="180" width="50" height="110" fill="transparent"/>
  </g>
  ${starAt(70, 220, learned.has("arm"))}

  <!-- hands -->
  <g data-word="hand" class="hotspot ${a("hand")}">
    <circle cx="72" cy="286" r="18" fill="url(#skin)"/>
    <circle cx="248" cy="286" r="18" fill="url(#skin)"/>
    <circle cx="72" cy="286" r="28" fill="transparent"/>
    <circle cx="248" cy="286" r="28" fill="transparent"/>
  </g>
  ${starAt(48, 286, learned.has("hand"))}

  <!-- torso -->
  <rect x="118" y="178" width="84" height="120" rx="28" fill="#3aa6a1"/>
  <circle cx="160" cy="210" r="8" fill="#fff6e4" opacity="0.5"/>

  <!-- head -->
  <g data-word="head" class="hotspot ${a("head")}">
    <circle cx="160" cy="118" r="58" fill="url(#skin)"/>
    <path d="M112 98 C120 62, 200 62, 208 98" fill="#5b4636"/>
    <circle cx="160" cy="118" r="66" fill="transparent"/>
  </g>
  ${starAt(160, 58, learned.has("head"))}

  <!-- ears -->
  <g data-word="ear" class="hotspot ${a("ear")}">
    <ellipse cx="100" cy="122" rx="12" ry="18" fill="url(#skin)"/>
    <ellipse cx="220" cy="122" rx="12" ry="18" fill="url(#skin)"/>
    <ellipse cx="100" cy="122" rx="22" ry="28" fill="transparent"/>
    <ellipse cx="220" cy="122" rx="22" ry="28" fill="transparent"/>
  </g>
  ${starAt(88, 100, learned.has("ear"))}

  <!-- eyes -->
  <g data-word="eye" class="hotspot ${a("eye")}">
    <ellipse cx="138" cy="112" rx="10" ry="12" fill="#fff"/>
    <ellipse cx="182" cy="112" rx="10" ry="12" fill="#fff"/>
    <circle cx="140" cy="114" r="5" fill="#2c3a44"/>
    <circle cx="184" cy="114" r="5" fill="#2c3a44"/>
    <rect x="122" y="96" width="76" height="36" rx="12" fill="transparent"/>
  </g>
  ${starAt(160, 96, learned.has("eye"))}

  <!-- nose -->
  <g data-word="nose" class="hotspot ${a("nose")}">
    <ellipse cx="160" cy="132" rx="9" ry="7" fill="#e39b72"/>
    <circle cx="160" cy="132" r="18" fill="transparent"/>
  </g>
  ${starAt(186, 132, learned.has("nose"))}

  <!-- mouth -->
  <g data-word="mouth" class="hotspot ${a("mouth")}">
    <path d="M144 150 Q160 164 176 150" fill="none" stroke="#c45d5d" stroke-width="5" stroke-linecap="round"/>
    <rect x="138" y="140" width="44" height="30" rx="12" fill="transparent"/>
  </g>
  ${starAt(160, 172, learned.has("mouth"))}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderClassroomScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");
  return `
<svg viewBox="0 0 320 480" role="img" aria-label="教室">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f3f7ea"/>
      <stop offset="100%" stop-color="#e7efd8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="480" fill="url(#wall)"/>
  <rect x="0" y="360" width="320" height="120" fill="#d8c3a5"/>
  <rect x="24" y="36" width="120" height="78" rx="8" fill="#9fd7ef" stroke="#7bb7cf" stroke-width="4"/>
  <rect x="188" y="40" width="108" height="72" rx="6" fill="#2f6f5e"/>
  <line x1="196" y1="64" x2="288" y2="64" stroke="#e8f6f1" stroke-width="3"/>
  <line x1="196" y1="84" x2="270" y2="84" stroke="#e8f6f1" stroke-width="3"/>

  <!-- desk (under items on the surface) -->
  <g data-word="desk" class="hotspot ${a("desk")}">
    <rect x="48" y="268" width="170" height="18" rx="4" fill="#c47a3a"/>
    <rect x="58" y="286" width="12" height="70" fill="#9a5c28"/>
    <rect x="196" y="286" width="12" height="70" fill="#9a5c28"/>
    <rect x="48" y="260" width="170" height="28" fill="transparent"/>
  </g>
  ${starAt(160, 258, learned.has("desk"))}

  <!-- chair (after desk so seat stays tappable) -->
  <g data-word="chair" class="hotspot ${a("chair")}">
    <rect x="56" y="292" width="70" height="14" rx="4" fill="#8b5a2b"/>
    <rect x="62" y="306" width="10" height="48" fill="#6e4520"/>
    <rect x="110" y="306" width="10" height="48" fill="#6e4520"/>
    <rect x="56" y="248" width="14" height="58" rx="3" fill="#8b5a2b"/>
    <rect x="52" y="292" width="78" height="62" fill="transparent"/>
    <rect x="48" y="240" width="28" height="60" fill="transparent"/>
  </g>
  ${starAt(90, 320, learned.has("chair"))}

  <!-- bag -->
  <g data-word="bag" class="hotspot ${a("bag")}">
    <rect x="236" y="286" width="58" height="52" rx="10" fill="#e4572e"/>
    <path d="M248 286 Q265 262 284 286" fill="none" stroke="#8c2f14" stroke-width="6" stroke-linecap="round"/>
    <rect x="252" y="304" width="26" height="14" rx="4" fill="#ffd166"/>
    <rect x="228" y="260" width="74" height="86" fill="transparent"/>
  </g>
  ${starAt(265, 270, learned.has("bag"))}

  <!-- book -->
  <g data-word="book" class="hotspot ${a("book")}">
    <rect x="78" y="242" width="54" height="38" rx="4" fill="#3d5a80"/>
    <rect x="78" y="242" width="8" height="38" fill="#293241"/>
    <line x1="94" y1="252" x2="122" y2="252" stroke="#e0fbfc" stroke-width="3"/>
    <line x1="94" y1="262" x2="118" y2="262" stroke="#e0fbfc" stroke-width="3"/>
    <rect x="70" y="230" width="70" height="55" fill="transparent"/>
  </g>
  ${starAt(105, 228, learned.has("book"))}

  <!-- pencil -->
  <g data-word="pencil" class="hotspot ${a("pencil")}">
    <g transform="translate(150 230) rotate(-28)">
      <rect x="0" y="0" width="78" height="14" rx="3" fill="#f4d35e"/>
      <polygon points="78,0 96,7 78,14" fill="#f2c4a0"/>
      <polygon points="90,4 96,7 90,10" fill="#333"/>
      <rect x="0" y="0" width="12" height="14" fill="#e63946"/>
    </g>
    <rect x="145" y="210" width="100" height="50" fill="transparent"/>
  </g>
  ${starAt(210, 220, learned.has("pencil"))}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderColorsScene(learned, activeId) {
  const swatches = [
    { id: "red", fill: "#e63946", x: 28, y: 40 },
    { id: "yellow", fill: "#f4d35e", x: 170, y: 40 },
    { id: "blue", fill: "#457b9d", x: 28, y: 180 },
    { id: "green", fill: "#2a9d8f", x: 170, y: 180 },
    { id: "white", fill: "#ffffff", x: 28, y: 320, cls: "white" },
    { id: "black", fill: "#1d3557", x: 170, y: 320 },
  ];

  const blocks = swatches
    .map((s) => {
      const active = activeId === s.id ? "is-active" : "";
      const cls = `color-swatch ${s.cls || ""} ${active}`.trim();
      return `
      <g data-word="${s.id}">
        <rect class="${cls}" x="${s.x}" y="${s.y}" width="122" height="110" rx="24" fill="${s.fill}"/>
        ${starAt(s.x + 61, s.y + 28, learned.has(s.id))}
      </g>`;
    })
    .join("");

  return `
<svg viewBox="0 0 320 480" role="img" aria-label="颜色">
  <rect width="320" height="480" fill="#fff8ef"/>
  <circle cx="40" cy="440" r="50" fill="#ffe0a8" opacity="0.45"/>
  <circle cx="290" cy="30" r="40" fill="#cdeedf" opacity="0.55"/>
  ${blocks}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderAnimalsScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");
  return `
<svg viewBox="0 0 320 480" role="img" aria-label="动物">
  <defs>
    <linearGradient id="ani-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c9ebff"/>
      <stop offset="100%" stop-color="#e8f7c8"/>
    </linearGradient>
  </defs>
  <rect width="320" height="480" fill="url(#ani-sky)"/>
  <ellipse cx="160" cy="430" rx="170" ry="70" fill="#8fce6b"/>
  <circle cx="260" cy="70" r="28" fill="#ffe08a"/>

  <!-- cat -->
  <g data-word="cat" class="hotspot ${a("cat")}">
    <ellipse cx="70" cy="200" rx="36" ry="28" fill="#f4a261"/>
    <circle cx="48" cy="176" r="8" fill="#f4a261"/>
    <circle cx="90" cy="176" r="8" fill="#f4a261"/>
    <circle cx="58" cy="196" r="4" fill="#2c3a44"/>
    <circle cx="82" cy="196" r="4" fill="#2c3a44"/>
    <path d="M70 204 L64 212 L76 212 Z" fill="#e76f51"/>
    <rect x="28" y="160" width="84" height="80" fill="transparent"/>
  </g>
  ${starAt(70, 152, learned.has("cat"))}

  <!-- dog -->
  <g data-word="dog" class="hotspot ${a("dog")}">
    <ellipse cx="220" cy="210" rx="40" ry="30" fill="#d4a373"/>
    <ellipse cx="188" cy="200" rx="10" ry="16" fill="#b08968"/>
    <ellipse cx="250" cy="200" rx="10" ry="16" fill="#b08968"/>
    <circle cx="208" cy="208" r="4" fill="#2c3a44"/>
    <circle cx="232" cy="208" r="4" fill="#2c3a44"/>
    <ellipse cx="220" cy="220" rx="8" ry="5" fill="#6d4c41"/>
    <rect x="176" y="170" width="90" height="80" fill="transparent"/>
  </g>
  ${starAt(220, 162, learned.has("dog"))}

  <!-- bird -->
  <g data-word="bird" class="hotspot ${a("bird")}">
    <ellipse cx="90" cy="300" rx="28" ry="20" fill="#4cc9f0"/>
    <circle cx="112" cy="292" r="12" fill="#4cc9f0"/>
    <polygon points="124,292 140,296 124,300" fill="#f4a261"/>
    <circle cx="116" cy="290" r="3" fill="#2c3a44"/>
    <path d="M70 300 Q78 286 90 300" fill="#4895ef"/>
    <rect x="55" y="270" width="90" height="60" fill="transparent"/>
  </g>
  ${starAt(90, 262, learned.has("bird"))}

  <!-- fish -->
  <g data-word="fish" class="hotspot ${a("fish")}">
    <ellipse cx="70" cy="390" rx="34" ry="18" fill="#80ed99"/>
    <polygon points="36,390 18,378 18,402" fill="#57cc99"/>
    <circle cx="88" cy="386" r="4" fill="#2c3a44"/>
    <rect x="14" y="360" width="100" height="55" fill="transparent"/>
  </g>
  ${starAt(70, 352, learned.has("fish"))}

  <!-- rabbit -->
  <g data-word="rabbit" class="hotspot ${a("rabbit")}">
    <ellipse cx="230" cy="320" rx="30" ry="26" fill="#f8edeb"/>
    <ellipse cx="214" cy="278" rx="8" ry="24" fill="#f8edeb"/>
    <ellipse cx="246" cy="278" rx="8" ry="24" fill="#f8edeb"/>
    <ellipse cx="214" cy="278" rx="4" ry="14" fill="#f9c5d1"/>
    <ellipse cx="246" cy="278" rx="4" ry="14" fill="#f9c5d1"/>
    <circle cx="220" cy="316" r="3.5" fill="#2c3a44"/>
    <circle cx="240" cy="316" r="3.5" fill="#2c3a44"/>
    <ellipse cx="230" cy="328" rx="6" ry="4" fill="#f9c5d1"/>
    <rect x="196" y="250" width="70" height="100" fill="transparent"/>
  </g>
  ${starAt(230, 244, learned.has("rabbit"))}

  <!-- duck -->
  <g data-word="duck" class="hotspot ${a("duck")}">
    <ellipse cx="230" cy="400" rx="34" ry="22" fill="#fee440"/>
    <circle cx="258" cy="386" r="14" fill="#fee440"/>
    <polygon points="270,386 292,390 270,396" fill="#f4a261"/>
    <circle cx="262" cy="384" r="3" fill="#2c3a44"/>
    <rect x="190" y="360" width="110" height="70" fill="transparent"/>
  </g>
  ${starAt(230, 352, learned.has("duck"))}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderFoodScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");
  return `
<svg viewBox="0 0 320 480" role="img" aria-label="食物">
  <rect width="320" height="480" fill="#fff4e6"/>
  <rect x="20" y="200" width="280" height="200" rx="18" fill="#d4a373"/>
  <rect x="32" y="212" width="256" height="160" rx="12" fill="#e6ccb2"/>
  <circle cx="50" cy="70" r="36" fill="#ffd6a5" opacity="0.5"/>
  <circle cx="280" cy="100" r="28" fill="#bde0fe" opacity="0.45"/>

  <!-- apple -->
  <g data-word="apple" class="hotspot ${a("apple")}">
    <circle cx="90" cy="160" r="36" fill="#e63946"/>
    <path d="M90 130 Q96 118 104 124" fill="none" stroke="#2a9d8f" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="100" cy="128" rx="10" ry="6" fill="#2a9d8f"/>
    <circle cx="90" cy="160" r="44" fill="transparent"/>
  </g>
  ${starAt(90, 112, learned.has("apple"))}

  <!-- banana -->
  <g data-word="banana" class="hotspot ${a("banana")}">
    <path d="M180 130 Q230 150 236 200 Q210 170 170 155 Z" fill="#fee440"/>
    <path d="M186 136 Q220 152 228 188" fill="none" stroke="#f4a261" stroke-width="3"/>
    <rect x="160" y="120" width="90" height="95" fill="transparent"/>
  </g>
  ${starAt(210, 118, learned.has("banana"))}

  <!-- bread -->
  <g data-word="bread" class="hotspot ${a("bread")}">
    <ellipse cx="100" cy="280" rx="48" ry="28" fill="#f4d35e"/>
    <ellipse cx="100" cy="272" rx="40" ry="18" fill="#fff3b0"/>
    <rect x="50" y="248" width="100" height="65" fill="transparent"/>
  </g>
  ${starAt(100, 240, learned.has("bread"))}

  <!-- egg -->
  <g data-word="egg" class="hotspot ${a("egg")}">
    <ellipse cx="220" cy="280" rx="28" ry="36" fill="#fffef7" stroke="#e9ecef" stroke-width="3"/>
    <ellipse cx="220" cy="286" rx="14" ry="10" fill="#fee440"/>
    <rect x="184" y="236" width="72" height="85" fill="transparent"/>
  </g>
  ${starAt(220, 232, learned.has("egg"))}

  <!-- milk -->
  <g data-word="milk" class="hotspot ${a("milk")}">
    <rect x="68" y="340" width="44" height="70" rx="8" fill="#f8f9fa" stroke="#adb5bd" stroke-width="3"/>
    <rect x="68" y="340" width="44" height="18" rx="6" fill="#4cc9f0"/>
    <rect x="78" y="366" width="24" height="30" rx="4" fill="#e9ecef"/>
    <rect x="56" y="328" width="68" height="92" fill="transparent"/>
  </g>
  ${starAt(90, 322, learned.has("milk"))}

  <!-- water -->
  <g data-word="water" class="hotspot ${a("water")}">
    <path d="M190 350 L205 420 L255 420 L270 350 Z" fill="#90e0ef" stroke="#48cae4" stroke-width="3"/>
    <ellipse cx="230" cy="350" rx="40" ry="10" fill="#caf0f8" stroke="#48cae4" stroke-width="3"/>
    <rect x="180" y="336" width="100" height="96" fill="transparent"/>
  </g>
  ${starAt(230, 328, learned.has("water"))}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderFamilyScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");

  function person(opts) {
    const { id, x, scale, skin, hair, shirt, pants, hairExtra = "" } = opts;
    return `
    <g data-word="${id}" class="hotspot ${a(id)}" transform="translate(${x} 0) scale(${scale})">
      <circle cx="40" cy="70" r="28" fill="${skin}"/>
      ${hairExtra}
      <circle cx="30" cy="68" r="4" fill="#2c3a44"/>
      <circle cx="50" cy="68" r="4" fill="#2c3a44"/>
      <path d="M30 82 Q40 90 50 82" fill="none" stroke="#c45d5d" stroke-width="3" stroke-linecap="round"/>
      <rect x="22" y="100" width="36" height="50" rx="12" fill="${shirt}"/>
      <rect x="24" y="148" width="14" height="36" rx="6" fill="${pants}"/>
      <rect x="42" y="148" width="14" height="36" rx="6" fill="${pants}"/>
      <rect x="8" y="40" width="64" height="160" fill="transparent"/>
    </g>
    ${starAt(x + 40 * scale, 36 * scale + (scale < 1 ? 40 : 18), learned.has(id))}`;
  }

  return `
<svg viewBox="0 0 320 480" role="img" aria-label="家人">
  <defs>
    <linearGradient id="fam-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#eef6ff"/>
      <stop offset="100%" stop-color="#fff0e0"/>
    </linearGradient>
  </defs>
  <rect width="320" height="480" fill="url(#fam-bg)"/>
  <ellipse cx="160" cy="430" rx="140" ry="28" fill="#e9d5c0"/>

  ${person({
    id: "grandpa",
    x: 8,
    scale: 0.92,
    skin: "#f3b989",
    hair: "#cfd8dc",
    shirt: "#90a4ae",
    pants: "#546e7a",
    hairExtra: `<path d="M16 62 C22 40, 58 40, 64 62" fill="#cfd8dc"/><rect x="24" y="58" width="32" height="6" rx="2" fill="#90a4ae"/>`,
  })}
  ${person({
    id: "mom",
    x: 68,
    scale: 0.95,
    skin: "#f3b989",
    hair: "#5d4037",
    shirt: "#e76f51",
    pants: "#264653",
    hairExtra: `<path d="M14 68 C20 38, 60 38, 66 68" fill="#5d4037"/><ellipse cx="18" cy="88" rx="8" ry="16" fill="#5d4037"/><ellipse cx="62" cy="88" rx="8" ry="16" fill="#5d4037"/>`,
  })}
  ${person({
    id: "baby",
    x: 128,
    scale: 0.72,
    skin: "#ffd7b5",
    hair: "#f3b989",
    shirt: "#fee440",
    pants: "#4cc9f0",
    hairExtra: `<circle cx="28" cy="50" r="4" fill="#f3b989"/><circle cx="52" cy="50" r="4" fill="#f3b989"/>`,
  })}
  ${person({
    id: "dad",
    x: 178,
    scale: 0.98,
    skin: "#e0ac69",
    hair: "#3e2723",
    shirt: "#457b9d",
    pants: "#1d3557",
    hairExtra: `<path d="M16 62 C24 42, 56 42, 64 62" fill="#3e2723"/>`,
  })}
  ${person({
    id: "grandma",
    x: 242,
    scale: 0.9,
    skin: "#f3b989",
    hair: "#eceff1",
    shirt: "#bde0fe",
    pants: "#7b68a6",
    hairExtra: `<path d="M16 64 C24 42, 56 42, 64 64" fill="#eceff1"/><circle cx="40" cy="78" r="3" fill="#e76f51"/>`,
  })}
</svg>`;
}

export const sceneRenderers = {
  body: renderBodyScene,
  classroom: renderClassroomScene,
  colors: renderColorsScene,
  animals: renderAnimalsScene,
  food: renderFoodScene,
  family: renderFamilyScene,
};

export function categoryIcon(id) {
  if (id === "body") {
    return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="18" fill="#d8f0eb"/><circle cx="36" cy="24" r="12" fill="#f3b989"/><rect x="26" y="36" width="20" height="22" rx="8" fill="#3aa6a1"/></svg>`;
  }
  if (id === "classroom") {
    return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="18" fill="#ffe8c8"/><rect x="16" y="34" width="40" height="8" rx="2" fill="#c47a3a"/><rect x="20" y="42" width="6" height="14" fill="#9a5c28"/><rect x="46" y="42" width="6" height="14" fill="#9a5c28"/><rect x="24" y="24" width="16" height="12" rx="2" fill="#3d5a80"/></svg>`;
  }
  if (id === "colors") {
    return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="18" fill="#eef2ff"/><circle cx="26" cy="28" r="12" fill="#e63946"/><circle cx="46" cy="28" r="12" fill="#f4d35e"/><circle cx="26" cy="48" r="12" fill="#457b9d"/><circle cx="46" cy="48" r="12" fill="#2a9d8f"/></svg>`;
  }
  if (id === "animals") {
    return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="18" fill="#e8f7c8"/><ellipse cx="28" cy="40" rx="14" ry="11" fill="#f4a261"/><circle cx="22" cy="38" r="2" fill="#2c3a44"/><ellipse cx="50" cy="38" rx="12" ry="16" fill="#fee440"/><circle cx="54" cy="34" r="2" fill="#2c3a44"/></svg>`;
  }
  if (id === "food") {
    return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="18" fill="#ffe8c8"/><circle cx="28" cy="34" r="14" fill="#e63946"/><path d="M42 28 Q58 36 56 52 Q46 42 40 38 Z" fill="#fee440"/></svg>`;
  }
  return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="18" fill="#eef6ff"/><circle cx="26" cy="30" r="10" fill="#f3b989"/><circle cx="46" cy="30" r="10" fill="#e0ac69"/><circle cx="36" cy="48" r="8" fill="#ffd7b5"/><rect x="18" y="40" width="16" height="18" rx="6" fill="#e76f51"/><rect x="38" y="40" width="16" height="18" rx="6" fill="#457b9d"/></svg>`;
}
