// Twin Lanterns — spot-the-difference entry for make.fun (Node 22+, stdlib only).
// The playable game is the static page in game/ (one offline HTML file, canvas art
// drawn in code, no network). This program hands the entry in: it copies game/ and
// screenshots/ beside this file into the output directory (/output in the grader,
// or MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the vendored
// make.fun library, so the judge reads the same summary the kit defines.
//
// Local check:  mkdir -p /tmp/out && MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
// Play:         open game/index.html in a desktop browser (or serve game/ statically).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps mirror the scorer's reference gate: screenshot count/size and game tree
// limits refuse an entry the scorer would refuse; text_max_bytes shapes the dossier.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  const shots = join(here, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(out, 'screenshots'), { recursive: true });
}

function writeDossier(): void {
  try {
    writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
    console.log(`Twin Lanterns: game/ + screenshots/ copied to ${out}, dossier.json written.`);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

copyEntry();
writeDossier();
