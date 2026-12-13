// Fishing Master （碧波垂钓） — hand-in program for the make.fun fishing-game bounty.
//
// The game itself is the static site in game/: one self-contained index.html
// (canvas art, WebAudio sound, keyboard + mouse) that plays offline in a
// desktop browser with no network request. This program's only job is to
// hand that game in the way the bounty asks: copy game/ and screenshots/
// into the output directory and write dossier.json with the vendored
// make.fun library, so the judge reads exactly the files shipped here.
//
// Local check (Node 22.18+):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally with:  node serve.ts   (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer enforces: at most 4 screenshots of 256 KiB each, a
// game/ tree of at most 993 entries and 48 MiB, paths of at most 1000 bytes,
// and a dossier source text of at most 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) throw new Error(`${name}/ is missing beside main.ts`);
  cpSync(from, join(out, name), { recursive: true });
}

function describe(name: string): string {
  const dir = join(out, name);
  const files = readdirSync(dir, { recursive: true })
    .map(String)
    .filter((rel) => statSync(join(dir, rel)).isFile());
  const bytes = files.reduce((sum, rel) => sum + statSync(join(dir, rel)).size, 0);
  return `${name}/: ${files.length} file(s), ${bytes.toLocaleString('en-US')} bytes`;
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(describe('game'));
  console.log(describe('screenshots'));
  console.log(`dossier.json: ${dossier.byteLength.toLocaleString('en-US')} bytes`);
  console.log('Fishing Master handed in: open game/index.html in a desktop browser to play.');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused — ${err.message}`);
    console.error('Fix the named file (screenshot count/size, game tree caps) and run again.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
