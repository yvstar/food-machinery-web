/**
 * Generates 4:3 (1200 × 900) SVG placeholder images for machines, detail
 * close-ups, video posters and case photos.
 *
 *   npm run placeholders
 *
 * Replace any generated file with a real photo later (keep 4:3 ratio, or
 * update width/height in src/data/*.ts). Re-running this script overwrites
 * only files that it generates.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
const W = 1200;
const H = 900;

const light = {
  bg: '#F8FAFC',
  grid: '#E2E8F0',
  stroke: '#334155',
  fill: '#FFFFFF',
  fill2: '#E2E8F0',
  accent: '#0284C7',
  text: '#0F172A',
  muted: '#64748B',
};
const dark = {
  bg: '#0F172A',
  grid: '#1E293B',
  stroke: '#94A3B8',
  fill: '#1E293B',
  fill2: '#334155',
  accent: '#38BDF8',
  text: '#F8FAFC',
  muted: '#94A3B8',
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** horizontal dimension line with arrows + label */
function dimH(t, x1, x2, y, label) {
  return `<g stroke="${t.accent}" stroke-width="2" fill="none">
    <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>
    <line x1="${x1}" y1="${y - 12}" x2="${x1}" y2="${y + 12}"/>
    <line x1="${x2}" y1="${y - 12}" x2="${x2}" y2="${y + 12}"/>
    <path d="M${x1 + 14} ${y - 7} L${x1} ${y} L${x1 + 14} ${y + 7}"/>
    <path d="M${x2 - 14} ${y - 7} L${x2} ${y} L${x2 - 14} ${y + 7}"/>
  </g>
  <rect x="${(x1 + x2) / 2 - 70}" y="${y - 16}" width="140" height="32" rx="4" fill="${t.bg}"/>
  <text x="${(x1 + x2) / 2}" y="${y + 6}" text-anchor="middle" font-size="18" font-family="Inter, Arial, sans-serif" fill="${t.accent}" font-weight="600">${label}</text>`;
}
/** vertical dimension line */
function dimV(t, x, y1, y2, label) {
  return `<g stroke="${t.accent}" stroke-width="2" fill="none">
    <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>
    <line x1="${x - 12}" y1="${y1}" x2="${x + 12}" y2="${y1}"/>
    <line x1="${x - 12}" y1="${y2}" x2="${x + 12}" y2="${y2}"/>
    <path d="M${x - 7} ${y1 + 14} L${x} ${y1} L${x + 7} ${y1 + 14}"/>
    <path d="M${x - 7} ${y2 - 14} L${x} ${y2} L${x + 7} ${y2 - 14}"/>
  </g>
  <g transform="translate(${x} ${(y1 + y2) / 2}) rotate(-90)">
    <rect x="-50" y="-16" width="100" height="32" rx="4" fill="${t.bg}"/>
    <text x="0" y="6" text-anchor="middle" font-size="18" font-family="Inter, Arial, sans-serif" fill="${t.accent}" font-weight="600">${label}</text>
  </g>`;
}
const legs = (t, xs, yTop, yBottom) =>
  xs
    .map(
      (x) =>
        `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBottom}" stroke="${t.stroke}" stroke-width="5"/><rect x="${x - 16}" y="${yBottom}" width="32" height="8" rx="2" fill="${t.stroke}"/>`,
    )
    .join('');

/* ---------------------------- machine drawings ---------------------------- */
const drawings = {
  'fruit-vegetable-line': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- bubble washer -->
      <path d="M140 430 L400 430 L380 560 L160 560 Z" fill="${t.fill}"/>
      <path d="M160 470 Q 215 455 270 470 T 380 470" fill="none" stroke="${t.accent}" stroke-width="2"/>
      ${[190, 230, 270, 310, 350].map((x) => `<circle cx="${x}" cy="${515 + (x % 3) * 6}" r="7" fill="none" stroke="${t.accent}" stroke-width="2"/>`).join('')}
      <!-- incline conveyor -->
      <path d="M380 450 L560 330 L585 352 L405 472 Z" fill="${t.fill2}"/>
      <!-- cutter -->
      <rect x="560" y="300" width="170" height="220" rx="6" fill="${t.fill}"/>
      <rect x="590" y="330" width="110" height="70" rx="4" fill="${t.fill2}"/>
      <circle cx="645" cy="455" r="32" fill="none"/>
      <circle cx="645" cy="455" r="8" fill="${t.stroke}"/>
      <!-- outfeed conveyor -->
      <rect x="730" y="470" width="150" height="26" rx="13" fill="${t.fill2}"/>
      <!-- dryer -->
      <rect x="880" y="380" width="180" height="180" rx="8" fill="${t.fill}"/>
      <ellipse cx="970" cy="470" rx="58" ry="58" fill="none"/>
      <ellipse cx="970" cy="470" rx="30" ry="30" fill="${t.fill2}"/>
    </g>
    ${legs(t, [170, 370, 580, 710, 900, 1040], 560, 690)}
    <line x1="560" y1="520" x2="560" y2="690" stroke="${t.stroke}" stroke-width="5"/>
    ${dimH(t, 140, 1060, 760, 'L 12 000 mm')}
    ${dimV(t, 1110, 300, 698, 'H 1 600 mm')}`,

  'vacuum-tumbler': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <rect x="300" y="560" width="560" height="40" rx="4" fill="${t.fill2}"/>
      <path d="M380 560 L450 420 M780 560 L710 420" fill="none" stroke-width="6"/>
      <g transform="rotate(-12 580 380)">
        <rect x="370" y="250" width="420" height="260" rx="130" fill="${t.fill}"/>
        <ellipse cx="790" cy="380" rx="40" ry="128" fill="${t.fill2}"/>
        <ellipse cx="790" cy="380" rx="18" ry="60" fill="none"/>
        <line x1="440" y1="270" x2="440" y2="490" stroke="${t.grid}"/>
        <line x1="560" y1="252" x2="560" y2="508" stroke="${t.grid}"/>
        <line x1="680" y1="256" x2="680" y2="504" stroke="${t.grid}"/>
      </g>
      <!-- control box -->
      <rect x="880" y="380" width="140" height="220" rx="6" fill="${t.fill}"/>
      <rect x="900" y="405" width="100" height="70" rx="4" fill="${t.fill2}"/>
      <circle cx="925" cy="510" r="11" fill="${t.accent}" stroke="none"/>
      <circle cx="975" cy="510" r="11" fill="#0F172A" stroke="none"/>
      <!-- vacuum pump -->
      <rect x="170" y="500" width="120" height="100" rx="8" fill="${t.fill}"/>
      <circle cx="230" cy="550" r="28" fill="none"/>
      <path d="M290 540 Q 340 540 380 500" fill="none" stroke-dasharray="6 6"/>
    </g>
    ${legs(t, [320, 840, 900, 1000], 600, 690)}
    ${dimH(t, 170, 1020, 760, 'L 1 800 mm')}
    ${dimV(t, 1090, 215, 698, 'H 1 500 mm')}`,

  'meatball-forming': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- hopper -->
      <path d="M420 170 L780 170 L680 330 L520 330 Z" fill="${t.fill}"/>
      <ellipse cx="600" cy="170" rx="180" ry="18" fill="${t.fill2}"/>
      <!-- body -->
      <rect x="440" y="330" width="320" height="330" rx="8" fill="${t.fill}"/>
      <rect x="470" y="360" width="260" height="110" rx="6" fill="${t.fill2}"/>
      ${[510, 560, 610, 660, 710].map((x) => `<circle cx="${x}" cy="415" r="17" fill="${t.fill}"/>`).join('')}
      <!-- control panel -->
      <rect x="480" y="500" width="120" height="70" rx="4" fill="${t.fill2}"/>
      <circle cx="650" cy="535" r="14" fill="${t.accent}" stroke="none"/>
      <circle cx="700" cy="535" r="14" fill="#0F172A" stroke="none"/>
      <!-- discharge chute -->
      <path d="M760 430 L930 500 L930 530 L760 470 Z" fill="${t.fill2}"/>
      ${[820, 860, 900].map((x, i) => `<circle cx="${x}" cy="${478 + i * 14}" r="12" fill="${t.fill}"/>`).join('')}
    </g>
    ${legs(t, [470, 730], 660, 690)}
    ${dimH(t, 420, 930, 760, 'L 1 000 mm')}
    ${dimV(t, 1010, 152, 698, 'H 1 450 mm')}`,

  'vegetable-cutter': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- feeding belt -->
      <path d="M170 420 L470 420 L470 450 L170 450 Z" fill="${t.fill2}"/>
      <circle cx="185" cy="435" r="15" fill="${t.fill}"/>
      <circle cx="455" cy="435" r="15" fill="${t.fill}"/>
      <!-- body -->
      <rect x="470" y="330" width="330" height="330" rx="8" fill="${t.fill}"/>
      <!-- round head -->
      <circle cx="635" cy="290" r="110" fill="${t.fill}"/>
      <circle cx="635" cy="290" r="70" fill="${t.fill2}"/>
      <circle cx="635" cy="290" r="10" fill="${t.stroke}"/>
      ${[0, 60, 120, 180, 240, 300].map((a) => `<line x1="635" y1="290" x2="${635 + 62 * Math.cos((a * Math.PI) / 180)}" y2="${290 + 62 * Math.sin((a * Math.PI) / 180)}" stroke-width="2"/>`).join('')}
      <!-- outlet -->
      <path d="M800 470 L930 540 L930 590 L800 530 Z" fill="${t.fill2}"/>
      <rect x="510" y="560" width="110" height="60" rx="4" fill="${t.fill2}"/>
      <circle cx="680" cy="590" r="14" fill="${t.accent}" stroke="none"/>
      <circle cx="730" cy="590" r="14" fill="#0F172A" stroke="none"/>
    </g>
    ${legs(t, [200, 440], 450, 690)}
    ${legs(t, [500, 770], 660, 690)}
    ${dimH(t, 170, 930, 760, 'L 1 150 mm')}
    ${dimV(t, 1010, 180, 698, 'H 1 250 mm')}`,

  'continuous-fryer': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- chimney -->
      <rect x="560" y="170" width="70" height="110" fill="${t.fill2}"/>
      <!-- hood -->
      <path d="M180 430 L180 360 Q 600 220 1020 360 L1020 430 Z" fill="${t.fill}"/>
      <!-- oil pan -->
      <path d="M180 430 L1020 430 L980 560 L220 560 Z" fill="${t.fill}"/>
      <path d="M220 470 Q 290 458 360 470 T 500 470 T 640 470 T 780 470 T 980 470" fill="none" stroke="${t.accent}" stroke-width="2"/>
      <!-- belts -->
      <line x1="130" y1="455" x2="1070" y2="455" stroke-width="4" stroke-dasharray="14 8"/>
      <line x1="230" y1="500" x2="970" y2="500" stroke-width="4" stroke-dasharray="14 8"/>
      <!-- control box -->
      <rect x="1040" y="460" width="100" height="160" rx="6" fill="${t.fill}"/>
      <rect x="1056" y="480" width="68" height="44" rx="3" fill="${t.fill2}"/>
      <circle cx="1090" cy="565" r="12" fill="#0F172A" stroke="none"/>
    </g>
    ${legs(t, [240, 440, 640, 840, 960], 560, 690)}
    ${dimH(t, 130, 1070, 760, 'L 5 500 mm')}
    ${dimV(t, 90, 170, 698, 'H 2 400 mm')}`,

  'dumpling-machine': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- hoppers -->
      <path d="M360 200 L520 200 L490 320 L390 320 Z" fill="${t.fill}"/>
      <path d="M600 220 L740 220 L710 320 L630 320 Z" fill="${t.fill}"/>
      <text x="440" y="270" text-anchor="middle" font-size="18" font-family="Inter, Arial, sans-serif" fill="${t.muted}" stroke="none">DOUGH</text>
      <text x="670" y="280" text-anchor="middle" font-size="18" font-family="Inter, Arial, sans-serif" fill="${t.muted}" stroke="none">FILLING</text>
      <!-- body -->
      <rect x="330" y="320" width="460" height="340" rx="8" fill="${t.fill}"/>
      <rect x="360" y="350" width="400" height="90" rx="6" fill="${t.fill2}"/>
      <circle cx="560" cy="395" r="34" fill="${t.fill}"/>
      <rect x="370" y="480" width="150" height="80" rx="4" fill="${t.fill2}"/>
      <circle cx="600" cy="520" r="14" fill="${t.accent}" stroke="none"/>
      <circle cx="650" cy="520" r="14" fill="#0F172A" stroke="none"/>
      <!-- output conveyor -->
      <rect x="790" y="430" width="270" height="28" rx="14" fill="${t.fill2}"/>
      ${[840, 900, 960, 1020].map((x) => `<path d="M${x - 22} 430 Q ${x} 400 ${x + 22} 430 Z" fill="${t.fill}"/>`).join('')}
    </g>
    ${legs(t, [360, 760], 660, 690)}
    ${legs(t, [1040], 458, 690)}
    ${dimH(t, 330, 1060, 760, 'L 1 450 mm')}
    ${dimV(t, 250, 200, 698, 'H 1 600 mm')}`,

  'sausage-stuffer': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- conical meat hopper -->
      <path d="M350 170 L690 170 L640 340 L400 340 Z" fill="${t.fill}"/>
      <ellipse cx="520" cy="170" rx="170" ry="18" fill="${t.fill2}"/>
      <!-- stainless cabinet -->
      <rect x="340" y="340" width="440" height="320" rx="8" fill="${t.fill}"/>
      <!-- HMI & control panel -->
      <rect x="380" y="375" width="170" height="105" rx="6" fill="${t.fill2}"/>
      <path d="M400 450 L440 415 L480 430 L530 395" fill="none" stroke="${t.accent}" stroke-width="3"/>
      <circle cx="620" cy="410" r="14" fill="${t.accent}" stroke="none"/>
      <circle cx="670" cy="410" r="14" fill="#0F172A" stroke="none"/>
      <!-- vacuum chamber door -->
      <rect x="380" y="510" width="350" height="110" rx="6" fill="${t.fill2}"/>
      <!-- linking & stuffing horn -->
      <rect x="780" y="385" width="75" height="60" rx="6" fill="${t.fill2}"/>
      <path d="M855 405 L1010 411 L1010 419 L855 425 Z" fill="${t.fill}"/>
      <!-- sausage links -->
      ${[890, 935, 980].map((x) => `<rect x="${x}" y="438" width="34" height="16" rx="8" fill="${t.fill2}"/>`).join('')}
    </g>
    ${legs(t, [370, 750], 660, 690)}
    ${dimH(t, 340, 1010, 760, 'L 1 380 mm')}
    ${dimV(t, 260, 152, 698, 'H 1 950 mm')}`,

  'baozi-machine': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- dough & filling hoppers -->
      <path d="M350 185 L510 185 L485 305 L375 305 Z" fill="${t.fill}"/>
      <path d="M565 205 L705 205 L680 305 L590 305 Z" fill="${t.fill}"/>
      <text x="430" y="255" text-anchor="middle" font-size="16" font-family="Inter, Arial, sans-serif" fill="${t.muted}" stroke="none">DOUGH</text>
      <text x="635" y="265" text-anchor="middle" font-size="16" font-family="Inter, Arial, sans-serif" fill="${t.muted}" stroke="none">FILLING</text>
      <!-- main cabinet -->
      <rect x="310" y="305" width="440" height="355" rx="8" fill="${t.fill}"/>
      <!-- pleating shutter head -->
      <circle cx="530" cy="395" r="56" fill="${t.fill2}"/>
      <circle cx="530" cy="395" r="24" fill="${t.fill}"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="530" y1="395" x2="${530 + 50 * Math.cos((a * Math.PI) / 180)}" y2="${395 + 50 * Math.sin((a * Math.PI) / 180)}" stroke-width="2"/>`).join('')}
      <!-- control panel -->
      <rect x="345" y="490" width="160" height="80" rx="4" fill="${t.fill2}"/>
      <circle cx="560" cy="530" r="14" fill="${t.accent}" stroke="none"/>
      <circle cx="610" cy="530" r="14" fill="#0F172A" stroke="none"/>
      <!-- output belt with pleated buns -->
      <rect x="750" y="460" width="290" height="28" rx="14" fill="${t.fill2}"/>
      ${[810, 880, 950, 1010].map((x) => `<path d="M${x - 24} 460 Q ${x} 422 ${x + 24} 460 Z" fill="${t.fill}"/>`).join('')}
    </g>
    ${legs(t, [340, 720], 660, 690)}
    ${legs(t, [1015], 488, 690)}
    ${dimH(t, 310, 1040, 760, 'L 1 480 mm')}
    ${dimV(t, 230, 185, 698, 'H 1 750 mm')}`,

  'meat-dicer': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- horizontal feeding chamber -->
      <rect x="190" y="310" width="440" height="125" rx="6" fill="${t.fill2}"/>
      <rect x="210" y="330" width="210" height="85" rx="4" fill="${t.fill}"/>
      <!-- hydraulic pusher -->
      <line x1="150" y1="372" x2="210" y2="372" stroke-width="8"/>
      <!-- cutting housing -->
      <rect x="420" y="280" width="420" height="380" rx="8" fill="${t.fill}"/>
      <circle cx="670" cy="400" r="85" fill="${t.fill2}"/>
      <circle cx="670" cy="400" r="32" fill="${t.fill}"/>
      <!-- grid indicator -->
      ${[-40, -15, 15, 40].map((d) => `<line x1="${670 + d}" y1="345" x2="${670 + d}" y2="455" stroke="${t.accent}" stroke-width="2"/>`).join('')}
      <!-- control panel -->
      <rect x="460" y="510" width="130" height="75" rx="4" fill="${t.fill2}"/>
      <circle cx="645" cy="548" r="14" fill="${t.accent}" stroke="none"/>
      <circle cx="695" cy="548" r="14" fill="#0F172A" stroke="none"/>
      <!-- discharge chute & cubes -->
      <path d="M840 420 L980 510 L980 555 L840 480 Z" fill="${t.fill2}"/>
      ${[890, 920, 950].map((x, i) => `<rect x="${x}" y="${480 + i * 16}" width="18" height="18" rx="2" fill="${t.fill}"/>`).join('')}
    </g>
    ${legs(t, [450, 810], 660, 690)}
    ${dimH(t, 150, 980, 760, 'L 1 780 mm')}
    ${dimV(t, 1050, 280, 698, 'H 1 120 mm')}`,

  'meat-grinder': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <!-- large top hopper -->
      <path d="M300 200 L720 200 L660 350 L360 350 Z" fill="${t.fill}"/>
      <rect x="290" y="185" width="440" height="18" rx="4" fill="${t.fill2}"/>
      <!-- main stainless body -->
      <rect x="330" y="350" width="420" height="310" rx="8" fill="${t.fill}"/>
      <!-- screw barrel & locking ring -->
      <rect x="750" y="375" width="170" height="110" rx="6" fill="${t.fill2}"/>
      <rect x="920" y="365" width="38" height="130" rx="4" fill="${t.fill}"/>
      <!-- plate holes -->
      ${[395, 430, 465].map((y) => `<circle cx="940" cy="${y}" r="5" fill="${t.stroke}" stroke="none"/>`).join('')}
      <!-- control panel -->
      <rect x="375" y="420" width="145" height="90" rx="4" fill="${t.fill2}"/>
      <circle cx="575" cy="465" r="14" fill="${t.accent}" stroke="none"/>
      <circle cx="625" cy="465" r="14" fill="#0F172A" stroke="none"/>
    </g>
    ${legs(t, [360, 720], 660, 690)}
    ${dimH(t, 290, 958, 760, 'L 1 280 mm')}
    ${dimV(t, 1020, 185, 698, 'H 1 250 mm')}`,

  /* ------------------------------ details ------------------------------ */
  'control-panel': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <rect x="380" y="190" width="440" height="500" rx="10" fill="${t.fill}"/>
      <rect x="420" y="230" width="360" height="200" rx="6" fill="${t.fill2}"/>
      <path d="M450 380 L520 320 L580 350 L660 280 L750 300" fill="none" stroke="${t.accent}" stroke-width="3"/>
      ${[460, 540, 620, 700].map((x) => `<circle cx="${x}" cy="500" r="22" fill="${t.fill}"/>`).join('')}
      <circle cx="500" cy="600" r="30" fill="#0F172A" stroke="none"/>
      <rect x="580" y="580" width="180" height="40" rx="4" fill="${t.fill2}"/>
      <line x1="820" y1="300" x2="840" y2="300"/><line x1="820" y1="580" x2="840" y2="580"/>
    </g>
    <text x="600" y="740" text-anchor="middle" font-size="22" font-family="Inter, Arial, sans-serif" fill="${t.muted}">IP65 STAINLESS CONTROL CABINET · HMI + VFD</text>`,

  'conveyor-belt': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <path d="M170 400 L1030 400 A 50 50 0 0 1 1030 500 L170 500 A 50 50 0 0 1 170 400 Z" fill="${t.fill2}"/>
      <circle cx="170" cy="450" r="38" fill="${t.fill}"/>
      <circle cx="1030" cy="450" r="38" fill="${t.fill}"/>
      <circle cx="170" cy="450" r="8" fill="${t.stroke}"/><circle cx="1030" cy="450" r="8" fill="${t.stroke}"/>
      ${[300, 420, 540, 660, 780, 900].map((x) => `<rect x="${x}" y="370" width="60" height="30" rx="6" fill="${t.fill}"/>`).join('')}
      <rect x="120" y="340" width="960" height="14" rx="3" fill="${t.fill}"/>
      ${legs(t, [260, 600, 940], 500, 680)}
    </g>
    <text x="600" y="760" text-anchor="middle" font-size="22" font-family="Inter, Arial, sans-serif" fill="${t.muted}">FOOD-GRADE PU BELT · TOOL-FREE TENSION RELEASE</text>`,

  'cutting-head': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <circle cx="600" cy="430" r="230" fill="${t.fill}"/>
      <circle cx="600" cy="430" r="160" fill="${t.fill2}"/>
      ${Array.from({ length: 8 }, (_, i) => {
        const a = (i * 45 * Math.PI) / 180;
        return `<path d="M${600 + 40 * Math.cos(a)} ${430 + 40 * Math.sin(a)} L${600 + 155 * Math.cos(a + 0.25)} ${430 + 155 * Math.sin(a + 0.25)}" stroke-width="5"/>`;
      }).join('')}
      <circle cx="600" cy="430" r="40" fill="${t.fill}"/>
      <circle cx="600" cy="430" r="12" fill="${t.accent}" stroke="none"/>
      <rect x="840" y="400" width="80" height="60" rx="6" fill="${t.fill2}"/>
    </g>
    <text x="600" y="740" text-anchor="middle" font-size="22" font-family="Inter, Arial, sans-serif" fill="${t.muted}">QUICK-RELEASE BLADE / MOULD CASSETTE</text>`,

  'cip-cleaning': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round">
      <path d="M300 300 L900 300 L860 600 L340 600 Z" fill="${t.fill}"/>
      <path d="M560 600 L600 650 L640 600" fill="${t.fill2}"/>
      <line x1="600" y1="650" x2="600" y2="690"/>
      <rect x="575" y="690" width="50" height="22" rx="4" fill="${t.fill2}"/>
      <line x1="280" y1="230" x2="920" y2="230" stroke-width="6"/>
      ${[360, 480, 600, 720, 840].map((x) => `<path d="M${x} 236 L${x} 256" stroke-width="6"/><path d="M${x - 30} 330 L${x} 262 L${x + 30} 330" fill="none" stroke="${t.accent}" stroke-width="2" stroke-dasharray="6 6"/>`).join('')}
    </g>
    <text x="600" y="780" text-anchor="middle" font-size="22" font-family="Inter, Arial, sans-serif" fill="${t.muted}">SLOPED TANK · FULL DRAIN · NO DEAD CORNERS</text>`,

  /* ------------------------------ case photos ------------------------------ */
  'factory-floor': (t) => `
    <g stroke="${t.stroke}" stroke-width="3" stroke-linejoin="round" fill="none">
      <path d="M100 700 L600 420 L1100 700"/>
      <path d="M100 250 L600 360 L1100 250" stroke="${t.grid}"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${230 + i * 200}" y="${560 - i * 10}" width="140" height="${110 - i * 10}" rx="6" fill="${t.fill}"/>`).join('')}
      <line x1="200" y1="680" x2="1000" y2="680" stroke="${t.accent}" stroke-width="2" stroke-dasharray="10 8"/>
      ${[300, 500, 700, 900].map((x) => `<line x1="${x}" y1="180" x2="${x}" y2="230" stroke="${t.grid}"/><rect x="${x - 40}" y="230" width="80" height="12" fill="${t.fill2}" stroke="none"/>`).join('')}
    </g>`,
};

/* ------------------------------ composition ------------------------------ */
function svg({ drawing, theme = light, label, sub, file, wide = false }) {
  const t = theme;
  // wide = 16:9 (1600 × 900) for video posters; same drawing, extended canvas
  const vx = wide ? -200 : 0;
  const vw = wide ? 1600 : W;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} 0 ${vw} ${H}" width="${vw}" height="${H}" role="img" aria-label="${esc(label)} placeholder">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0 L0 0 0 40" fill="none" stroke="${t.grid}" stroke-width="1"/>
    </pattern>
  </defs>
  <rect x="${vx}" width="${vw}" height="${H}" fill="${t.bg}"/>
  <rect x="${vx}" width="${vw}" height="${H}" fill="url(#grid)" opacity="0.6"/>
  <g>
    <text x="48" y="70" font-size="28" font-weight="700" font-family="Inter, Arial, sans-serif" fill="${t.text}">${esc(label)}</text>
    <text x="48" y="104" font-size="18" font-family="Inter, Arial, sans-serif" fill="${t.muted}">${esc(sub)}</text>
  </g>
  ${drawings[drawing](t)}
  <g font-family="Inter, Arial, sans-serif" font-size="16" fill="${t.muted}">
    <rect x="${W - 330}" y="${H - 58}" width="290" height="34" rx="4" fill="${t.bg}" stroke="${t.grid}"/>
    <text x="${W - 185}" y="${H - 35}" text-anchor="middle">${wide ? 'PLACEHOLDER · 16:9 · 1600×900' : 'PLACEHOLDER · 4:3 · 1200×900'}</text>
    <text x="48" y="${H - 35}">${esc(file)}</text>
  </g>
</svg>
`;
}

function out(rel, content) {
  const p = join(root, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content, 'utf8');
  console.log('  ✓', rel);
}

const machines = [
  ['fruit-vegetable-line', 'Fruit & Vegetable Washing Line', 'Category: Fruit & Vegetable Processing', 'fruit-vegetable-washing-cutting-line'],
  ['vacuum-tumbler', 'Vacuum Meat Tumbler', 'Category: Meat Processing', 'vacuum-tumbler'],
  ['meatball-forming', 'Meatball Forming Machine', 'Category: Meat Processing', 'meatball-forming-machine'],
  ['vegetable-cutter', 'Multifunctional Vegetable Cutter', 'Category: Fruit & Vegetable Processing', 'multifunction-vegetable-cutter'],
  ['continuous-fryer', 'Continuous Belt Fryer', 'Category: Snack & Frying', 'continuous-fryer'],
  ['dumpling-machine', 'Automatic Dumpling Machine', 'Category: Dough & Pastry', 'automatic-dumpling-machine'],
  ['sausage-stuffer', 'Vacuum Sausage Stuffer', 'Category: Meat Processing', 'vacuum-sausage-stuffer'],
  ['baozi-machine', 'Automatic Baozi Machine', 'Category: Dough & Pastry', 'automatic-baozi-machine'],
  ['meat-dicer', 'Chicken & Meat Dicing Machine', 'Category: Meat Processing', 'chicken-meat-dicer'],
  ['meat-grinder', 'Industrial Pork & Beef Grinder', 'Category: Meat Processing', 'industrial-meat-grinder'],
];

console.log('Generating placeholders →', root);
for (const [drawing, label, sub, slug] of machines) {
  out(`products/${drawing}.svg`, svg({ drawing, label, sub, file: `/images/products/${drawing}.svg` }));
  out(
    `video/${slug}.svg`,
    svg({ drawing, theme: dark, label: `${label} — Working Video`, sub: 'Video poster placeholder · 16:9 · replace with real trial-run frame', file: `/images/video/${slug}.svg`, wide: true }),
  );
}
for (const [drawing, label] of [
  ['control-panel', 'Detail: Control Cabinet'],
  ['conveyor-belt', 'Detail: Conveyor Belt'],
  ['cutting-head', 'Detail: Cutting Head / Mould'],
  ['cip-cleaning', 'Detail: Hygienic Wash-down'],
]) {
  out(`details/${drawing}.svg`, svg({ drawing, label, sub: 'Component close-up placeholder', file: `/images/details/${drawing}.svg` }));
}
for (const [i, label] of [
  [1, 'Case: Fresh-cut Salad Plant'],
  [2, 'Case: Meat Marinating Workshop'],
  [3, 'Case: Frozen Dumpling Factory'],
]) {
  out(`cases/case-${i}.svg`, svg({ drawing: 'factory-floor', label, sub: 'On-site photo placeholder', file: `/images/cases/case-${i}.svg` }));
}
console.log('Done.');
