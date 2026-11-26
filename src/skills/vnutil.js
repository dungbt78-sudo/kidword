// Shared helpers for the Vietnamese grade 3–5 maths and beginner English roads.
import { makeOptions, shuffle } from "../util.js";

// Vietnamese number formatting: 12.345 (dot for thousands), 2,5 (comma decimal).
export function fmt(n) {
  const neg = n < 0;
  const r = Math.round(Math.abs(n) * 1000) / 1000;
  let [int, dec] = String(r).split(".");
  if (int.length >= 4) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (neg ? "-" : "") + int + (dec ? "," + dec : "");
}

export const round2 = (x) => Math.round(x * 100) / 100;

// Number answer → three lane labels (optionKind "frac" renders `label`).
export function numOptions(rng, answer, distractors) {
  const clean = distractors.map(round2).filter((d) => d >= 0 && d !== round2(answer));
  const { options, correctIndex } = makeOptions(rng, round2(answer), clean);
  return { options: options.map((v) => ({ label: fmt(v), v })), correctIndex };
}

// String answers (fractions, words, emoji) → three lane labels.
export function labelOptions(rng, answer, distractors) {
  const seen = new Set([answer]);
  const opts = [answer];
  for (const d of shuffle(rng, distractors)) {
    if (opts.length >= 3) break;
    if (!seen.has(d)) { seen.add(d); opts.push(d); }
  }
  const options = shuffle(rng, opts).map((label) => ({ label, v: label }));
  return { options, correctIndex: options.findIndex((o) => o.label === answer) };
}

// A text-only challenge (question drawn in the panel, labels in the lanes).
export function textChallenge(skillId, level, { text, banner, say, options, correctIndex, hint, explain, speech, pace = 0.8, extra = {} }) {
  return {
    skillId,
    level,
    prompt: { type: "gtext", text },
    optionKind: "frac",
    promptText: banner || text,
    say,
    options,
    correctIndex,
    hint,
    explain,
    speech,
    pace,
    ...extra,
  };
}

export function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
