import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "Soup is just hot salad for people who gave up chewing.";

function resolveOutputPath(): string {
  const dir = dirname(fileURLToPath(import.meta.url));
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return join(resolve(envDir), "entry.txt");
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) return resolve(envPath);
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    if (existsSync(p) && statSync(p).isDirectory()) return join(p, "entry.txt");
    if (existsSync(p) || p.endsWith(".txt")) return p;
    return join(p, "entry.txt");
  }
  return "/output/entry.txt";
}

const out = resolveOutputPath();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
