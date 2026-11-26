// Skill unlocks — the Adventure Map is a journey, not a wall of buttons. New
// skills appear as "mystery roads" that open when their prerequisites are met,
// so a child meets one new idea at a time (and old saves lose nothing).
import { SKILL_ORDER, skillMeta } from "../skills/index.js";

// Available from the very first launch: the original five plus Shape Shadows,
// which is the gentle on-ramp for the youngest players.
export const BASE_UNLOCKED = [
  "counting",
  "comparison",
  "arithmetic",
  "patterning",
  "bonds",
  "shapes",
  "en_animals",
  "en_colors",
  "en_numbers",
];

// Lớp của con (cài trong trang Bố mẹ). Bé lớp lớn hơn được mở sẵn các con đường của lớp mình.
const grade = (s) => (s && s.settings && s.settings.grade) || 1;
const lv = (s, id) => (s.skills && s.skills[id] ? s.skills[id].level : 1);

// Locked skills and how they open. Rules are real pedagogy, not just gating:
// grouping needs addition fluency; fractions build on sharing or equal parts.
export const UNLOCK_RULES = {
  groups: {
    test: (s) => s.skills.arithmetic.level >= 4,
    hint: "Đạt cấp 4 ở Tính nhanh để mở con đường này!",
  },
  fractions: {
    test: (s) => s.skills.groups.level >= 2 || s.skills.shapes.level >= 6,
    hint: "Luyện giỏi Nhóm bằng nhau hoặc Bóng hình để mở con đường này!",
  },
  table: { test: (s) => grade(s) >= 3 || lv(s, "groups") >= 4, hint: "Dành cho lớp 3, hoặc đạt cấp 4 ở Nhóm bằng nhau." },
  bignum: { test: (s) => grade(s) >= 3 || lv(s, "arithmetic") >= 6, hint: "Dành cho lớp 3, hoặc đạt cấp 6 ở Tính nhanh." },
  measure: { test: (s) => grade(s) >= 3 || lv(s, "shapes") >= 5, hint: "Dành cho lớp 3, hoặc đạt cấp 5 ở Bóng hình." },
  multi: { test: (s) => grade(s) >= 4 || lv(s, "table") >= 4, hint: "Dành cho lớp 4, hoặc đạt cấp 4 ở Bảng nhân chia." },
  frac2: { test: (s) => grade(s) >= 4 || lv(s, "fractions") >= 6, hint: "Dành cho lớp 4, hoặc đạt cấp 6 ở Chia đều." },
  decimal: { test: (s) => grade(s) >= 5 || lv(s, "frac2") >= 4, hint: "Dành cho lớp 5, hoặc đạt cấp 4 ở Phân số." },
  en_food: { test: (s) => grade(s) >= 3 || lv(s, "en_animals") >= 3, hint: "Đạt cấp 3 ở Con vật để mở." },
  en_school: { test: (s) => grade(s) >= 3 || lv(s, "en_colors") >= 3, hint: "Đạt cấp 3 ở Màu sắc để mở." },
  en_body: { test: (s) => grade(s) >= 3 || lv(s, "en_numbers") >= 3, hint: "Đạt cấp 3 ở Số đếm để mở." },
  en_family: { test: (s) => grade(s) >= 4 || lv(s, "en_food") >= 3 || lv(s, "en_body") >= 3, hint: "Đạt cấp 3 ở Đồ ăn hoặc Cơ thể để mở." },
};

export function defaultUnlockedSkills() {
  return [...BASE_UNLOCKED];
}

export function isSkillUnlocked(state, id) {
  const list = (state.unlocks && state.unlocks.skills) || BASE_UNLOCKED;
  return list.includes(id);
}

export function unlockedSkills(state) {
  return SKILL_ORDER.filter((id) => isSkillUnlocked(state, id));
}

export function skillUnlockHint(id) {
  return (UNLOCK_RULES[id] && UNLOCK_RULES[id].hint) || "Chơi tiếp để mở con đường này nhé!";
}

// Apply unlock rules to the (mutable) state. Returns the metas of skills opened
// by THIS call, for the reveal ceremony. Loops to a fixpoint so a cascade (one
// unlock enabling the next) resolves in a single evaluation.
export function evaluateSkillUnlocks(state) {
  if (!state.unlocks.skills) state.unlocks.skills = defaultUnlockedSkills();
  const have = new Set(state.unlocks.skills);
  const fresh = [];
  let changed = true;
  while (changed) {
    changed = false;
    for (const id of Object.keys(UNLOCK_RULES)) {
      if (have.has(id)) continue;
      if (UNLOCK_RULES[id].test(state)) {
        have.add(id);
        state.unlocks.skills.push(id);
        fresh.push(skillMeta(id));
        changed = true;
      }
    }
  }
  return fresh;
}
