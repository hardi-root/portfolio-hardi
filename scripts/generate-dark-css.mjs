/*
  Génère src/styles/dark.css : les couleurs du mode sombre.

  Le site utilise des classes Tailwind "claires" (bg-white, text-gray-900,
  bg-indigo-50...). Ce script parcourt src/ et crée, pour chaque classe de
  couleur trouvée, son équivalent sombre sous la classe .dark.

  À relancer si vous ajoutez de nouvelles couleurs :
      node scripts/generate-dark-css.mjs
*/
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const PALETTE = {
  indigo: { 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1' },
  purple: { 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7' },
  pink: { 300: '#f9a8d4', 400: '#f472b6', 500: '#ec4899' },
  cyan: { 300: '#67e8f9', 400: '#22d3ee', 500: '#06b6d4' },
  blue: { 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6' },
  green: { 300: '#86efac', 400: '#4ade80', 500: '#22c55e' },
  red: { 300: '#fca5a5', 400: '#f87171', 500: '#ef4444' },
  emerald: { 300: '#6ee7b7', 400: '#34d399', 500: '#10b981' },
  sky: { 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9' },
  orange: { 300: '#fdba74', 400: '#fb923c', 500: '#f97316' },
  yellow: { 300: '#fde047', 400: '#facc15', 500: '#eab308' },
  amber: { 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b' },
  teal: { 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6' },
  violet: { 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6' },
  rose: { 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e' },
};

/* Surfaces et textes du thème sombre (contrastes WCAG AA sur #0b1222 / #111a2e) */
const D = {
  page: '#0b1222',
  surface: '#111a2e',
  surface2: '#1a2440',
  surface3: '#243049',
  border: '#1f2a44',
  border2: '#2d3a58',
};

const GRAY_TEXT = { 900: '#f1f5f9', 800: '#e2e8f0', 700: '#cbd5e1', 600: '#aab6c9', 500: '#94a3b8', 400: '#7d8aa1' };

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgba = (h, a) => `rgba(${hexToRgb(h).join(', ')}, ${a})`;
const mix = (h, pct) => {
  // mélange d'une couleur avec le fond sombre de la page
  const [r1, g1, b1] = hexToRgb(h);
  const [r2, g2, b2] = hexToRgb(D.page);
  const m = (a, b) => Math.round(a * pct + b * (1 - pct));
  return `rgb(${m(r1, r2)}, ${m(g1, g2)}, ${m(b1, b2)})`;
};

/* Renvoie la déclaration CSS sombre pour une classe (sans variante), ou null */
function darkDecl(cls, hover) {
  let m;
  // ----- gris / blanc -----
  if (cls === 'bg-white') return `background-color: ${hover ? D.surface2 : D.surface}`;
  if ((m = cls.match(/^bg-white\/(\d+)$/))) {
    const a = +m[1];
    if (a >= 50) return `background-color: ${rgba(D.surface, a / 100)}`;
    return null; // voiles blancs sur fonds colorés : inchangés
  }
  if ((m = cls.match(/^bg-(gray|slate)-(\d+)$/))) {
    const s = +m[2];
    if (s <= 50) return `background-color: ${D.page}`;
    if (s <= 100) return `background-color: ${hover ? D.surface3 : D.surface2}`;
    if (s <= 200) return `background-color: ${hover ? '#2a3754' : D.surface3}`;
    if (s >= 800) return `background-color: #334155`;
    return null;
  }
  if ((m = cls.match(/^text-(gray|slate)-(\d+)$/))) {
    const s = +m[2];
    if (hover && s >= 800) return `color: #ffffff`;
    const key = Math.max(400, Math.min(900, s === 800 ? 800 : s));
    return GRAY_TEXT[key] ? `color: ${GRAY_TEXT[key]}` : null;
  }
  if ((m = cls.match(/^border-(gray|slate)-(\d+)$/))) {
    const s = +m[2];
    if (s <= 200) return `border-color: ${D.border}`;
    if (s <= 400) return `border-color: ${D.border2}`;
    return `border-color: #64748b`;
  }
  if (cls === 'border-white') return `border-color: ${D.surface}`;
  if ((m = cls.match(/^border-white\/(\d+)$/)) && +m[1] >= 40) return `border-color: rgba(255, 255, 255, 0.08)`;
  if ((m = cls.match(/^from-(gray|slate)-50$/))) return `--tw-gradient-from: ${D.page}`;
  if (cls === 'to-white') return `--tw-gradient-to: ${D.surface}`;
  if (cls === 'from-white') return `--tw-gradient-from: ${D.surface}`;
  if (cls === 'placeholder:text-gray-400') return null;

  // ----- couleurs -----
  if ((m = cls.match(/^bg-([a-z]+)-(\d+)(?:\/(\d+))?$/)) && PALETTE[m[1]]) {
    const [, c, sh, op] = m;
    const s = +sh;
    const base = PALETTE[c][500];
    if (op && s <= 100) return `background-color: ${rgba(base, 0.06)}`;
    if (s <= 50) return `background-color: ${rgba(base, hover ? 0.16 : 0.1)}`;
    if (s <= 100) return `background-color: ${rgba(base, hover ? 0.24 : 0.16)}`;
    if (s <= 200) return `background-color: ${rgba(base, hover ? 0.32 : 0.24)}`;
    return null; // teintes vives (400+) inchangées
  }
  if ((m = cls.match(/^text-([a-z]+)-(\d+)$/)) && PALETTE[m[1]]) {
    const s = +m[2];
    if (s >= 400) return `color: ${PALETTE[m[1]][300]}`;
    return null;
  }
  if ((m = cls.match(/^border-(?:[tblrxy]-)?([a-z]+)-(\d+)$/)) && PALETTE[m[1]]) {
    const s = +m[2];
    const prop = cls.match(/^border-([tblrxy])-/)
      ? { t: 'border-top-color', b: 'border-bottom-color', l: 'border-left-color', r: 'border-right-color' }[cls[7]]
      : 'border-color';
    if (!prop) return null;
    if (s <= 200) return `${prop}: ${rgba(PALETTE[m[1]][400], hover ? 0.5 : 0.28)}`;
    if (s <= 300) return `${prop}: ${rgba(PALETTE[m[1]][400], hover ? 0.6 : 0.45)}`;
    return null;
  }
  if ((m = cls.match(/^(from|via|to)-([a-z]+)-(\d+)$/)) && PALETTE[m[2]]) {
    const [, pos, c, sh] = m;
    const s = +sh;
    if (s > 100) return null;
    const v = pos === 'from' ? '--tw-gradient-from' : pos === 'via' ? '--tw-gradient-via' : '--tw-gradient-to';
    return `${v}: ${mix(PALETTE[c][500], s <= 50 ? 0.12 : 0.2)}`;
  }
  return null;
}

const esc = (s) => s.replace(/([:/.\[\]%\\])/g, '\\$1');

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx|ts|jsx|js)$/.test(name)) out.push(p);
  }
  return out;
}

const tokens = new Set();
for (const file of walk(join(root, 'src'))) {
  const src = readFileSync(file, 'utf8');
  for (const t of src.match(/(?<![\w-])(?:[a-z-]+:)*(?:bg|text|border|from|via|to)(?:-[a-z]+)+(?:-\d+)?(?:\/\d+)?(?![\w-])/g) || []) tokens.add(t);
}

const rules = [];
for (const token of [...tokens].sort()) {
  const parts = token.split(':');
  const cls = parts.pop();
  const variants = parts;
  if (variants.some((v) => !['hover', 'group-hover', 'focus'].includes(v))) continue;
  const isHover = variants.includes('hover') || variants.includes('group-hover');
  let decl = darkDecl(cls, isHover);
  // Variantes de survol sans équivalent sombre : on réaffirme la couleur
  // d'origine pour qu'elle reste prioritaire sur les règles sombres de base.
  if (!decl && variants.length) {
    let m;
    if (cls === 'text-white') decl = 'color: #ffffff';
    else if ((m = cls.match(/^(bg|text|border)-([a-z]+)-(\d+)$/)) && PALETTE[m[2]]) {
      const prop = { bg: 'background-color', text: 'color', border: 'border-color' }[m[1]];
      decl = `${prop}: var(--color-${m[2]}-${m[3]})`;
    }
  }
  if (!decl) continue;
  let sel = `.${esc(token)}`;
  if (variants.includes('hover')) sel += ':hover';
  if (variants.includes('focus')) sel += ':focus';
  sel = variants.includes('group-hover') ? `.dark .group:hover ${sel}` : `.dark ${sel}`;
  rules.push(`${sel} { ${decl}; }`);
}

const header = `/*
  FICHIER GÉNÉRÉ par scripts/generate-dark-css.mjs — ne pas modifier à la main.
  Couleurs du mode sombre (activé par la classe "dark" sur <html>).
  Ces règles ne sont pas dans une couche Tailwind : elles priment sur les
  classes claires uniquement quand le mode sombre est actif.
*/

html.dark { color-scheme: dark; }
.dark body { background-color: ${D.page}; color: ${GRAY_TEXT[800]}; }
.dark ::selection { background: rgba(129, 140, 248, 0.35); }
.dark input::placeholder, .dark textarea::placeholder { color: #64748b; }
.dark [class*="shadow-"] { --tw-shadow-color: rgba(0, 0, 0, 0.45); }

`;
writeFileSync(join(root, 'src/styles/dark.css'), header + rules.join('\n') + '\n');
console.log(`dark.css : ${rules.length} règles générées`);
