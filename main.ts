// Ashen Tide — hand-in program.
// Copies the static game and its screenshots into the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes the
// dossier with the kit's buildDossier. The output directory itself is a
// mount point in the sandbox, so it is never removed: only its contents
// are cleared, entry by entry, before the fresh copies land.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot: string = dirname(fileURLToPath(import.meta.url));
const outputDir: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// Deterministic recursive copy: entries are visited in sorted order so two
// runs over the same repository produce byte-identical output trees.
function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let files = 0;
  for (const name of readdirSync(from).sort()) {
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) {
      files += copyTree(src, dst);
    } else {
      copyFileSync(src, dst);
      files += 1;
    }
  }
  return files;
}

function clearContents(dir: string): void {
  // Create the directory when missing; when it already exists (the usual
  // grader case, where it is a mount) empty it without touching the
  // directory entry itself.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  for (const part of ["game", "screenshots"]) {
    if (!existsSync(join(repoRoot, part))) {
      throw new Error(`repository is missing ${part}/ — nothing to hand in`);
    }
  }
  clearContents(outputDir);
  const gameFiles = copyTree(join(repoRoot, "game"), join(outputDir, "game"));
  const shots = copyTree(join(repoRoot, "screenshots"), join(outputDir, "screenshots"));
  const dossier: Uint8Array = buildDossier(outputDir, {
    text_max_bytes: 1024 * 1024,
    screenshots: { max: 4, max_bytes: 256 * 1024 },
  });
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(
    `ashen-tide: wrote ${gameFiles} game file(s), ${shots} screenshot(s), ` +
      `dossier.json (${dossier.length} bytes) to ${outputDir}`,
  );
}

main();
