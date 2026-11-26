// Skill 8 — Fair Share: basic fractions (halves & quarters).
// A picnic with Pip's friends — cutting rotis, splitting mangoes fairly.
// NCERT: "Fair Share" (Class 3), halves and quarters. We stop at ½/¼/¾ — no
// remainders, no equivalent fractions, no thirds-as-symbols.
import { randInt, pick, shuffle, clamp, makeOptions } from "../util.js";

export const meta = {
  id: "fractions",
  name: "Chia đều",
  short: "Phân số",
  icon: "½",
  color: "#f97316",
  maxLevel: 7,
  blurb: "Chia đều, một phần hai, một phần tư và chia một nhóm.",
};

const COLOR = "#f97316";

// Build a `part` tile: a pie/bar cut into `denom` equal wedges with `on` shaded.
function fracTile(style, denom, on) {
  const cuts = Array.from({ length: denom }, () => 1 / denom);
  const shaded = Array.from({ length: denom }, (_, i) => i < on);
  return { style, cuts, shaded, color: COLOR };
}

// Distinct object options + correctIndex (makeOptions is number-only).
function objectOptions(rng, correct, pool, keyOf) {
  const opts = [correct];
  const seen = new Set([keyOf(correct)]);
  for (const cand of shuffle(rng, pool)) {
    if (opts.length >= 3) break;
    if (!seen.has(keyOf(cand))) {
      seen.add(keyOf(cand));
      opts.push(cand);
    }
  }
  const options = shuffle(rng, opts);
  return { options, correctIndex: options.findIndex((o) => keyOf(o) === keyOf(correct)) };
}

// L1 — "Chọn hình chia đều": one equal cut vs unequal cuts.
function fairShare(level, rng) {
  const style = pick(rng, ["pie", "bar"]);
  const fair = { style, cuts: [0.5, 0.5], shaded: [], color: COLOR };
  const pool = shuffle(rng, [0.25, 0.33, 0.67, 0.75]);
  const unfair = [pool[0], pool[1]].map((a) => ({ style, cuts: [a, 1 - a], shaded: [], color: COLOR }));
  const options = shuffle(rng, [fair, ...unfair]);
  return {
    skillId: "fractions",
    level,
    prompt: { type: "fairshare" },
    optionKind: "part",
    promptText: "Chọn hình chia đều",
    say: "Chọn hình được chia thành hai phần bằng nhau.",
    options,
    correctIndex: options.findIndex((o) => Math.abs(o.cuts[0] - 0.5) < 0.001),
    pace: 0.85,
  };
}

// L2 / L3 — "Which shows one half / one quarter?" (unit fraction shaded).
function namedFraction(level, rng, denom, word) {
  const style = pick(rng, ["pie", "bar", "roti"]);
  const key = (o) => o.cuts.length;
  const correct = fracTile(style, denom, 1);
  const others = [2, 3, 4].filter((d) => d !== denom).map((d) => fracTile(style, d, 1));
  const { options, correctIndex } = objectOptions(rng, correct, others, key);
  return {
    skillId: "fractions",
    level,
    prompt: { type: level === 2 ? "onehalf" : "onequarter" },
    optionKind: "part",
    promptText: `Hình nào tô ${word}?`,
    say: `Hình nào được tô màu ${word}?`,
    options,
    correctIndex,
    pace: 0.85,
  };
}

// L4 / L5 — a fraction of a group: "Half of 8?" / "A quarter of 8?".
function partOfGroup(level, rng, denom, word) {
  // total must divide evenly and stay ≤ 20 (no remainders — NCERT cap).
  const maxUnits = Math.floor(20 / denom);
  const per = randInt(rng, 2, maxUnits); // dots in each equal share
  const total = per * denom;
  const distractors = [total, per + denom, per + 1, Math.max(1, per - 1)].filter((n) => n !== per);
  const { options, correctIndex } = makeOptions(rng, per, distractors);
  return {
    skillId: "fractions",
    level,
    prompt: { type: "partof", total, denom },
    optionKind: "number",
    promptText: `${word} của ${total}?`,
    say: `${word} của ${total} là bao nhiêu?`,
    options,
    correctIndex,
    pace: 0.85,
  };
}

// L6 — compare unit fractions: "Which piece is biggest?" (½ vs ⅓ vs ¼).
function comparePieces(level, rng) {
  const style = pick(rng, ["pie", "roti"]);
  const key = (o) => o.cuts.length;
  const options = shuffle(rng, [2, 3, 4].map((d) => fracTile(style, d, 1)));
  return {
    skillId: "fractions",
    level,
    prompt: { type: "comparefrac" },
    optionKind: "part",
    promptText: "Miếng nào to nhất?",
    say: "Cắt càng nhiều miếng thì mỗi miếng càng nhỏ. Chọn miếng to nhất.",
    options,
    // biggest single piece = fewest cuts = denominator 2 (one half).
    correctIndex: options.findIndex((o) => o.cuts.length === 2),
    pace: 0.85,
  };
}

// L7 — symbols: a shaded shape → tap the matching fraction (½, ¼, ¾).
const FRACS = [
  { label: "½", denom: 2, on: 1, v: 0.5 },
  { label: "¼", denom: 4, on: 1, v: 0.25 },
  { label: "¾", denom: 4, on: 3, v: 0.75 },
];
function nameSymbol(level, rng) {
  const style = pick(rng, ["pie", "bar", "roti"]);
  const target = pick(rng, FRACS);
  // Shuffle the lanes so the symbol's position isn't a giveaway (the child must
  // read ½ / ¼ / ¾ rather than learn "½ is always the left lane").
  const options = shuffle(rng, FRACS.map((f) => ({ label: f.label, v: f.v })));
  return {
    skillId: "fractions",
    level,
    prompt: { type: "partshow", style, denom: target.denom, on: target.on },
    optionKind: "frac",
    promptText: `Chọn ${target.label}`,
    say: "Phần tô màu là phân số nào?",
    options,
    correctIndex: options.findIndex((o) => o.v === target.v),
    pace: 0.85,
  };
}

export function generate(level, rng) {
  const lvl = clamp(level, 1, meta.maxLevel);
  if (lvl === 1) return fairShare(lvl, rng);
  if (lvl === 2) return namedFraction(lvl, rng, 2, "một phần hai");
  if (lvl === 3) return namedFraction(lvl, rng, 4, "một phần tư");
  if (lvl === 4) return partOfGroup(lvl, rng, 2, "Một nửa");
  if (lvl === 5) return partOfGroup(lvl, rng, 4, "Một phần tư");
  if (lvl === 6) return comparePieces(lvl, rng);
  return nameSymbol(lvl, rng);
}
