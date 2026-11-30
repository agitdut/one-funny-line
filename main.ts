// one-funny-line — writes one original one-liner to /output/entry.txt.
//
// The line is a fixed string: the program's job is to deliver it byte-exact
// on every run. No randomness, no network, no input — the same bytes come out
// whether it runs once or a hundred times.
//
// The joke: setup ("I hired an AI agent to do my job") then payoff
// ("it did, then asked HR for my desk") — the helper quietly becomes
// the replacement.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I hired an AI agent to do my job \u2014 it did, then asked HR for my desk.";

const OUT_PATH = "/output/entry.txt";

// The gate allows 1–200 characters of UTF-8 text, not only whitespace.
// Enforce it here so a bad line fails loudly instead of shipping invalid.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-200 non-blank characters, got ${LINE.length}`,
  );
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE + "\n", "utf8");

// Confirm what landed on disk is exactly what we meant to write.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the intended line");
}
