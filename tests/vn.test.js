import { test } from "node:test";
import assert from "node:assert/strict";
import { mulberry32 } from "../src/util.js";
import { generateChallenge, MATH35_ORDER } from "../src/skills/index.js";
import { EN_ORDER } from "../src/skills/english.js";
import { fmt } from "../src/skills/vnutil.js";

test("vn: number formatting follows Vietnamese conventions", () => {
  assert.equal(fmt(12345), "12.345");
  assert.equal(fmt(999), "999");
  assert.equal(fmt(2.5), "2,5");
  assert.equal(fmt(1234.75), "1.234,75");
});

test("vn math 3–5: the explanation states the correct lane label", () => {
  for (const id of MATH35_ORDER) {
    for (let level = 1; level <= 5; level++) {
      const rng = mulberry32(level * 77 + id.length);
      for (let i = 0; i < 300; i++) {
        const c = generateChallenge(id, level, rng);
        const label = c.options[c.correctIndex].label;
        assert.ok(c.explain.includes(label), `${id} L${level}: "${c.explain}" mentions ${label}`);
        assert.ok(c.hint, `${id} has a hint`);
      }
    }
  }
});

test("vn math 3–5: arithmetic in the prompt evaluates to the correct answer", () => {
  const num = (s) => Number(s.replace(/\./g, "").replace(",", "."));
  for (const id of ["table", "bignum", "multi", "decimal"]) {
    for (let level = 1; level <= 5; level++) {
      const rng = mulberry32(level * 31 + 7);
      for (let i = 0; i < 300; i++) {
        const c = generateChallenge(id, level, rng);
        const m = c.prompt.text.match(/^([\d.,]+) ([+−×:]) ([\d.,]+)(?: = \?)?$/);
        if (!m) continue;
        const [a, op, b] = [num(m[1]), m[2], num(m[3])];
        const v = op === "+" ? a + b : op === "−" ? a - b : op === "×" ? a * b : a / b;
        assert.ok(Math.abs(v - c.options[c.correctIndex].v) < 1e-6, `${c.prompt.text} = ${v}`);
      }
    }
  }
});

test("english: correct option is the picture, word or missing letter of the target", () => {
  for (const id of EN_ORDER) {
    for (let level = 1; level <= 4; level++) {
      const rng = mulberry32(level * 13 + id.length);
      for (let i = 0; i < 200; i++) {
        const c = generateChallenge(id, level, rng);
        const label = c.options[c.correctIndex].label;
        assert.ok(c.enWord && c.picture, "carries the target word");
        assert.ok(
          label === c.picture || label === c.enWord || (label.length === 1 && c.enWord.includes(label)),
          `${id} L${level}: ${label} vs ${c.enWord}`
        );
        assert.ok(c.speech && c.speech.length, "has speech");
      }
    }
  }
});
