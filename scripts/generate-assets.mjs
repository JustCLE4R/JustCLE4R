// Generates the profile README's SVGs in the portfolio's design language.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Usage: node scripts/generate-assets.mjs [outDir]   (default: assets)
const out = process.argv[2] ?? "assets";
mkdirSync(out, { recursive: true });

const themes = {
  light: { paper: "#efefea", paper2: "#e5e6df", ink: "#121411", ink2: "#3c4039", muted: "#5d6159", rule: "#cfd2c8", ruleStrong: "#9ea397", signal: "#ee5112", signalInk: "#b83e0c" },
  dark: { paper: "#0f110f", paper2: "#171a17", ink: "#ecede7", ink2: "#c4c7bd", muted: "#9a9e94", rule: "#2b2f2a", ruleStrong: "#535950", signal: "#ff6a2e", signalInk: "#ff8e5e" },
};

const SANS = `'Schibsted Grotesk', 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif`;
const MONO = `'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const baseStyle = (t) => `
  .sans { font-family: ${SANS}; }
  .mono { font-family: ${MONO}; }
  .ink { fill: ${t.ink}; } .ink2 { fill: ${t.ink2}; } .muted { fill: ${t.muted}; } .sig { fill: ${t.signalInk}; }
  .rise { opacity: 0; animation: rise .9s cubic-bezier(.2,.7,.2,1) forwards; }
  @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .pulse { animation: travel var(--dur) cubic-bezier(.45,0,.55,1) infinite; }
  @keyframes travel { 0% { transform: translateX(0); opacity: 0; } 6% { opacity: 1; } 94% { opacity: 1; } 100% { transform: translateX(var(--dist)); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .rise { animation: none; opacity: 1; } .pulse { display: none; } }
`;

/** A station dot: mine = filled, shared = half, external = hollow. */
function station(x, y, kind, t, r = 7) {
  const hollow = `<circle cx="${x}" cy="${y}" r="${r}" fill="${t.paper}" stroke="${kind === "external" ? t.ink : t.signal}" stroke-width="2"/>`;
  if (kind === "mine") return `<circle cx="${x}" cy="${y}" r="${r}" fill="${t.signal}" stroke="${t.signal}" stroke-width="2"/>`;
  if (kind === "shared")
    return `${hollow}<path d="M ${x} ${y - r} A ${r} ${r} 0 0 0 ${x} ${y + r} Z" fill="${t.signal}"/>`;
  return hollow;
}

/** The route line: ink rule with a pulse travelling from the first to the last station. */
function routeLine(x1, x2, y, t, dur) {
  const dist = x2 - x1;
  return `
  <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${t.ink}" stroke-width="2"/>
  <g style="--dist:${dist}px; --dur:${dur}s">
    <g class="pulse">
      <circle cx="${x1}" cy="${y}" r="11" fill="${t.signal}" opacity=".18"/>
      <circle cx="${x1}" cy="${y}" r="4.5" fill="${t.signal}"/>
    </g>
  </g>`;
}

// ---------- Header ----------
function header(t) {
  const W = 1000, H = 340;
  const stations = [
    { label: "Something happens", tech: "sensors · logs · forms", kind: "external" },
    { label: "Captured", tech: "firmware · watchers", kind: "mine" },
    { label: "Made sense of", tech: "APIs · rules · queues", kind: "mine" },
    { label: "Shown", tech: "dashboards · alerts", kind: "mine" },
    { label: "Someone acts", tech: "people · decisions", kind: "external" },
  ];
  const x1 = 70, x2 = W - 70, y = 258;
  const step = (x2 - x1) / (stations.length - 1);
  const dots = stations
    .map((s, i) => {
      const x = x1 + i * step;
      const anchor = i === 0 ? "start" : i === stations.length - 1 ? "end" : "middle";
      const tx = i === 0 ? x - 7 : i === stations.length - 1 ? x + 7 : x;
      return `${station(x, y, s.kind, t)}
      <text x="${tx}" y="${y + 30}" text-anchor="${anchor}" class="sans ink" font-size="15" font-weight="600">${esc(s.label)}</text>
      <text x="${tx}" y="${y + 49}" text-anchor="${anchor}" class="mono muted" font-size="12">${esc(s.tech)}</text>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
  <title id="t">Dimas Yudistira: full-stack developer, backend-first</title>
  <desc id="d">Software, systems, and the problems between them. A route from where something happens to where someone can act on it.</desc>
  <style>${baseStyle(t)}</style>
  <rect width="${W}" height="${H}" rx="14" fill="${t.paper}"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${t.rule}"/>

  <g class="rise" style="animation-delay:.05s">
    <text x="70" y="62" class="mono muted" font-size="13" letter-spacing=".08em">(00)  JUSTCLE4R · INDONESIA</text>
    <text x="${W - 70}" y="62" text-anchor="end" class="mono muted" font-size="13" letter-spacing=".08em">YUDISTIRA.DEV</text>
    <line x1="70" y1="78" x2="${W - 70}" y2="78" stroke="${t.ink}" stroke-width="1.5"/>
  </g>
  <g class="rise" style="animation-delay:.2s">
    <text x="66" y="150" class="sans ink" font-size="64" font-weight="700" letter-spacing="-2.6">Dimas Yudistira</text>
  </g>
  <g class="rise" style="animation-delay:.35s">
    <text x="70" y="186" class="sans ink2" font-size="21">Full-stack developer, backend-first. <tspan class="sig" font-weight="600">Software, systems, and the problems between them.</tspan></text>
  </g>
  <g class="rise" style="animation-delay:.55s">
    ${routeLine(x1, x2, y, t, 5.5)}
    ${dots}
  </g>
</svg>`;
}

// ---------- Project route cards ----------
const projects = [
  {
    slug: "weather-station", num: "01", name: "Weather station", category: "BACHELOR'S THESIS · IOT · ML", period: "2024 – 2025",
    stations: [
      { label: "Sensors", tech: "DHT22 · rain gauge", kind: "external" },
      { label: "ESP32 firmware", tech: "Arduino · HTTP POST", kind: "mine" },
      { label: "Express API", tech: "Sequelize · MySQL", kind: "mine" },
      { label: "Forecast", tech: "Python · TensorFlow", kind: "mine" },
      { label: "Dashboard", tech: "Vue 3 · Socket.IO", kind: "mine" },
    ],
  },
  {
    slug: "telehook", num: "02", name: "teleHook", category: "BACKEND TOOLING", period: "2026",
    stations: [
      { label: "telehook-watch", tech: "Bash · systemd timer", kind: "mine" },
      { label: "curl", tech: "multipart/form-data", kind: "external" },
      { label: "teleHook API", tech: "NestJS · /api/send", kind: "mine" },
      { label: "Telegram Bot API", tech: "message · photo · doc", kind: "external" },
      { label: "Chat", tech: "person or group", kind: "external" },
    ],
  },
  {
    slug: "minestatus", num: "03", name: "minestatus", category: "REAL-TIME WEB APPLICATION", period: "2025 – 2026",
    stations: [
      { label: "Paper server", tech: "Minecraft · mcMMO", kind: "external" },
      { label: "Log watcher", tech: "chokidar", kind: "mine" },
      { label: "Express backend", tech: "RCON · Sequelize", kind: "mine" },
      { label: "Socket.IO", tech: "WebSocket", kind: "external" },
      { label: "Dashboard", tech: "Vue 3 · Pinia", kind: "mine" },
    ],
  },
  {
    slug: "tracer-study", num: "04", name: "Tracer Study", category: "INSTITUTIONAL WEB APPLICATION", period: "2024 – 2025",
    stations: [
      { label: "Graduates & employers", tech: "web forms", kind: "external" },
      { label: "Laravel app", tech: "Laravel 11 · Blade", kind: "shared" },
      { label: "MySQL", tech: "Eloquent", kind: "external" },
      { label: "Import & export", tech: "Laravel Excel", kind: "shared" },
      { label: "Reports", tech: "JSON API · charts", kind: "shared" },
    ],
  },
];

function card(p, t) {
  const W = 1000, H = 190;
  const x1 = 120, x2 = W - 120, y = 112;
  const step = (x2 - x1) / (p.stations.length - 1);
  const dots = p.stations
    .map((s, i) => {
      const x = x1 + i * step;
      return `${station(x, y, s.kind, t)}
      <text x="${x}" y="${y + 30}" text-anchor="middle" class="sans ink" font-size="15" font-weight="600">${esc(s.label)}</text>
      <text x="${x}" y="${y + 49}" text-anchor="middle" class="mono muted" font-size="12">${esc(s.tech)}</text>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
  <title id="t">${esc(p.name)}: ${p.stations.map((s) => esc(s.label)).join(" → ")}</title>
  <style>${baseStyle(t)}</style>
  <rect width="${W}" height="${H}" rx="14" fill="${t.paper}"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${t.rule}"/>
  <text x="40" y="46" class="mono sig" font-size="13" letter-spacing=".06em">(${p.num})</text>
  <text x="84" y="47" class="sans ink" font-size="22" font-weight="700" letter-spacing="-.4">${esc(p.name)}</text>
  <text x="${W - 40}" y="46" text-anchor="end" class="mono muted" font-size="12" letter-spacing=".08em">${esc(p.category)}  ·  ${esc(p.period)}</text>
  ${routeLine(x1, x2, y, t, 4.5)}
  ${dots}
</svg>`;
}

// ---------- Legend ----------
function legend(t) {
  const W = 1000, H = 44;
  const items = [
    ["mine", "Built by me"],
    ["shared", "Built with a collaborator"],
    ["external", "Hardware, services and tools it connects to"],
  ];
  let x = 24;
  const parts = items.map(([k, label]) => {
    const g = `${station(x, 22, k, t, 6)}<text x="${x + 16}" y="27" class="mono muted" font-size="13">${esc(label)}</text>`;
    x += 44 + label.length * 7.85;
    return g;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Legend: filled dot built by me, half-filled built with a collaborator, hollow is hardware, services and tools it connects to">
  <style>${baseStyle(t)}</style>${parts.join("")}</svg>`;
}

for (const [mode, t] of Object.entries(themes)) {
  writeFileSync(join(out, `header-${mode}.svg`), header(t));
  writeFileSync(join(out, `legend-${mode}.svg`), legend(t));
  for (const p of projects) writeFileSync(join(out, `route-${p.slug}-${mode}.svg`), card(p, t));
}
console.log("ok");
