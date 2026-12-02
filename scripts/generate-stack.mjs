// Builds the "What I work with" icon rows: one SVG per group in assets/stack/.
// Icons come from skillicons.dev; tools it lacks are drawn as matching tiles
// from Simple Icons logos. Needs network. Usage: node scripts/generate-stack.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const OUT = "assets/stack";
const TILE = "#242938"; // skillicons' dark tile colour
const STEP = 300; // skillicons' tile pitch (256 tile + 44 gap)

// "skill:<id>" = skillicons.dev, "si:<slug>:<hex colour>" = Simple Icons on a matching tile.
const groups = {
  backend: ["skill:php", "skill:laravel", "skill:ts", "skill:nestjs", "skill:nodejs", "skill:express", "si:fastify:ffffff"],
  data: ["skill:mysql", "skill:postgres", "skill:prisma", "skill:sequelize", "skill:redis"],
  realtime: ["si:socketdotio:ffffff", "si:telegram:26a5e4"],
  frontend: ["skill:vue", "skill:vuetify", "skill:react", "skill:tailwind", "skill:bootstrap", "skill:jquery"],
  infra: ["skill:debian", "skill:docker", "skill:nginx", "skill:cloudflare", "si:tailscale:ffffff", "skill:grafana", "skill:kafka", "si:rancher:2fa4e7", "skill:git"],
  devices: ["si:espressif:e7352c", "skill:arduino", "skill:python", "skill:tensorflow"],
};

async function text(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

/** Returns a 256×256 <svg> tile, or throws if the icon doesn't exist. */
async function tile(spec) {
  const [src, id, colour] = spec.split(":");
  if (src === "skill") {
    const svg = await text(`https://skillicons.dev/icons?i=${id}`);
    const inner = svg.match(/<g transform="translate\(0, 0\)">\s*([\s\S]*)<\/g>\s*<\/svg>\s*$/);
    if (!inner || !inner[1].includes("<rect")) throw new Error(`skillicons has no icon "${id}"`);
    return inner[1].trim();
  }
  const svg = await text(`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${id}.svg`);
  const d = svg.match(/<path d="([^"]+)"/)[1];
  // 24×24 logo scaled to 144px, centred on the tile.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><rect width="256" height="256" rx="60" fill="${TILE}"/><g transform="translate(56 56) scale(6)"><path fill="#${colour}" d="${d}"/></g></svg>`;
}

/** Prefix ids so gradients from different icons don't collide in one file. */
function scope(svg, n) {
  return svg
    .replace(/\bid="([^"]+)"/g, `id="i${n}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#i${n}-$1)`)
    .replace(/href="#([^"]+)"/g, `href="#i${n}-$1"`);
}

mkdirSync(OUT, { recursive: true });
let n = 0;
for (const [name, specs] of Object.entries(groups)) {
  const tiles = [];
  for (const spec of specs) tiles.push(scope(await tile(spec), n++));
  const w = specs.length * STEP - (STEP - 256);
  const body = tiles.map((t, i) => `<g transform="translate(${i * STEP} 0)">${t}</g>`).join("\n");
  const label = specs.map((s) => s.split(":")[1]).join(", ");
  writeFileSync(
    `${OUT}/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w * 48 / 256}" height="48" viewBox="0 0 ${w} 256" role="img" aria-label="${label}">\n${body}\n</svg>\n`,
  );
  console.log(`${name}: ${specs.length} icons`);
}
