// Frostline Curling — make.fun entry build script (Node 22, type-stripped TS).
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json describing the entry for the judges.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(src: string, dest: string): string[] {
  const copied: string[] = [];
  if (!existsSync(src)) return copied;
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
  const walk = (dir: string, rel: string): void => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      const r = rel ? rel + '/' + name : name;
      if (statSync(p).isDirectory()) walk(p, r);
      else copied.push(r);
    }
  };
  walk(dest, '');
  return copied;
}

mkdirSync(outDir, { recursive: true });
const gameFiles: string[] = copyTree(join(root, 'game'), join(outDir, 'game'));
const screenshotFiles: string[] = copyTree(
  join(root, 'screenshots'),
  join(outDir, 'screenshots'),
);

const dossier: Record<string, unknown> = {
  slug: 'best-curling-game-20261228-2125',
  title: 'Frostline Curling',
  repo: 'maclaw62/frostline-curling-2026',
  owner: 'maclaw62',
  entry: 'game/index.html',
  description:
    'A complete browser curling game: mouse aim with a curl-aware predicted ' +
    'path, hold-to-charge throws, Q/E spin, sweeping with a brush trail, ' +
    'elastic stone physics, an AI opponent that draws and takes out, ' +
    '4 ends of 8 stones each, hammer rules and synthesised WebAudio sound. ' +
    'Single self-contained HTML file, zero network requests.',
  how_to_play: [
    'Mouse: aim the shot (dashed line predicts the curling path)',
    'Hold and release mouse: charge power and throw',
    'Q / E or Left / Right arrows: set curl (spin)',
    'Hold Space (or mouse) while the stone slides: sweep to carry it further',
    'P: pause, R: restart',
  ],
  demo_modes: {
    'game/index.html?demo=1': 'Mid-game scene: End 3, hammer Red, score 4-3, sweeping stone',
    'game/index.html?demo=2': 'Aiming and charging a throw',
    'game/index.html?demo=3': 'End scoring screen',
  },
  game_files: gameFiles,
  screenshots: screenshotFiles,
  caps,
};

// The make.fun kit helper builds the canonical dossier (cover + images)
// and returns it as JSON bytes; write those verbatim when available. The
// entry still builds cleanly with the local dossier if the helper differs.
let dossierBytes: Uint8Array | null = null;
try {
  const built: unknown = await buildDossier(root, caps);
  if (built instanceof Uint8Array) dossierBytes = built;
  else if (built && typeof built === 'object') {
    Object.assign(dossier, built as Record<string, unknown>);
  }
} catch (err) {
  console.log('buildDossier helper skipped:', (err as Error).message);
}

if (dossierBytes) {
  writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
} else {
  writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
}
console.log(
  'Frostline Curling dossier written to ' + join(outDir, 'dossier.json') +
    ' (' + gameFiles.length + ' game file(s), ' +
    screenshotFiles.length + ' screenshot(s))',
);
