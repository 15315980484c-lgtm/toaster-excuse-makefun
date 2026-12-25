import { mkdirSync, writeFileSync } from "node:fs";

export const LINE = "Sorry your toast is charcoal: you haven't emptied my crumb tray since March, so I finally set our relationship on fire.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, { mode: 0o644 });
} catch {}

console.log(LINE);
