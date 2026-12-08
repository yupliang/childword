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
  const tile = 88;
  const items = [
    { id: "head", x: 22, y: 52 },
    { id: "eye", x: 116, y: 52 },
    { id: "ear", x: 210, y: 52 },
    { id: "nose", x: 22, y: 172 },
    { id: "mouth", x: 116, y: 172 },
    { id: "hand", x: 210, y: 172 },
    { id: "arm", x: 22, y: 292 },
    { id: "leg", x: 116, y: 292 },
    { id: "foot", x: 210, y: 292 },
  ];

  const tiles = items
    .map((item) => {
      const active = a(item.id);
      return `
      <g data-word="${item.id}" class="hotspot food-tile ${active}">
        <rect x="${item.x - 4}" y="${item.y - 4}" width="${tile + 8}" height="${tile + 8}" rx="16" fill="#fffaf3" stroke="rgba(28,42,51,0.06)" stroke-width="2"/>
        <image href="assets/body/${item.id}.png" x="${item.x}" y="${item.y}" width="${tile}" height="${tile}" preserveAspectRatio="xMidYMid meet"/>
        <rect x="${item.x - 4}" y="${item.y - 4}" width="${tile + 8}" height="${tile + 8}" rx="16" fill="transparent"/>
      </g>
      ${starAt(item.x + tile - 6, item.y + 12, learned.has(item.id))}`;
    })
    .join("");

  return `
<svg viewBox="0 0 320 480" role="img" aria-label="身体">
  <rect width="320" height="480" fill="#dff6ff"/>
  <circle cx="40" cy="48" r="34" fill="#fff" opacity="0.55"/>
  <circle cx="290" cy="80" r="26" fill="#ffe8a8" opacity="0.45"/>
  <rect x="12" y="36" width="296" height="400" rx="22" fill="#3aa6a1"/>
  <rect x="20" y="44" width="280" height="384" rx="16" fill="#d8f0eb"/>
  ${tiles}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderClassroomScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");
  const tile = 112;
  const items = [
    { id: "desk", x: 36, y: 56 },
    { id: "chair", x: 172, y: 56 },
    { id: "book", x: 36, y: 196 },
    { id: "pencil", x: 172, y: 196 },
    { id: "bag", x: 104, y: 336 },
  ];

  const tiles = items
    .map((item) => {
      const active = a(item.id);
      return `
      <g data-word="${item.id}" class="hotspot food-tile ${active}">
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="#fffaf3" stroke="rgba(28,42,51,0.06)" stroke-width="2"/>
        <image href="assets/classroom/${item.id}.png" x="${item.x}" y="${item.y}" width="${tile}" height="${tile}" preserveAspectRatio="xMidYMid meet"/>
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="transparent"/>
      </g>
      ${starAt(item.x + tile - 8, item.y + 14, learned.has(item.id))}`;
    })
    .join("");

  return `
<svg viewBox="0 0 320 480" role="img" aria-label="教室">
  <rect width="320" height="480" fill="#f3f7ea"/>
  <circle cx="40" cy="48" r="34" fill="#9fd7ef" opacity="0.45"/>
  <circle cx="290" cy="80" r="26" fill="#ffe8c8" opacity="0.5"/>
  <rect x="14" y="40" width="292" height="420" rx="22" fill="#c4a574"/>
  <rect x="24" y="50" width="272" height="400" rx="16" fill="#efe4d0"/>
  ${tiles}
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
  const tile = 112;
  const items = [
    { id: "cat", x: 36, y: 56 },
    { id: "dog", x: 172, y: 56 },
    { id: "bird", x: 36, y: 196 },
    { id: "fish", x: 172, y: 196 },
    { id: "rabbit", x: 36, y: 336 },
    { id: "duck", x: 172, y: 336 },
  ];

  const tiles = items
    .map((item) => {
      const active = a(item.id);
      return `
      <g data-word="${item.id}" class="hotspot food-tile ${active}">
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="#fffaf3" stroke="rgba(28,42,51,0.06)" stroke-width="2"/>
        <image href="assets/animals/${item.id}.png" x="${item.x}" y="${item.y}" width="${tile}" height="${tile}" preserveAspectRatio="xMidYMid meet"/>
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="transparent"/>
      </g>
      ${starAt(item.x + tile - 8, item.y + 14, learned.has(item.id))}`;
    })
    .join("");

  return `
<svg viewBox="0 0 320 480" role="img" aria-label="动物">
  <rect width="320" height="480" fill="#e8f7c8"/>
  <circle cx="40" cy="48" r="34" fill="#ffe08a" opacity="0.55"/>
  <circle cx="290" cy="80" r="26" fill="#bde0fe" opacity="0.45"/>
  <rect x="14" y="40" width="292" height="420" rx="22" fill="#7cbc5e"/>
  <rect x="24" y="50" width="272" height="400" rx="16" fill="#d7efc0"/>
  ${tiles}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderFoodScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");
  const tile = 112;
  const items = [
    { id: "apple", x: 36, y: 56 },
    { id: "banana", x: 172, y: 56 },
    { id: "bread", x: 36, y: 196 },
    { id: "egg", x: 172, y: 196 },
    { id: "milk", x: 36, y: 336 },
    { id: "water", x: 172, y: 336 },
  ];

  const tiles = items
    .map((item) => {
      const active = a(item.id);
      return `
      <g data-word="${item.id}" class="hotspot food-tile ${active}">
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="#fffaf3" stroke="rgba(28,42,51,0.06)" stroke-width="2"/>
        <image href="assets/food/${item.id}.png" x="${item.x}" y="${item.y}" width="${tile}" height="${tile}" preserveAspectRatio="xMidYMid meet"/>
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="transparent"/>
      </g>
      ${starAt(item.x + tile - 8, item.y + 14, learned.has(item.id))}`;
    })
    .join("");

  return `
<svg viewBox="0 0 320 480" role="img" aria-label="食物">
  <rect width="320" height="480" fill="#fff4e6"/>
  <circle cx="40" cy="48" r="34" fill="#ffd6a5" opacity="0.45"/>
  <circle cx="290" cy="80" r="26" fill="#bde0fe" opacity="0.4"/>
  <rect x="14" y="40" width="292" height="420" rx="22" fill="#c48a4a"/>
  <rect x="24" y="50" width="272" height="400" rx="16" fill="#e8c9a0"/>
  ${tiles}
</svg>`;
}

/**
 * @param {Set<string>} learned
 * @param {string | null} activeId
 */
export function renderFamilyScene(learned, activeId) {
  const a = (id) => (activeId === id ? "is-active" : "");
  const tile = 112;
  const items = [
    { id: "mom", x: 36, y: 56 },
    { id: "dad", x: 172, y: 56 },
    { id: "grandpa", x: 36, y: 196 },
    { id: "grandma", x: 172, y: 196 },
    { id: "baby", x: 104, y: 336 },
  ];

  const tiles = items
    .map((item) => {
      const active = a(item.id);
      return `
      <g data-word="${item.id}" class="hotspot food-tile ${active}">
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="#fffaf3" stroke="rgba(28,42,51,0.06)" stroke-width="2"/>
        <image href="assets/family/${item.id}.png" x="${item.x}" y="${item.y}" width="${tile}" height="${tile}" preserveAspectRatio="xMidYMid meet"/>
        <rect x="${item.x - 6}" y="${item.y - 6}" width="${tile + 12}" height="${tile + 12}" rx="18" fill="transparent"/>
      </g>
      ${starAt(item.x + tile - 8, item.y + 14, learned.has(item.id))}`;
    })
    .join("");

  return `
<svg viewBox="0 0 320 480" role="img" aria-label="家人">
  <rect width="320" height="480" fill="#eef6ff"/>
  <circle cx="40" cy="48" r="34" fill="#ffd6a5" opacity="0.45"/>
  <circle cx="290" cy="80" r="26" fill="#bde0fe" opacity="0.4"/>
  <rect x="14" y="40" width="292" height="420" rx="22" fill="#c9b8a4"/>
  <rect x="24" y="50" width="272" height="400" rx="16" fill="#f3e6d8"/>
  ${tiles}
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
