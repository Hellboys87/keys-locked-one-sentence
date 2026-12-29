// Your Keys Locked Themselves Inside - One-Sentence Excuse
// A tiny program that delivers the keys' own excuse, in their own voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseParts: string[] = [
  "We meant to nap in your coat pocket",
  "while you hauled the groceries in,",
  "but the latch clicked,",
  "your ice cream is melting,",
  "and the spare under the mat",
  "still opens your old apartment.",
];

function assembleExcuse(parts: string[]): string {
  const joined = parts.map((part) => part.trim()).join(" ");
  return joined.replace(/\s+/g, " ").trim();
}

function checkExcuse(sentence: string): void {
  if (sentence.length < 1 || sentence.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${sentence.length}`);
  }
  if (sentence !== sentence.trim() || /\s{2,}|\n/.test(sentence)) {
    throw new Error("excuse must be one clean line with single spaces");
  }
  if (!/^[A-Z]/.test(sentence)) {
    throw new Error("excuse should start like a proper confession");
  }
  const endings = sentence.match(/[.!?]/g) ?? [];
  if (endings.length !== 1) {
    throw new Error(`excuse must be one sentence, found ${endings.length} endings`);
  }
  if (!/[.!?]$/.test(sentence)) {
    throw new Error("excuse must end with sentence punctuation");
  }
  if (!/\bwe\b/i.test(sentence)) {
    throw new Error("the keys should speak for themselves");
  }
}

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  const sentence = assembleExcuse(excuseParts);
  checkExcuse(sentence);
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), sentence + "\n", "utf8");
}

main();
