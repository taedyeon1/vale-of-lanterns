// Vale of Lanterns II hand-in program (Node 22, standard library only).
// Validates the entry the way the gate will see it, copies game/ and
// screenshots/ beside this file to /output (MAKEFUN_OUTPUT_DIR outside the
// grader), and writes dossier.json with the kit library's buildDossier.
// Both grader runs write the same bytes: nothing here reads the clock or
// the network, and every list is sorted before it is printed or copied.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const problems: string[] = [];

function checkGameFiles(): void {
  const indexPath = join(here, 'game', 'index.html');
  if (!existsSync(indexPath)) {
    problems.push('game/index.html is missing');
    return;
  }
  const html = readFileSync(indexPath, 'utf8');
  const bytes = statSync(indexPath).size;
  if (bytes > 1024 * 1024) problems.push(`game/index.html is ${bytes} bytes, over the 1 MiB cap`);
  if (bytes < 20000) problems.push(`game/index.html is only ${bytes} bytes; the full game should be far larger`);
  // The game must play offline: no remote script, style, image or fetch URL.
  const remote = html.match(/(?:src|href)\s*=\s*["'](?:https?:)?\/\//g);
  if (remote) problems.push(`game/index.html loads ${remote.length} remote resource(s); it must be self-contained`);
  for (const marker of ['<canvas', 'Vale of Lanterns', 'requestAnimationFrame']) {
    if (!html.includes(marker)) problems.push(`game/index.html is missing expected marker ${marker}`);
  }
}

function checkScreenshots(): string[] {
  const dir = join(here, 'screenshots');
  if (!existsSync(dir)) {
    problems.push('screenshots/ is missing');
    return [];
  }
  const shots = readdirSync(dir).filter((n) => !n.startsWith('.')).sort();
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`screenshots/ holds ${shots.length} files; the gate wants 3 or 4`);
  }
  for (const name of shots) {
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) problems.push(`screenshot name ${name} is not gate-safe`);
    if (!/\.(jpe?g|png)$/i.test(name)) problems.push(`screenshot ${name} is not a JPEG or PNG`);
    const size = statSync(join(dir, name)).size;
    if (size > 256 * 1024) problems.push(`screenshot ${name} is ${size} bytes, over the 256 KiB cap`);
    if (size < 4096) problems.push(`screenshot ${name} is only ${size} bytes; it looks blank or broken`);
    const head = readFileSync(join(dir, name)).subarray(0, 3);
    const isJpeg = head[0] === 0xff && head[1] === 0xd8;
    const isPng = head[0] === 0x89 && head[1] === 0x50;
    if (!isJpeg && !isPng) problems.push(`screenshot ${name} has no JPEG or PNG header`);
  }
  return shots;
}

function checkRepoFiles(): void {
  for (const rel of ['LICENSE', 'README.md', join('vendor', 'makefun-game.ts')]) {
    if (!existsSync(join(here, rel))) problems.push(`${rel} is missing`);
  }
  const license = existsSync(join(here, 'LICENSE')) ? readFileSync(join(here, 'LICENSE'), 'utf8') : '';
  if (license && !license.includes('MIT License')) problems.push('LICENSE does not look like the MIT license');
}

checkGameFiles();
const shots = checkScreenshots();
checkRepoFiles();
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: ${p}`);
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: handed in game/index.html, ${shots.length} screenshots (${shots.join(', ')}), dossier.json ${dossier.length} bytes`);
}
