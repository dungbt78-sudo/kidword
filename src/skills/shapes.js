// Skill 7 — Shape Shadows: 2D/3D shape sense.
// Togalu shadow-puppet fantasy. The gentle on-ramp for the youngest players
// (Class 1 starts with shapes) rising to properties, silhouettes, solids, equal
// parts (the bridge to Fair Share) and composing shapes.
// NCERT: "What is Long? What is Round?" (C1), "Shapes Around Us", "Shadow Story".
import { randInt, pick, shuffle, clamp } from "../util.js";

export const meta = {
  id: "shapes",
  name: "Bóng hình",
  short: "Hình học",
  icon: "▲",
  color: "#f43f5e",
  maxLevel: 7,
  blurb: "Gọi tên hình, đếm góc, nhận bóng, hình khối và phần bằng nhau.",
};

const NAMEABLE = ["circle", "square", "triangle", "star", "rect", "oval"];
const COLORS = ["#ef4444", "#5aa9ff", "#22c55e", "#f59e0b", "#a855f7", "#ec4899"];
const CORNERS = { circle: 0, oval: 0, triangle: 3, square: 4, rect: 4, diamond: 4, star: 5 };
const NAME = { circle: "hình tròn", square: "hình vuông", triangle: "hình tam giác", star: "ngôi sao", rect: "hình chữ nhật", oval: "hình bầu dục" };

// Build 3 distinct object options + correctIndex (makeOptions is number-only).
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

// L1–2 — "Tap the circle": name a shape (tiles are shapes).
function nameShape(level, rng) {
  const palette = level === 1 ? ["circle", "square", "triangle"] : NAMEABLE;
  const target = pick(rng, palette);
  const color = pick(rng, COLORS);
  const rotOf = () => (level >= 2 ? (rng() - 0.5) * 0.9 : 0);
  const make = (shape) => ({ shape, color: pick(rng, COLORS), rot: rotOf() });
  const correct = { shape: target, color, rot: rotOf() };
  const { options, correctIndex } = objectOptions(rng, correct, palette.map(make), (o) => o.shape);
  return {
    skillId: "shapes",
    level,
    prompt: { type: "shapename", name: target },
    optionKind: "shape",
    promptText: `Chọn ${NAME[target]}`,
    say: `Chọn ${NAME[target]}.`,
    options,
    correctIndex,
  };
}

// L3 — "How many corners?": show one shape, pick the number.
function corners(level, rng) {
  const shape = pick(rng, ["triangle", "square", "circle", "diamond", "rect"]);
  const answer = CORNERS[shape];
  const pool = [0, 3, 4, 5].filter((n) => n !== answer);
  const opts = shuffle(rng, [answer, ...shuffle(rng, pool).slice(0, 2)]);
  return {
    skillId: "shapes",
    level,
    prompt: { type: "showshape", shape },
    optionKind: "number",
    promptText: "Có mấy góc?",
    say: "Hình này có mấy góc?",
    options: opts,
    correctIndex: opts.indexOf(answer),
    pace: 0.85,
  };
}

// L4 — shadow theatre: a black silhouette; pick the matching shape.
function silhouette(level, rng) {
  const target = pick(rng, NAMEABLE);
  const rot = (rng() - 0.5) * 1.0;
  const make = (shape) => ({ shape, color: pick(rng, COLORS), rot: 0 });
  const correct = { shape: target, color: pick(rng, COLORS), rot: 0 };
  const { options, correctIndex } = objectOptions(rng, correct, NAMEABLE.map(make), (o) => o.shape);
  return {
    skillId: "shapes",
    level,
    prompt: { type: "silhouette", shape: target, rot },
    optionKind: "shape",
    promptText: "Bóng này là của hình nào?",
    say: "Hình nào tạo ra cái bóng này?",
    options,
    correctIndex,
    pace: 0.85,
  };
}

// L5 — 3D intuition: which solid matches a property? Wording is deliberately
// unambiguous so exactly one of ball/box/can is ever correct (a can rolls AND
// stacks, so "which rolls?"/"which stacks?" would be wrong for it).
function solids(level, rng) {
  const q = pick(rng, [
    { text: "Vật nào tròn xoe như quả bóng?", say: "Vật nào tròn đều mọi phía, giống quả bóng?", answer: "ball" },
    { text: "Vật nào chỉ có mặt phẳng?", say: "Vật nào chỉ có các mặt phẳng?", answer: "box" },
    { text: "Vật nào vừa lăn vừa xếp chồng được?", say: "Vật nào vừa lăn được vừa xếp chồng lên nhau được?", answer: "can" },
  ]);
  const all = ["ball", "box", "can"];
  const options = shuffle(rng, all.map((solid) => ({ solid })));
  return {
    skillId: "shapes",
    level,
    prompt: { type: "solidq", q: q.text },
    optionKind: "solid",
    promptText: q.text,
    say: q.say,
    options,
    correctIndex: options.findIndex((o) => o.solid === q.answer),
    pace: 0.85,
  };
}

// L6 — equal parts (the bridge into Fair Share): which is cut into 2 equal parts?
function equalParts(level, rng) {
  const style = pick(rng, ["pie", "bar"]);
  const color = "#5aa9ff";
  const equalTile = { style, cuts: [0.5, 0.5], shaded: [], color };
  // Two visibly-unequal tiles with clearly off-centre, distinct splits.
  const pool = shuffle(rng, [0.25, 0.33, 0.67, 0.75]);
  const unequals = [pool[0], pool[1]].map((a) => ({ style, cuts: [a, 1 - a], shaded: [], color }));
  const options = shuffle(rng, [equalTile, ...unequals]);
  return {
    skillId: "shapes",
    level,
    prompt: { type: "shapename", name: "equal" },
    optionKind: "part",
    promptText: "Hình nào được chia thành 2 phần bằng nhau?",
    say: "Hình nào được chia thành hai phần bằng nhau?",
    options,
    correctIndex: options.findIndex((o) => Math.abs(o.cuts[0] - 0.5) < 0.001),
    pace: 0.85,
  };
}

// L7 — compose: which two shapes make this silhouette?
const COMPOSITES = [
  { name: "ngôi nhà", parts: ["square", "triangle"] },
  { name: "cây kem", parts: ["triangle", "circle"] },
  { name: "tên lửa", parts: ["rect", "triangle"] },
];
function compose(level, rng) {
  const target = pick(rng, COMPOSITES);
  const key = (o) => [...o.pair].sort().join("+");
  const correct = { pair: target.parts };
  const distractPool = [
    { pair: ["square", "circle"] },
    { pair: ["triangle", "triangle"] },
    { pair: ["circle", "circle"] },
    { pair: ["rect", "circle"] },
    { pair: ["square", "star"] },
  ].filter((o) => key(o) !== key(correct));
  const { options, correctIndex } = objectOptions(rng, correct, distractPool, key);
  return {
    skillId: "shapes",
    level,
    prompt: { type: "composite", name: target.name, parts: target.parts },
    optionKind: "pair",
    promptText: "Hai hình nào ghép thành?",
    say: `Hai hình nào ghép thành ${target.name} này?`,
    options,
    correctIndex,
    pace: 0.85,
  };
}

export function generate(level, rng) {
  const lvl = clamp(level, 1, meta.maxLevel);
  if (lvl <= 2) return nameShape(lvl, rng);
  if (lvl === 3) return corners(lvl, rng);
  if (lvl === 4) return silhouette(lvl, rng);
  if (lvl === 5) return solids(lvl, rng);
  if (lvl === 6) return equalParts(lvl, rng);
  return compose(lvl, rng);
}
