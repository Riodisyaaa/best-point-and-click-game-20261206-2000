// main.ts — the hand-in program for "Mira & the Lantern of Tides" (Node 22,
// standard library only). It copies this repository's game/ and screenshots/
// beside it into /output and writes /output/dossier.json with the vendored
// make.fun library, exactly as the kit asks. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The program writes the same bytes on every run: it copies files as they
// are and lets buildDossier write the dossier deterministically.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, as the kit's RULES.txt states them: the dossier text
// is capped at 160 KiB, at most 4 screenshots of 256 KiB each, game/ at most
// 993 files and directories and 48 MiB in all, every path under 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: wrote ${join(out, 'dossier.json')} (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    // buildDossier refuses an entry the gate would refuse; say why and fail.
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
