// Entry point for the Twin Lanterns submission bundle.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outputDir, { recursive: true });
fs.cpSync(path.join(rootDir, 'game'), path.join(outputDir, 'game'), { recursive: true });
fs.cpSync(path.join(rootDir, 'screenshots'), path.join(outputDir, 'screenshots'), { recursive: true });

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
fs.writeFileSync(path.join(outputDir, 'dossier.json'), buildDossier(outputDir, limits));
